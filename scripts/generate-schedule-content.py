import argparse
import json
import re
import tempfile
import urllib.request
from pathlib import Path

import pdfplumber

PDF_URL = (
    'https://www.legislative.gov.in/static/uploads/2025/07/'
    '88cca69e868e50b217f855be2fb8bdba.pdf'
)
ROOT = Path(__file__).resolve().parents[1]

def footnote_top(page):
    ys=[]
    for l in page.lines:
        if abs(l['height'])<0.5 and (l['x1']-l['x0'])>100:
            ys.append(l['top'])
    return min(ys) if ys else None

def get_lines(page):
    ws = page.extract_words(extra_attrs=['size','fontname'])
    L=[]
    for w in sorted(ws, key=lambda w:(round(w['top'],1), w['x0'])):
        if L and abs(L[-1][0]-w['top'])<2.5:
            L[-1][1].append(w)
        else:
            L.append([w['top'],[w]])
    out=[]
    for top, words in L:
        words=sorted(words,key=lambda x:x['x0'])
        text=' '.join(x['text'] for x in words)
        text=re.sub(r'[\ue000-\uf8ff]', '', text)
        text=re.sub(r'\s+',' ',text).strip()
        maxsize=max(round(x['size'],1) for x in words)
        out.append({'top':round(top,1),'text':text,'size':maxsize,'words':words})
    return out

HEADER_PATTERNS = [
    re.compile(r'THE CONSTITUTION OF INDIA'),
    re.compile(r'^\([A-Z][a-z]+ Schedule\)$'),
    re.compile(r'^Name (?:Territories|Extent)$'),
]
def is_noise(line):
    t=line['text']
    if not t: return True
    if re.fullmatch(r'[\d\s\.\-\*\[\]]+', t) and not re.search(r'[A-Za-z]', t):
        return True
    if any(p.search(t) for p in HEADER_PATTERNS): return True
    if re.fullmatch(r'\d{1,3}', t) and line['top']>440: return True
    return False

def fix_small_caps(t):
    words=t.split()
    if sum(1 for w in words if len(w)==1 and w.isupper()) >= 1:
        t=re.sub(r'\b([B-HJ-Z]) (?=[A-Z]{2})', r'\1', t)
        t=t.replace('A UDITOR', 'AUDITOR').replace('I NDIA', 'INDIA')
        t=t.replace('A MENDMENT', 'AMENDMENT').replace('A REAS', 'AREAS').replace('A DMINISTRATION', 'ADMINISTRATION')
    return t

def join_lines(parts):
    s=''
    for p in parts:
        p=p.strip()
        if not p: continue
        if not s: s=p
        elif s.endswith('-'): s=s+p
        else: s=s+' '+p
    s=re.sub(r'[\ue000-\uf8ff]', '', s)
    s=re.sub(r'\s+',' ',s).strip()
    s=re.sub(r'\s+([;,\)\]])', r'\1', s)
    s=re.sub(r'\(\s+', '(', s)
    return s

NOTE_START=re.compile(r'^(?:\d+[A-Z]?\.\s|\*\s|\d+\s*\*|\d+\.\s*$)')
ENTRY_RE=re.compile(r'^(?:(?:\d+)\s*\[\s*)*(?:\d+[A-Z]{0,3})\s*[\.\]]\s*\]?\s*(?=\S)')
def is_entry(t):
    m=ENTRY_RE.match(t)
    if not m: return False
    num=re.match(r'^(?:\d+\s*\[\s*)*(\d+)', t)
    if num and len(num.group(1))==4 and int(num.group(1))>=1800:
        return False
    return True

