import test from 'node:test';
import assert from 'node:assert/strict';
import { createSession, respond } from '../public/time-loom-lab/engine.mjs';

test('double L has its own visible rule and is not silently equated with alpha-alpha', () => {
  const result = respond('What might LL mean beside infinity?');
  assert.equal(result.rule, 'double-l');
  assert.match(result.reply, /distinct from αα and from ∞/);
});

test('alpha-alpha is recognized as a separate open term', () => {
  const result = respond('What does αα do?');
  assert.equal(result.rule, 'alpha-alpha');
  assert.match(result.reply, /does not carry over.*mathematics/i);
});

test('same turn and same input produce the same rule reply', () => {
  const first = respond('What is now?');
  const second = respond('What is now?');
  assert.equal(first.rule, second.rule);
  assert.equal(first.reply, second.reply);
  assert.match(first.reply, /psychological time/);
});

test('repeated words are counted only in the supplied session state', () => {
  let session = createSession();
  const first = respond('Reality moves through words.', session);
  session = first.session;
  assert.equal(first.wordEcho, '');
  const second = respond('Reality can be shared through words.', session);
  assert.match(second.wordEcho, /“reality” \(2 mentions\)/);
  assert.equal(second.turn, 2);
  assert.equal(createSession().turns, 0);
});

test('generic reply quotes user text as text and names its rule', () => {
  const result = respond('A stone is listening.');
  assert.equal(result.ruleLabel, 'Open cut');
  assert.match(result.reply, /“A stone is listening\.”/);
});

test('empty or overlong turns are rejected', () => {
  assert.throws(() => respond('   '), /Add a thought/);
  assert.throws(() => respond('x'.repeat(2001)), /2000 characters/);
});
