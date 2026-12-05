import { describe, it as test } from 'node:test';
import { strict as assert } from 'node:assert';
import {
  ARCHIVE_TOPICS,
  filterThoughtLeadershipByArchiveTopic,
  getThoughtLeadershipByArchiveTopic,
  getThoughtLeadershipByTopic,
  getSortedThoughtLeadership,
  thoughtLeadershipData,
  type ThoughtLeadershipItem,
} from '../src/data/thoughtLeadership';

describe('archive topic filters', () => {
  test('offers the four requested topics', () => {
    assert.deepEqual(ARCHIVE_TOPICS, ['Enterprise AI', 'User Experience', 'Go-to-Market', 'Inclusion']);
  });
  test('Enterprise AI includes enterprise adoption, not ABM-led interviews', () => {
    const items = getThoughtLeadershipByArchiveTopic('Enterprise AI');
    assert.ok(items.some((item) => item.id === 'humans-of-ai-brent-summers-2026'));
    assert.ok(items.every((item) => item.archiveTopic === 'Enterprise AI'));
    assert.ok(!items.some((item) => item.id === 'userled-ai-abm-2026'));
  });
  test('User Experience includes UX strategy, not enterprise AI adoption', () => {
    const items = getThoughtLeadershipByArchiveTopic('User Experience');
    assert.ok(items.some((item) => item.id === 'ux-flywheel-2020'));
    assert.ok(items.every((item) => item.archiveTopic === 'User Experience'));
    assert.ok(!items.some((item) => item.id === 'humans-of-ai-brent-summers-2026'));
  });
  test('Go-to-Market includes ABM and revenue strategy', () => {
    const items = getThoughtLeadershipByArchiveTopic('Go-to-Market');
    assert.ok(items.some((item) => item.id === 'userled-ai-abm-2026'));
    assert.ok(items.some((item) => item.id === 'linkedin-sales-revenue-org-2026'));
    assert.ok(items.every((item) => item.archiveTopic === 'Go-to-Market'));
  });
  test('Inclusion holds the workplace intervention talk', () => {
    const items = getThoughtLeadershipByArchiveTopic('Inclusion');
    assert.ok(items.some((item) => item.id === 'out-equal'));
    assert.ok(items.every((item) => item.archiveTopic === 'Inclusion'));
  });
  test('user-classified device articles sit under Enterprise AI', () => {
    const ids = ['onq-reduce-it-costs-2025', 'onq-snapdragon-x-series-2025', 'onq-green-difference-2023'];
    const items = getThoughtLeadershipByArchiveTopic('Enterprise AI');
    for (const id of ids) assert.ok(items.some((item) => item.id === id), `${id} missing from Enterprise AI`);
    assert.ok(thoughtLeadershipData.every((item) => item.archiveTopic !== undefined), 'every item has a topic');
  });
  test('All preserves the entire archive and newest-first sorting', () => {
    const items = getThoughtLeadershipByArchiveTopic('all');
    assert.equal(items.length, thoughtLeadershipData.length);
    assert.deepEqual(items, getSortedThoughtLeadership());
    for (let i = 1; i < items.length; i++) {
      assert.ok(items[i - 1].date >= items[i].date);
    }
  });
  test('unclassified entries stay in All without a guessed topic', () => {
    const pending: ThoughtLeadershipItem = { id: 'pending', type: 'panel', title: 'Pending', date: '2026-01-01' };
    assert.deepEqual(filterThoughtLeadershipByArchiveTopic([pending], 'all'), [pending]);
    for (const topic of ARCHIVE_TOPICS) {
      assert.deepEqual(filterThoughtLeadershipByArchiveTopic([pending], topic), []);
    }
  });
  test('new topic links use primary classifications and legacy tag links still work', () => {
    assert.deepEqual(getThoughtLeadershipByTopic('enterprise ai'), getThoughtLeadershipByArchiveTopic('Enterprise AI'));
    assert.ok(getThoughtLeadershipByTopic('UX').some((item) => item.id === 'ux-flywheel-2020'));
  });
});