import { createSession, ENGINE_VERSION, MAX_INPUT_CHARS, respond } from './engine.mjs';

const form = document.querySelector('#turn-form');
const input = document.querySelector('#turn-input');
const transcript = document.querySelector('#transcript');
const status = document.querySelector('#status');
const clearButton = document.querySelector('#clear-session');
const exportButton = document.querySelector('#export-transcript');
const starterButtons = document.querySelectorAll('[data-starter]');

let session = createSession();
let turns = [];
input.maxLength = MAX_INPUT_CHARS;

function addMessage(role, text, detail = '') {
  const item = document.createElement('article');
  item.className = `message message--${role}`;
  const heading = document.createElement('p');
  heading.className = 'message__label';
  heading.textContent = role === 'user' ? 'Your words' : 'Rule reply';
  const body = document.createElement('p');
  body.className = 'message__body';
  body.textContent = text;
  item.append(heading, body);
  if (detail) {
    const note = document.createElement('p');
    note.className = 'message__detail';
    note.textContent = detail;
    item.append(note);
  }
  transcript.append(item);
  item.scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}

function updateStatus(message) {
  status.textContent = message;
}

function handleTurn(text) {
  const clean = text.trim();
  if (!clean) {
    updateStatus('Write a thought first.');
    input.focus();
    return;
  }
  try {
    const result = respond(clean, session);
    session = result.session;
    turns.push({ turn: result.turn, user: clean, rule: result.ruleLabel, reply: result.reply, wordEcho: result.wordEcho });
    addMessage('user', clean);
    addMessage('engine', result.reply, `Rule: ${result.ruleLabel}${result.wordEcho ? ` · ${result.wordEcho}` : ''}`);
    updateStatus(`Turn ${result.turn} · Liminal Engine ${ENGINE_VERSION} · rules only`);
    input.value = '';
    input.focus();
  } catch (error) {
    updateStatus(error.message);
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  handleTurn(input.value);
});

for (const button of starterButtons) {
  button.addEventListener('click', () => {
    input.value = button.dataset.starter || '';
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  });
}

clearButton.addEventListener('click', () => {
  session = createSession();
  turns = [];
  transcript.replaceChildren();
  updateStatus('Session cleared. Nothing from the previous session was saved.');
  input.focus();
});

exportButton.addEventListener('click', () => {
  if (!turns.length) {
    updateStatus('There are no turns to export yet.');
    return;
  }
  const file = {
    title: 'Time Loom — Liminal Engine local transcript',
    engineVersion: ENGINE_VERSION,
    storage: 'This file was created only after the user chose Export. No transcript was sent to a server.',
    turns,
  };
  const blob = new Blob([JSON.stringify(file, null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'time-loom-local-transcript.json';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  updateStatus('Transcript exported to your device.');
});
