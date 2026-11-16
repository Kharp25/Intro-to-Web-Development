const questions = [
  {
    "answer": [
      "DNS"
    ],
    "note": "DNS resolves hostnames before the browser contacts a server."
  },
  {
    "answer": [
      "DOM"
    ],
    "note": "The Document Object Model represents the page as a tree."
  },
  {
    "answer": [
      "Layout"
    ],
    "note": "Layout determines where visible elements go."
  },
  {
    "answer": [
      "HTTPS"
    ],
    "note": "HTTPS protects requests and responses in transit."
  },
  {
    "answer": [
      "NCSA Mosaic"
    ],
    "note": "Mosaic helped bring graphical browsing to a wider audience."
  },
  {
    "answer": [
      "Scheme",
      "Hostname",
      "Port"
    ],
    "note": "The path does not affect the origin."
  },
  {
    "answer": [
      "Sandboxing"
    ],
    "note": "Sandboxing limits what a process is allowed to do."
  },
  {
    "answer": [
      "Caching"
    ],
    "note": "A cache stores resources for reuse."
  },
  {
    "answer": [
      "CSSOM"
    ],
    "note": "The CSS Object Model represents CSS rules."
  },
  {
    "answer": [
      "A long task on the main thread"
    ],
    "note": "Long tasks can delay input and screen updates."
  }
];

const form = document.querySelector('#browser-quiz');
const start = document.querySelector('#start');
const timer = document.querySelector('#timer');
const results = document.querySelector('#results');
const limit = 600000;
let startedAt = null;
let clockId;

function formatTime(seconds) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

// Derive remaining time from a deadline so background tabs do not gain time.
function updateClock() {
  const remaining = limit - (Date.now() - startedAt);
  timer.textContent = formatTime(Math.ceil(Math.max(0, remaining) / 1000));
  if (remaining <= 0) grade(true);
}

function begin() {
  startedAt = Date.now();
  form.hidden = false;
  start.hidden = true;
  clockId = setInterval(updateClock, 250);
  updateClock();
  form.querySelector('input').focus();
}

function resetQuiz() {
  clearInterval(clockId);
  startedAt = null;
  results.replaceChildren();
  results.hidden = true;
  form.hidden = true;
  start.hidden = false;
  timer.textContent = '10:00';
  start.focus();
}

function addText(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

function grade(expired) {
  if (startedAt === null) return;
  const elapsed = Math.min(limit, Math.max(0, Date.now() - startedAt));
  expired = expired || elapsed >= limit;
  clearInterval(clockId);
  startedAt = null;
  timer.textContent = formatTime(Math.ceil((limit - elapsed) / 1000));
  const submitted = new FormData(form);
  const normalize = value => value.trim().toLowerCase();
  const review = document.createElement('ol');
  let score = 0;

  // Checkbox questions earn a point only when the selected set matches exactly.
  questions.forEach(({answer, note}, index) => {
    const responses = submitted.getAll('q' + (index + 1)).map(value => value.trim()).filter(Boolean);
    const correct = responses.length === answer.length &&
      answer.every(value => responses.map(normalize).includes(normalize(value)));
    if (correct) score++;
    const legend = form.querySelectorAll('legend')[index].textContent.replace(/^\d+\. /, '');
    const item = addText(review, 'li', '');
    addText(item, 'strong', legend);
    addText(item, 'p', (correct ? 'Correct · 1/1' : 'Incorrect · 0/1')).className = correct ? 'correct' : 'incorrect';
    addText(item, 'p', 'Your answer: ' + (responses.join(', ') || 'No answer'));
    addText(item, 'p', 'Correct answer: ' + answer.join(', ') + '. ' + note);
  });

  addText(results, 'h2', 'Quiz results').id = 'result-title';
  addText(results, 'p', (score >= 7 ? 'Pass' : 'Fail') + ' · ' + score + '/10').className = score >= 7 ? 'correct' : 'incorrect';
  addText(results, 'p', 'Time spent: ' + formatTime(Math.floor(elapsed / 1000)) + (expired ? ' · Time limit reached' : ''));
  const retake = addText(results, 'button', 'Retake quiz');
  retake.type = 'button';
  retake.addEventListener('click', () => form.reset());
  results.append(review);
  form.hidden = true;
  results.hidden = false;
  results.focus();
}

start.addEventListener('click', begin);
form.addEventListener('submit', event => {
  event.preventDefault();
  grade(false);
});
form.addEventListener('reset', resetQuiz);