def classify_and_build(body_lines, headings_extra=None):
    blocks=[]; cur=None
    def flush():
        nonlocal cur
        if cur and cur['parts']:
            txt=join_lines(cur['parts'])
            if txt:
                if cur['kind']=='heading': txt=fix_small_caps(txt)
                blocks.append({'kind':cur['kind'],'indent':cur['indent'],'text':txt})
        cur=None
    def start(kind, text, indent=0):
        nonlocal cur
        flush(); cur={'kind':kind,'indent':indent,'parts':[text]}
    for t in body_lines:
        if re.fullmatch(r'(?:PART [A-E]|List I+|\(?[IVXLC]+\)?)', t) or re.match(r'^(?:PART [A-E]|List I{1,3}\b)', t) or (len(t)<90 and sum(c.isupper() for c in t if c.isalpha())/max(1,sum(c.isalpha() for c in t))>0.85 and len(t)>2 and sum(c.isalpha() for c in t)>1):
            start('heading', t); continue
        if re.match(r'^(?:I|II|III|IV|IVA|V|VI|VII|VIII|IX|X)\.?\s*$', t):
            start('heading', t); continue
        if re.match(r'^(?:I|II|III|IV|V|VI|VII|VIII|IX|X)\.\s+THE ', t):
            start('heading', t); continue
        if re.search(r'\.{3,}', t):
            start('entry', t, 0); continue
        if is_entry(t):
            start('entry', t, 0); continue
        if re.match(r'^\(\d+\)\s', t):
            start('subparagraph', t, 1); continue
        if re.match(r'^\((?:[a-z]{1,3}|[A-Z]|[ivxlc]+)\)\s', t):
            start('subparagraph', t, 2); continue
        if re.match(r'^(?:Provided(?:\s+further)?\s+that|Explanation\b|Exception\b|Notwithstanding\b)', t):
            start('paragraph', t, 0); continue
        if t.startswith('Form of oath') or t.startswith('Form of affirmation'):
            start('paragraph', t, 0); continue
        if t.startswith('“') or t.startswith('"'):
            start('quote', t, 0); continue
        if cur is None: start('paragraph', t, 0)
        else: cur['parts'].append(t)
    flush()
    return blocks

def build_notes(note_lines):
    notes=[]; cur=None
    for t in note_lines:
        if re.match(r'^(\d+[A-Z]?\.|\*|\d+\s*\*)', t) or cur is None:
            if cur: notes.append(join_lines(cur))
            cur=[t]
        else: cur.append(t)
    if cur: notes.append(join_lines(cur))
    return notes

def parse_slice(pdf, start_page, start_pattern, end_page):
    body_lines=[]; note_lines=[]; started=False
    for pn in range(start_page, end_page+1):
        page=pdf.pages[pn-1]
        fstart=footnote_top(page)
        for line in get_lines(page):
            t=line['text']
            if is_noise(line): continue
            if not started:
                if re.search(start_pattern, t): started=True
                else: continue
            is_note = (fstart is not None and line['top'] >= fstart-1) or (fstart is None and line['size'] < 8.5)
            if is_note: note_lines.append(t)
            else: body_lines.append(t)
    return classify_and_build(body_lines), build_notes(note_lines), body_lines, note_lines

def clean_first_name(raw):
    t=raw
    t=re.sub(r'^(?:\d+\s*\[\s*)+', '', t)
    t=re.sub(r'^(\d+)\s*\.\s*\]?\s*', r'\1. ', t)
    t=re.sub(r'\d+\s*\[\s*', '', t)
    t=t.replace(']','')
    t=re.sub(r'\s+',' ',t).strip()
    return t

