import test from 'node:test';
import assert from 'node:assert/strict';
import {AGE_BANDS, CREW, getCrewAdvice, routeQuestion} from '../crew-core.mjs';

test('every crew guide provides complete advice for every age band', () => {
  assert.equal(CREW.length, 5);
  for (const member of CREW) {
    for (const age of Object.keys(AGE_BANDS)) {
      const advice = getCrewAdvice(member.id, age);
      for (const field of ['question', 'happening', 'tryToday', 'ask', 'notice', 'reachOut']) {
        assert.ok(advice[field].length > 20, `${member.id}/${age} needs ${field}`);
      }
    }
  }
});

test('question routing selects the relevant guide without storing input', () => {
  assert.equal(routeQuestion('Bedtime and our morning routine are hard').id, 'routine');
  assert.equal(routeQuestion('How do I talk about a friendship feeling?').id, 'emotion');
  assert.equal(routeQuestion('What should we do about online privacy?').id, 'safety');
  assert.equal(routeQuestion('Can we make an offline weekend game?').id, 'adventure');
  assert.equal(routeQuestion('Math homework is hurting confidence').id, 'learning');
  assert.equal(routeQuestion('Something else entirely').id, 'learning');
  assert.equal(routeQuestion(''), null);
});

test('emotion guidance explicitly avoids diagnosis and safety guidance escalates danger', () => {
  assert.match(getCrewAdvice('emotion', '6-8').reachOut, /does not diagnose/i);
  assert.match(getCrewAdvice('safety', '9-12').reachOut, /immediate danger/i);
});
