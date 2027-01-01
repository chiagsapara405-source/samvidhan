import test from 'node:test';
import assert from 'node:assert/strict';
import { scheduleContent } from '../src/data/schedule-content.ts';
import { constitutionSchedules } from '../src/data/schedules.ts';

const textOf = (id) => scheduleContent[id].blocks.map((block) => block.text);

test('all twelve Schedules are present in order with complete metadata', () => {
  assert.equal(constitutionSchedules.length, 12);
  assert.deepEqual(
    constitutionSchedules.map((schedule) => schedule.number),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  );
  assert.deepEqual(
    constitutionSchedules.map((schedule) => schedule.name),
    [
      'First Schedule',
      'Second Schedule',
      'Third Schedule',
      'Fourth Schedule',
      'Fifth Schedule',
      'Sixth Schedule',
      'Seventh Schedule',
      'Eighth Schedule',
      'Ninth Schedule',
      'Tenth Schedule',
      'Eleventh Schedule',
      'Twelfth Schedule',
    ],
  );
  for (const schedule of constitutionSchedules) {
    const content = scheduleContent[schedule.id];
    assert.ok(content, `${schedule.name} has content`);
    assert.ok(content.blocks.length > 0, `${schedule.name} has blocks`);
    assert.ok(content.notes.length > 0, `${schedule.name} has source notes`);
    assert.ok(
      content.blocks.every((block) => block.text.trim().length > 0),
      `${schedule.name} has no empty block`,
    );
    assert.equal(schedule.sourceId, 'legislative-department-2026-05-01');
    assert.match(schedule.printedPages, /^\d+/);
  }
});

test('First Schedule lists all 28 States and all 8 Union territories', () => {
  const blocks = scheduleContent.first.blocks;
  const headingIndex = blocks.findIndex(
    (block) => block.kind === 'heading' && block.text.includes('UNION'),
  );
  const states = blocks.slice(0, headingIndex).filter((block) => block.kind === 'entry');
  const unions = blocks.slice(headingIndex).filter((block) => block.kind === 'entry');
  assert.equal(states.length, 28);
  assert.equal(unions.length, 8);
  const text = textOf('first').join('\n');
  for (const name of [
    'Andhra Pradesh',
    'Gujarat',
    'Tripura',
    'Telangana',
    'Ladakh',
    'Lakshadweep',
  ]) {
    assert.ok(text.includes(name), `First Schedule includes ${name}`);
  }
});

test('Fourth Schedule has 31 seat entries and a total of 233', () => {
  const entries = scheduleContent.fourth.blocks.filter((block) => block.kind === 'entry');
  assert.equal(entries.length, 32);
  assert.equal(entries[0].text, '1. Andhra Pradesh — 11');
  assert.equal(entries[30].text, '31. Jammu and Kashmir — 4');
  assert.equal(entries[31].text, 'Total 233');
});

test('Seventh Schedule keeps the three Lists with every entry', () => {
  const blocks = scheduleContent.seventh.blocks;
  const headings = blocks.filter((block) => block.kind === 'heading').map((block) => block.text);
  assert.deepEqual(headings, [
    'List I—Union List',
    'List II—State List',
    'List III—Concurrent List',
  ]);

  let current = '';
  const counts = {};
  for (const block of blocks) {
    if (block.kind === 'heading') {
      current = block.text;
      counts[current] = [];
    } else if (block.kind === 'entry') {
      counts[current].push(block.text);
    }
  }
  assert.equal(counts['List I—Union List'].length, 99);
  assert.equal(counts['List II—State List'].length, 59);
  assert.equal(counts['List III—Concurrent List'].length, 52);

  const union = counts['List I—Union List'].join('\n');
  assert.ok(union.includes('1. Defence of India'));
  assert.ok(union.includes('97.'));
  assert.ok(union.includes('92A.'));
  const concurrent = counts['List III—Concurrent List'].join('\n');
  assert.ok(concurrent.includes('33A. Weights and measures'));
  assert.ok(concurrent.includes('47.'));
});

test('Eighth Schedule lists all 22 languages in order', () => {
  const entries = scheduleContent.eighth.blocks.filter((block) => block.kind === 'entry');
  assert.equal(entries.length, 22);
  assert.equal(entries[0].text, '1. Assamese.');
  assert.equal(entries[2].text, '3. Bodo.');
  assert.equal(entries[14].text, '15. Odia.');
  assert.equal(entries[21].text, '22. Urdu.');
});

test('Ninth Schedule keeps entries 1 to 284 and the closing Explanation', () => {
  const entries = scheduleContent.ninth.blocks.filter((block) => block.kind === 'entry');
  assert.ok(entries.length >= 280);
  assert.ok(entries[0].text.startsWith('1. The Bihar Land Reforms Act, 1950'));
  assert.ok(
    entries.some((block) =>
      block.text.startsWith('284. The West Bengal Land Reforms Tribunal Act, 1991'),
    ),
  );
  assert.ok(
    scheduleContent.ninth.blocks.some(
      (block) => block.kind === 'paragraph' && block.text.startsWith('Explanation'),
    ),
  );
});

test('Eleventh and Twelfth Schedules keep all 29 and 18 entries', () => {
  const eleventh = scheduleContent.eleventh.blocks.filter((block) => block.kind === 'entry');
  assert.equal(eleventh.length, 29);
  assert.equal(eleventh[0].text, '1. Agriculture, including agricultural extension.');
  assert.equal(eleventh[28].text, '29. Maintenance of community assets.]');

  const twelfth = scheduleContent.twelfth.blocks.filter((block) => block.kind === 'entry');
  assert.equal(twelfth.length, 18);
  assert.equal(twelfth[0].text, '1. Urban planning including town planning.');
  assert.equal(twelfth[17].text, '18. Regulation of slaughter houses and tanneries.]');
});

test('Second, Third, Fifth, Sixth and Tenth Schedules carry their Parts and paragraph openings', () => {
  assert.ok(textOf('second').join('\n').includes('PART A — PROVISIONS AS TO THE PRESIDENT'));
  assert.ok(
    textOf('second')
      .join('\n')
      .includes('PART E — PROVISIONS AS TO THE COMPTROLLER AND AUDITOR-GENERAL'),
  );
  assert.ok(
    textOf('third').join('\n').includes('Form of oath of office for a Minister for the Union'),
  );
  assert.ok(textOf('fifth').join('\n').includes('PART D — AMENDMENT OF THE SCHEDULE'));
  assert.ok(textOf('sixth').join('\n').includes('Autonomous districts and autonomous regions'));
  assert.ok(textOf('tenth').join('\n').includes('2. Disqualification on ground of defection'));
});