def parse_first(pdf):
    blocks=[]; notes_lines=[]; note_lines=[]
    entries=[]; cur=None
    started=False
    def flush():
        nonlocal cur
        if cur:
            name=clean_first_name(join_lines(cur['name']))
            terr=join_lines(cur['terr'])
            terr=re.sub(r'^(?:\d+\s*\[\s*)+', '', terr)
            if name.endswith(' The') and terr and terr[0].islower():
                name=name[:-4].strip()
                terr='The ' + terr
            if re.search(r'[A-Za-z]', name) and not re.fullmatch(r'[\s\*]+', name):
                txt=name + (' — ' + terr if terr else '')
                blocks.append({'kind':'entry','indent':0,'text':txt})
        cur=None
    for pn in range(284,294):
        page=pdf.pages[pn-1]
        fstart=footnote_top(page)
        for line in get_lines(page):
            t=line['text']
            if is_noise(line): continue
            is_note = (fstart is not None and line['top'] >= fstart-1) or (fstart is None and line['size'] < 8.5)
            if is_note:
                note_lines.append(t); continue
            if not started:
                if re.search(r'^I\.\s+THE STATES', t): started=True
                else: continue
            if re.match(r'^(?:I|II)\.\s+THE ', t):
                flush(); blocks.append({'kind':'heading','indent':0,'text':t}); continue
            if t.strip() in ('Name Territories','Name Extent'): continue
            ws=line['words']
            name=' '.join(w['text'] for w in ws if w['x0']<93).strip()
            terr=' '.join(w['text'] for w in ws if w['x0']>=93).strip()
            if re.match(r'^(?:\d+\s*\[\s*)*(?:\d+)\s*[\.\]]', name):
                flush(); cur={'name':[name],'terr':[terr] if terr else []}
            elif cur is not None:
                if name: cur['name'].append(name)
                if terr: cur['terr'].append(terr)
            else:
                if t and not re.fullmatch(r'[\s\*\[\]]+', t):
                    blocks.append({'kind':'paragraph','indent':0,'text':t})
    flush()
    return blocks, build_notes(note_lines)

def clean_fourth_row(t):
    t=re.sub(r'\.{2,}', ' — ', t)
    t=re.sub(r'\s+',' ',t).strip()
    t=re.sub(r'^(?:\d+\s*\[\s*)+', '', t)
    t=re.sub(r'^(\d+)\s*\.\s*\]?\s*', r'\1. ', t)
    t=re.sub(r'\s+\d+\s*\[\s*(\d+)\s*\]', r' \1', t)
    t=re.sub(r'\d+\s*\[\s*', '', t)
    t=t.replace(']','').replace('[','')
    t=re.sub(r'\s+—\s+', ' — ', t)
    t=re.sub(r'\s+',' ',t).strip()
    return t

def parse_fourth(pdf):
    body=[]; note_lines=[]
    started=False
    for pn in range(304,307):
        page=pdf.pages[pn-1]
        fstart=footnote_top(page)
        for line in get_lines(page):
            t=line['text']
            if is_noise(line): continue
            is_note = (fstart is not None and line['top'] >= fstart-1) or (fstart is None and line['size'] < 8.5)
            if is_note: note_lines.append(t); continue
            if not started:
                if re.search(r'^To each State or Union territory', t): started=True
                else: continue
            body.append(t)
    blocks=[]; cur=None
    def flush():
        nonlocal cur
        if cur:
            txt=join_lines(cur['parts'])
            blocks.append({'kind':cur['kind'],'indent':0,'text':txt})
        cur=None
    for t in body:
        if re.search(r'\.{3,}', t):
            flush()
            row=clean_fourth_row(t)
            if re.search(r'[A-Za-z]', row):
                blocks.append({'kind':'entry','indent':0,'text':row})
            continue
        if re.match(r'^TABLE$', t):
            flush(); blocks.append({'kind':'heading','indent':0,'text':'TABLE'}); continue
        if re.match(r'^Total\b', t):
            flush(); blocks.append({'kind':'entry','indent':0,'text':clean_fourth_row(t)}); continue
        if cur is None: cur={'kind':'paragraph','parts':[t]}
        else: cur['parts'].append(t)
    flush()
    return blocks, build_notes(note_lines)

def clean_list_entry(t):
    t=re.sub(r'^(?:\d+\s*\[\s*)+', '', t)
    t=re.sub(r'^(\d+[A-Z]{0,2})\s*\.\s*\]?\s*', r'\1. ', t)
    t=re.sub(r'\d+\s*\[\s*', '', t)
    t=t.replace(']','').replace('[','')
    t=re.sub(r'\s+',' ',t).strip()
    return t

def merge_headings(blocks):
    out=[]
    for b in blocks:
        if out and out[-1]['kind']=='heading' and b['kind']=='heading':
            prev=out[-1]['text']
            if prev=='TABLE' and b['text'].startswith('PART'):
                out.append(dict(b)); continue
            if re.match(r'^PART [A-E]$', prev):
                out[-1]['text']=prev + ' — ' + b['text']
            else:
                out[-1]['text']=prev + ' ' + b['text']
        else:
            out.append(dict(b))
    return out

