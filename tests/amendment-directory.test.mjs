import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterAmendments,
  parseAmendmentNumberQuery,
  parseAmendmentYearQuery,
} from '../src/data/amendment-directory.ts';
import {
  amendmentCoverage,
  constitutionAmendments,
  getAmendmentById,
  getAmendmentPosition,
} from '../src/data/amendments.ts';

function numbers(query) {
  return filterAmendments(constitutionAmendments, query).map((amendment) => amendment.number);
}

test('the amendment data set has 106 unique records in newest-to-oldest order', () => {
  assert.equal(constitutionAmendments.length, 106);
  assert.deepEqual(
    constitutionAmendments.map((amendment) => amendment.number),
    Array.from({ length: 106 }, (_, index) => 106 - index),
  );
  assert.equal(new Set(constitutionAmendments.map((amendment) => amendment.id)).size, 106);
  assert.equal(new Set(constitutionAmendments.map((amendment) => amendment.title)).size, 106);
  for (const amendment of constitutionAmendments) {
    assert.equal(amendment.id, `amendment-${amendment.number}`);
    assert.ok(amendment.title.startsWith('The Constitution ('));
    assert.match(amendment.title, /Amendment\) Act, \d{4}$/);
    assert.ok(amendment.title.endsWith(`Act, ${amendment.year}`), amendment.title);
    assert.ok(amendment.summary.trim().length > 20, `${amendment.id} has a summary`);
    assert.ok(amendment.details.trim().length > 20, `${amendment.id} has details`);
    assert.ok(amendment.keyChanges.length > 0, `${amendment.id} has key changes`);
    assert.ok(amendment.affectedProvisions.length > 0, `${amendment.id} has affected provisions`);
    assert.equal(
      amendment.source,
      'https://www.legislative.gov.in/constitution-amendment-act-1-to-106/',
    );
    assert.match(amendment.assentDate, /^\d{4}-\d{2}-\d{2}$/);
    const assentYear = Number(amendment.assentDate.slice(0, 4));
    assert.ok(
      assentYear >= amendment.year && assentYear <= amendment.year + 2,
      `${amendment.id} assent date is near the Act year`,
    );
    if (amendment.commencementDate) {
      assert.match(amendment.commencementDate, /^\d{4}-\d{2}-\d{2}$/);
    }
    assert.ok(
      ['verified', 'partial', 'unverified'].includes(amendment.verification),
      `${amendment.id} has a verification status`,
    );
    for (const stage of amendment.commencementStages ?? []) {
      assert.match(stage.date, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(stage.provisions.trim().length > 0, `${amendment.id} stage names its provisions`);
    }
  }
});

test('coverage metadata stops at the 106th Amendment Act and the 1 May 2026 edition', () => {
  assert.equal(amendmentCoverage.first, 1);
  assert.equal(amendmentCoverage.last, 106);
  assert.match(amendmentCoverage.edition, /1 May 2026/);
  const newest = constitutionAmendments[0];
  assert.equal(newest.number, 106);
  assert.equal(newest.year, 2023);
  assert.match(newest.title, /One Hundred and Sixth Amendment/);
  const oldest = constitutionAmendments[constitutionAmendments.length - 1];
  assert.equal(oldest.number, 1);
  assert.equal(oldest.year, 1951);
  assert.equal(getAmendmentById('amendment-107'), undefined);
  assert.deepEqual(numbers('107'), [], 'the 107th Amendment Act is outside the coverage cutoff');
});

test('known assent and commencement dates are stored in ISO form', () => {
  assert.equal(getAmendmentById('amendment-1')?.assentDate, '1951-06-18');
  assert.equal(getAmendmentById('amendment-42')?.assentDate, '1976-12-18');
  assert.equal(getAmendmentById('amendment-106')?.assentDate, '2023-09-28');
  assert.equal(getAmendmentById('amendment-7')?.commencementDate, '1956-11-01');
  assert.equal(getAmendmentById('amendment-104')?.commencementDate, '2020-01-25');
});

