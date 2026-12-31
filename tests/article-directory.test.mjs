import test from 'node:test';
import assert from 'node:assert/strict';
import {
  articleNumberKey,
  filterArticles,
  parseArticleNumberQuery,
} from '../src/data/article-directory.ts';

function article(partId, number, order, title, status = 'active') {
  return {
    id: `article-${number.toLowerCase()}`,
    number,
    title,
    partId,
    paragraphs: [],
    status,
    order,
  };
}

const parts = [
  {
    id: 'part-3',
    number: 'Part III',
    title: 'Fundamental Rights',
    articleRange: 'Articles 12–35',
    articles: [
      article('part-3', '21', 1, 'Protection of life and personal liberty'),
      article('part-3', '21A', 2, 'Right to education'),
      article('part-3', '21B', 3, 'Right to education for children'),
      article('part-3', '22', 4, 'Protection against arrest and detention in certain cases'),
    ],
  },
  {
    id: 'part-9',
    number: 'Part IX',
    title: 'The Panchayats',
    articleRange: 'Articles 243–243O',
    articles: [
      article('part-9', '243A', 5, 'Gram Sabha'),
      article('part-9', '243AA', 6, 'Test inserted suffix'),
      article('part-9', '243-I', 7, 'Constitution of Finance Commission'),
    ],
  },
  {
    id: 'part-21',
    number: 'Part XXI',
    title: 'Temporary, Transitional and Special Provisions',
    articleRange: 'Articles 369–392',
    articles: [
      article('part-21', '371A', 8, 'Special provision with respect to the State of Nagaland'),
      article('part-21', '371-I', 9, 'Special provision with respect to the State of Goa'),
    ],
  },
];

function numbers(query, options) {
  return filterArticles(parts, query, options).map((entry) => entry.article.number);
}

test('normalizes Article number queries with suffixes and punctuation', () => {
  assert.equal(parseArticleNumberQuery('21'), '21');
  assert.equal(parseArticleNumberQuery('21A'), '21A');
  assert.equal(parseArticleNumberQuery('article 21a'), '21A');
  assert.equal(parseArticleNumberQuery('Art. 243AA'), '243AA');
  assert.equal(parseArticleNumberQuery('243-I'), '243I');
  assert.equal(parseArticleNumberQuery('243 I'), '243I');
  assert.equal(parseArticleNumberQuery('371-I'), '371I');
  assert.equal(parseArticleNumberQuery('371I'), '371I');
  assert.equal(articleNumberKey('243Z-I'), '243ZI');
});

test('treats non-number queries as title searches', () => {
  assert.equal(parseArticleNumberQuery('education'), undefined);
  assert.equal(parseArticleNumberQuery(''), undefined);
  assert.equal(parseArticleNumberQuery('article'), undefined);
  assert.equal(parseArticleNumberQuery('21A education'), undefined);
});

test('number search never matches by substring', () => {
  assert.deepEqual(numbers('21'), ['21']);
  assert.deepEqual(numbers('21A'), ['21A']);
  assert.deepEqual(numbers('21B'), ['21B']);
  assert.deepEqual(numbers('243A'), ['243A']);
  assert.deepEqual(numbers('243AA'), ['243AA']);
  assert.deepEqual(numbers('371A'), ['371A']);
  assert.deepEqual(numbers('371-I'), ['371-I']);
  assert.deepEqual(numbers('371I'), ['371-I']);
  assert.deepEqual(numbers('article 2'), []);
  assert.deepEqual(numbers('999'), []);
});

test('title search is case-insensitive and ignores extra whitespace', () => {
  assert.deepEqual(numbers('EDUCATION'), ['21A', '21B']);
  assert.deepEqual(numbers('  right   to education '), ['21A', '21B']);
  assert.deepEqual(numbers('goa'), ['371-I']);
  assert.deepEqual(numbers('gram sabha'), ['243A']);
  assert.deepEqual(numbers('not a real title'), []);
});

test('Part filter limits results and combines with queries', () => {
  assert.deepEqual(numbers('', { partId: 'part-21' }), ['371A', '371-I']);
  assert.deepEqual(numbers('21', { partId: 'part-9' }), []);
  assert.deepEqual(numbers('21', { partId: 'part-3' }), ['21']);
  assert.deepEqual(numbers('education', { partId: 'part-9' }), []);
});

test('empty query returns the whole catalog in order', () => {
  assert.deepEqual(numbers(''), [
    '21',
    '21A',
    '21B',
    '22',
    '243A',
    '243AA',
    '243-I',
    '371A',
    '371-I',
  ]);
  assert.deepEqual(numbers('   '), [
    '21',
    '21A',
    '21B',
    '22',
    '243A',
    '243AA',
    '243-I',
    '371A',
    '371-I',
  ]);
});