SPECS=[
 ('second', 294, r'^PART A$', 299),
 ('third', 300, r'^\s*I\s*$', 303),
 ('fifth', 307, r'^PART A', 310),
 ('sixth', 311, r'Autonomous districts and autonomous regions', 340),
 ('seventh', 341, r'^List I\b', 355),
 ('eighth', 356, r'^\s*1\s*\.\s*Assamese', 357),
 ('ninth', 358, r'^\s*1\s*\.\s*The Bihar Land', 375),
 ('tenth', 376, r'^\s*1\s*\.\s*Interpretation', 379),
 ('eleventh', 380, r'^\s*1\s*\.\s*Agriculture', 380),
 ('twelfth', 381, r'^\s*1\s*\.\s*Urban planning', 381),
]

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='Generate the official Schedule text module from the Legislative Department PDF.')
    parser.add_argument('--pdf', help='Use a local copy of the official PDF instead of downloading it.')
    parser.add_argument('--output', default=str(ROOT / 'src/data/schedule-content.ts'), help='Output TypeScript file.')
    args = parser.parse_args()

    if args.pdf:
        pdf_path = Path(args.pdf)
        cleanup = None
    else:
        tmp = tempfile.NamedTemporaryFile(suffix='.pdf', delete=False)
        tmp.close()
        pdf_path = Path(tmp.name)
        cleanup = pdf_path
        urllib.request.urlretrieve(PDF_URL, pdf_path)

    pdf = pdfplumber.open(pdf_path)
    data = {}
    b, n = parse_first(pdf)
    data['first'] = {'blocks': merge_headings(b), 'notes': n, 'pages': [284, 293]}
    b, n = parse_fourth(pdf)
    data['fourth'] = {'blocks': merge_headings(b), 'notes': n, 'pages': [304, 306]}
    for sid, sp, pat, ep in SPECS:
        b, n, bod, nl = parse_slice(pdf, sp, pat, ep)
        if sid == 'eighth':
            b = [
                {'kind': x['kind'], 'indent': x['indent'], 'text': clean_list_entry(x['text'])}
                if x['kind'] == 'entry'
                else x
                for x in b
            ]
        b = merge_headings(b)
        data[sid] = {'blocks': b, 'notes': n, 'pages': [sp, ep]}

    def fix(text):
        return text.replace('[P ART', '[PART').replace('AUDITOR -GENERAL', 'AUDITOR-GENERAL')

    out = {}
    for key, value in data.items():
        out[key] = {
            'blocks': [
                {'kind': b['kind'], 'indent': b.get('indent', 0), 'text': fix(b['text'])}
                for b in value['blocks']
            ],
            'notes': [fix(note) for note in value['notes']],
        }

    body = json.dumps(out, ensure_ascii=False, indent=1)
    ts = (
        "import type { ScheduleBlock } from '@/types/constitution';\n\n"
        "export interface ScheduleTextContent {\n"
        "  blocks: ScheduleBlock[];\n"
        "  notes: string[];\n"
        "}\n\n"
        "// Official text of the twelve Schedules, reproduced from the Government of India,\n"
        "// Legislative Department PDF: Sixth pocket-size English-Hindi diglot edition,\n"
        "// as on 1st May, 2026 (printed pages 253-350).\n"
        "//\n"
        "// Each block keeps the wording, numbering and punctuation of the source. Lines\n"
        "// that the PDF sets as footnotes are stored separately in `notes`. The source\n"
        "// PDF's footnote reference markers stay in the text where it prints them.\n"
        "export const scheduleContent: Record<string, ScheduleTextContent> = "
        + body
        + ";\n"
    )
    Path(args.output).write_text(ts, encoding='utf-8')
    pdf.close()
    if cleanup:
        cleanup.unlink()

    for key, value in out.items():
        print(
            f"{key}: blocks={len(value['blocks'])} notes={len(value['notes'])} "
            f"chars={sum(len(b['text']) for b in value['blocks'])}"
        )