test('critical date and factual corrections are applied', () => {
  const a75 = getAmendmentById('amendment-75');
  assert.equal(a75?.title, 'The Constitution (Seventy-fifth Amendment) Act, 1993');
  assert.equal(a75?.year, 1993);
  assert.equal(a75?.assentDate, '1994-02-05');
  assert.equal(a75?.commencementDate, '1994-05-15');
  assert.match(a75?.commencementNote ?? '', /S\.O\. 372\(E\)/);
  assert.equal(a75?.verification, 'verified');

  const a26 = getAmendmentById('amendment-26');
  assert.equal(a26?.assentDate, '1971-12-28');
  assert.equal(a26?.assentDateUnverified, undefined);
  assert.equal(a26?.verification, 'verified');

  const a100 = getAmendmentById('amendment-100');
  assert.equal(a100?.assentDate, '2015-05-28');
  assert.equal(a100?.commencementDate, '2015-05-28');
  assert.match(a100?.commencementNote ?? '', /31 July 2015/);
  const a100Text = [a100?.summary, a100?.details, ...(a100?.keyChanges ?? [])].join(' ');
  assert.doesNotMatch(
    a100Text,
    /citizen/i,
    'the 100th Amendment record makes no citizenship claim',
  );
  assert.equal(a100?.verification, 'verified');

  const a105 = getAmendmentById('amendment-105');
  assert.equal(a105?.commencementDate, '2021-09-15');
  assert.match(a105?.commencementNote ?? '', /S\.O\. 4063\(E\)/);
  assert.doesNotMatch(a105?.commencementNote ?? '', /15 August 2021/);
  assert.equal(a105?.verification, 'verified');
});

test('High-priority verification fixes are recorded', () => {
  const a101 = getAmendmentById('amendment-101');
  assert.deepEqual(a101?.commencementStages, [
    { date: '2016-09-12', provisions: 'Section 12' },
    { date: '2016-09-16', provisions: 'Sections 1–11 and 13–20' },
  ]);
  assert.match(a101?.commencementNote ?? '', /S\.O\. 2915\(E\)/);
  assert.match(a101?.commencementNote ?? '', /S\.O\. 2986\(E\)/);
  assert.match(a101?.commencementNote ?? '', /not retrieved/i);
  assert.equal(a101?.commencementDate, '2016-09-12');
  assert.equal(a101?.verification, 'partial');

  const a103 = getAmendmentById('amendment-103');
  assert.equal(a103?.commencementDate, '2019-01-14');
  assert.match(a103?.commencementNote ?? '', /S\.O\. 292\(E\)/);
  assert.doesNotMatch(a103?.commencementNote ?? '', /not verified/i);
  assert.equal(a103?.verification, 'verified');

  const a102 = getAmendmentById('amendment-102');
  assert.equal(a102?.commencementDate, '2018-08-15');
  assert.match(a102?.commencementNote ?? '', /S\.O\. 3989\(E\)/);
  assert.equal(a102?.verification, 'verified');
});

test('unverified dates are distinguished from verified dates', () => {
  const unverifiedAssents = constitutionAmendments
    .filter((amendment) => amendment.assentDateUnverified)
    .map((amendment) => amendment.number);
  assert.deepEqual(unverifiedAssents, [97, 82, 74, 46, 44, 42, 10, 7, 4]);

  const unverifiedCommencements = constitutionAmendments
    .filter((amendment) => amendment.commencementDateUnverified)
    .map((amendment) => amendment.number);
  assert.deepEqual(unverifiedCommencements, [106, 99, 74, 73]);

  assert.equal(getAmendmentById('amendment-106')?.verification, 'partial');
  assert.equal(getAmendmentById('amendment-74')?.verification, 'unverified');
  assert.equal(getAmendmentById('amendment-7')?.verification, 'partial');
  assert.equal(getAmendmentById('amendment-4')?.verification, 'unverified');
  assert.equal(getAmendmentById('amendment-1')?.verification, 'verified');
});

test('Medium and Low-priority factual corrections are recorded', () => {
  const a79 = getAmendmentById('amendment-79');
  assert.equal(a79?.commencementDate, '2000-01-25');
  assert.match(a79?.commencementNote ?? '', /Act itself provides/);
  assert.doesNotMatch(a79?.commencementNote ?? '', /not verified/i);

  const a44 = getAmendmentById('amendment-44');
  assert.doesNotMatch(a44?.commencementNote ?? '', /6 September 1979/);
  assert.match(a44?.commencementNote ?? '', /GSR 383\(E\)/);

  const a47 = getAmendmentById('amendment-47');
  const a66 = getAmendmentById('amendment-66');
  assert.notEqual(a47?.summary, a66?.summary);
  assert.notEqual(a47?.keyChanges.join(' '), a66?.keyChanges.join(' '));

  const a70 = getAmendmentById('amendment-70');
  assert.match(a70?.commencementNote ?? '', /section 2 has not yet been notified/);

  const a50 = getAmendmentById('amendment-50');
  assert.match(a50?.summary ?? '', /intelligence and counter-intelligence/i);
});

