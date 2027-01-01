import test from 'node:test';
import assert from 'node:assert/strict';
import { filterSchedules, parseScheduleNumberQuery } from '../src/data/schedule-directory.ts';
import { constitutionSchedules } from '../src/data/schedules.ts';

function ids(query) {
  return filterSchedules(constitutionSchedules, query).map((schedule) => schedule.id);
}

test('parses Schedule numbers and ordinals', () => {
  assert.equal(parseScheduleNumberQuery('1'), 1);
  assert.equal(parseScheduleNumberQuery(' 12 '), 12);
  assert.equal(parseScheduleNumberQuery('05'), 5);
  assert.equal(parseScheduleNumberQuery('1st'), 1);
  assert.equal(parseScheduleNumberQuery('12th'), 12);
  assert.equal(parseScheduleNumberQuery('first'), 1);
  assert.equal(parseScheduleNumberQuery('Twelfth'), 12);
  assert.equal(parseScheduleNumberQuery('first schedule'), 1);
  assert.equal(parseScheduleNumberQuery('schedule 7'), 7);
  assert.equal(parseScheduleNumberQuery('  schedule   fifth '), 5);
});

test('treats titles, subjects and out-of-range numbers as searches', () => {
  assert.equal(parseScheduleNumberQuery('oaths'), undefined);
  assert.equal(parseScheduleNumberQuery('schedule'), undefined);
  assert.equal(parseScheduleNumberQuery('13'), undefined);
  assert.equal(parseScheduleNumberQuery('0'), undefined);
  assert.equal(parseScheduleNumberQuery(''), undefined);
});

test('finds a Schedule by number or ordinal only, never by substring', () => {
  assert.deepEqual(ids('1'), ['first']);
  assert.deepEqual(ids('first'), ['first']);
  assert.deepEqual(ids('schedule 5'), ['fifth']);
  assert.deepEqual(ids('12'), ['twelfth']);
  assert.deepEqual(ids('13'), []);
});

test('finds Schedules by title and subject keywords', () => {
  assert.deepEqual(ids('oaths'), ['third']);
  assert.deepEqual(ids('languages'), ['eighth']);
  assert.deepEqual(ids('panchayats'), ['eleventh']);
  assert.deepEqual(ids('municipalities'), ['twelfth']);
  assert.deepEqual(ids('defection'), ['tenth']);
  assert.deepEqual(ids('Meghalaya'), ['sixth']);
  assert.deepEqual(ids('Council of States'), ['fourth']);
  assert.deepEqual(ids('scheduled areas'), ['fifth']);
  assert.deepEqual(ids('UNION LIST'), ['seventh']);
});

test('search is case-insensitive, ignores extra spaces and returns an empty array when nothing matches', () => {
  assert.deepEqual(ids('  OATHS  '), ['third']);
  assert.deepEqual(ids('no such schedule'), []);
});

test('an empty query returns all twelve Schedules in order', () => {
  assert.deepEqual(ids(''), [
    'first',
    'second',
    'third',
    'fourth',
    'fifth',
    'sixth',
    'seventh',
    'eighth',
    'ninth',
    'tenth',
    'eleventh',
    'twelfth',
  ]);
  assert.equal(ids('   ').length, 12);
});
