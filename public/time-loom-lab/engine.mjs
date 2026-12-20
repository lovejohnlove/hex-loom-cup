export const ENGINE_VERSION = '0.1.0';
export const MAX_INPUT_CHARS = 2000;

const STOP_WORDS = new Set([
  'about', 'after', 'again', 'also', 'and', 'are', 'because', 'been', 'being',
  'but', 'can', 'could', 'did', 'does', 'for', 'from', 'have', 'here', 'how',
  'into', 'just', 'like', 'make', 'might', 'more', 'most', 'not', 'now', 'our',
  'out', 'over', 'same', 'should', 'some', 'that', 'the', 'their', 'them',
  'then', 'there', 'these', 'they', 'this', 'those', 'through', 'time', 'too',
  'under', 'was', 'were', 'what', 'when', 'where', 'which', 'while', 'with',
  'would', 'your', 'you', 'from', 'into', 'itself', 'it', 'its', 'we', 'us',
  'who', 'why', 'within', 'without', 'doesn', 'isn', 'aren', 'wasn', 'weren',
]);

function normalize(text) {
  return text.normalize('NFKC').toLocaleLowerCase('en');
}

export function extractTerms(text) {
  const matches = normalize(text).match(/[\p{L}\p{N}]{3,}/gu) || [];
  return matches.filter((word) => !STOP_WORDS.has(word));
}

function classify(text) {
  const value = normalize(text);
  if (/\b(?:double\s*-?\s*l|double\s+ell|ll)\b/.test(value)) return 'double-l';
  if (/α\s*α|alpha\s*[-– ]\s*alpha/.test(value)) return 'alpha-alpha';
  if (/\b(?:infinity|infinite|endless)\b|∞/.test(value)) return 'infinity';
  if (/\b(?:consciousness|conscious|awake|awareness)\b/.test(value)) return 'consciousness';
  if (/\b(?:reality|real|exists?|existence|shared\s+world)\b/.test(value)) return 'reality';
  if (/\b(?:time|now|past|present|future|moment|sequence|linear)\b/.test(value)) return 'time';
  if (/\b(?:word|words|language|say|said|speak|conversation|communication)\b/.test(value)) return 'shared-words';
  return 'open-cut';
}

const RULES = {
  'double-l': {
    label: 'LL / Double L',
    reply: 'You brought “LL” into the loom. This rule keeps the double-L mark distinct from αα and from ∞; it does not assign it a settled operator or meaning. What would make the second L matter: repetition, relation, or a turn?'
  },
  'alpha-alpha': {
    label: 'αα / Alpha-alpha',
    reply: 'αα is a named mark in an earlier Liminal Engine reconstruction. This prototype does not carry over that reconstruction’s mathematics or decide how αα relates to LL. Which part of the earlier mark do you want to test here: its name, its operation, or its history?'
  },
  infinity: {
    label: 'Infinity',
    reply: 'You placed infinity in the conversation. Here, ∞ is a word under examination, not a result about the universe. Are you pointing to endless continuation, a completed whole, or a boundary that cannot be crossed?'
  },
  consciousness: {
    label: 'Consciousness',
    reply: 'This engine rearranges words by fixed rules; that behavior alone does not establish consciousness. What would count as evidence in this conversation, and who or what could witness it?'
  },
  reality: {
    label: 'Reality / shared world',
    reply: '“Reality” might name what is, what is experienced, or what becomes shareable when words circulate among minds. Which cut are you making here—and what remains outside it?'
  },
  time: {
    label: 'Time / Now',
    reply: 'The word “time” can point to order in this text, an agent’s turn, psychological time, or a broader Now. Those are not interchangeable. Which relation should the Loom hold open in this turn?'
  },
  'shared-words': {
    label: 'Words in circulation',
    reply: 'A word can describe a shared world, help make one, or do both. What changes when this word leaves one mind and enters the conversation between minds?'
  },
  'open-cut': {
    label: 'Open cut',
    reply: 'You wrote: “{input}”\nWhat distinction does that sentence make, and what does it leave outside?'
  },
};

export function createSession() {
  return { turns: 0, wordCounts: {} };
}

export function respond(input, session = createSession()) {
  if (typeof input !== 'string') throw new TypeError('The turn must be text.');
  const text = input.trim();
  if (!text) throw new Error('Add a thought before sending it to the Loom.');
  if (text.length > MAX_INPUT_CHARS) throw new Error(`Keep each turn to ${MAX_INPUT_CHARS} characters or fewer.`);

  const previousCounts = session?.wordCounts && typeof session.wordCounts === 'object'
    ? session.wordCounts
    : {};
  const wordCounts = { ...previousCounts };
  for (const term of extractTerms(text)) {
    wordCounts[term] = (Number.isSafeInteger(wordCounts[term]) ? wordCounts[term] : 0) + 1;
  }

  const rule = classify(text);
  const selected = RULES[rule];
  const reply = selected.reply.replace('{input}', text);
  const returningTerms = extractTerms(text)
    .filter((term, index, all) => all.indexOf(term) === index && wordCounts[term] > 1)
    .sort((left, right) => wordCounts[right] - wordCounts[left] || left.localeCompare(right));
  const wordEcho = returningTerms.length
    ? `Word returning in this local exchange: “${returningTerms[0]}” (${wordCounts[returningTerms[0]]} mentions). This is a count, not an interpretation.`
    : '';

  return {
    rule,
    ruleLabel: selected.label,
    reply,
    wordEcho,
    turn: (Number.isSafeInteger(session?.turns) ? session.turns : 0) + 1,
    session: { turns: (Number.isSafeInteger(session?.turns) ? session.turns : 0) + 1, wordCounts },
  };
}