test('amendment detail lookup and previous/next positions are correct', () => {
  assert.equal(getAmendmentById('amendment-42')?.number, 42);
  assert.equal(getAmendmentById('amendment-42')?.year, 1976);
  assert.equal(getAmendmentById('unknown'), undefined);

  const newest = getAmendmentPosition('amendment-106');
  assert.equal(newest.index, 0);
  assert.equal(newest.total, 106);
  assert.equal(newest.previous, undefined);
  assert.equal(newest.next?.number, 105);

  const middle = getAmendmentPosition('amendment-42');
  assert.equal(middle.index, 64);
  assert.equal(middle.previous?.number, 43);
  assert.equal(middle.next?.number, 41);

  const oldest = getAmendmentPosition('amendment-1');
  assert.equal(oldest.index, 105);
  assert.equal(oldest.previous?.number, 2);
  assert.equal(oldest.next, undefined);
});

test('parses amendment numbers with ordinal suffixes and optional words', () => {
  assert.equal(parseAmendmentNumberQuery('1'), 1);
  assert.equal(parseAmendmentNumberQuery('42'), 42);
  assert.equal(parseAmendmentNumberQuery('042'), 42);
  assert.equal(parseAmendmentNumberQuery('42nd'), 42);
  assert.equal(parseAmendmentNumberQuery('1st'), 1);
  assert.equal(parseAmendmentNumberQuery('106th'), 106);
  assert.equal(parseAmendmentNumberQuery('amendment 42'), 42);
  assert.equal(parseAmendmentNumberQuery('42nd amendment'), 42);
  assert.equal(parseAmendmentNumberQuery('42nd amendment act'), 42);
  assert.equal(parseAmendmentNumberQuery('the 42nd'), 42);
  assert.equal(parseAmendmentNumberQuery('0'), undefined);
  assert.equal(parseAmendmentNumberQuery('107'), undefined);
  assert.equal(parseAmendmentNumberQuery('1976'), undefined);
  assert.equal(parseAmendmentNumberQuery('GST'), undefined);
  assert.equal(parseAmendmentNumberQuery(''), undefined);
});

test('parses years separately from amendment numbers', () => {
  assert.equal(parseAmendmentYearQuery('1950'), 1950);
  assert.equal(parseAmendmentYearQuery('1976'), 1976);
  assert.equal(parseAmendmentYearQuery(' 2000 '), 2000);
  assert.equal(parseAmendmentYearQuery('in 2023'), 2023);
  assert.equal(parseAmendmentYearQuery('1949'), undefined);
  assert.equal(parseAmendmentYearQuery('42'), undefined);
  assert.equal(parseAmendmentYearQuery('GST'), undefined);
});

test('number search is exact and never matches by substring', () => {
  assert.deepEqual(numbers('1'), [1]);
  assert.deepEqual(numbers('2'), [2]);
  assert.deepEqual(numbers('42'), [42]);
  assert.deepEqual(numbers('42nd'), [42]);
  assert.deepEqual(numbers('106'), [106]);
  assert.deepEqual(numbers('106th'), [106]);
  assert.deepEqual(numbers('107'), []);
  assert.deepEqual(numbers('0'), []);
  assert.deepEqual(numbers('999'), []);
});

test('year search matches the Act year exactly and keeps newest-to-oldest order', () => {
  assert.deepEqual(numbers('1976'), [42, 41, 40]);
  assert.deepEqual(numbers('2000'), [83, 82, 81, 80]);
  assert.deepEqual(numbers('2023'), [106]);
  assert.deepEqual(numbers('2021'), [105]);
  assert.deepEqual(numbers('1800'), []);
});

test('title, summary and keyword search work offline and ignore case and extra spaces', () => {
  assert.deepEqual(numbers('GST'), [101]);
  assert.deepEqual(numbers('Goods and Services Tax'), [101]);
  assert.ok(numbers('Panchayati Raj').includes(73));
  assert.ok(numbers('Fundamental Duties').includes(42));
  assert.deepEqual(numbers('Sindhi'), [21]);
  assert.deepEqual(numbers('  SINDHI  '), [21]);
  assert.ok(numbers('women').includes(106));
  assert.deepEqual(numbers('not a real amendment keyword'), []);
  assert.deepEqual(
    numbers('   '),
    constitutionAmendments.map((amendment) => amendment.number),
  );
});
