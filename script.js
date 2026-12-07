/* ==========================================================
   ALAN TURING PORTFOLIO - SCRIPT.JS
   Kopplar JS-actions till namngivna funktioner.
   ========================================================== */

const QUOTES_BY_AUTHOR = {
  turing: "We can only see a short distance ahead, but we can see plenty there that needs to be done."
};

const MODEL_EXPLANATIONS = {
  "turing-machine": "Turingmaskinen läser, skriver och flyttar ett band med symboler fram och tillbaka enligt fasta regler – den matematiska grunden för alla moderna datorer."
};

const MACHINE_STATS = {
  bombe: "The Bombe kunde testa tusentals kombinationer parallellt och reducerade tiden för att knäcka Enigma-meddelanden från veckor till minuter."
};

document.addEventListener("DOMContentLoaded", () => {
  bindActions();
});

function bindActions() {
  bindShowQuoteAction();
  bindSelectSkillRowAction();
  bindSubmitContactFormAction();
  bindExplainModelAction();
  bindShowStatsAction();
  bindSelectTimelineEntryAction();
}

/* ACTION: show-quote -> handleShowQuote */
function bindShowQuoteAction() {
  const button = document.querySelector('[data-js-action="show-quote"]');
  const target = document.querySelector('[data-js-target="quote-box"]');
  if (!button || !target) return;

  button.addEventListener("click", () => handleShowQuote(button, target));
}

function handleShowQuote(button, target) {
  const author = button.getAttribute("data-author");
  const quote = QUOTES_BY_AUTHOR[author] || "Ingen information tillgänglig.";
  target.textContent = `"${quote}"`;
}

/* ACTION: select-skill-row -> handleSelectSkillRow */
function bindSelectSkillRowAction() {
  const rows = document.querySelectorAll('[data-js-action="select-skill-row"]');
  if (rows.length === 0) return;

  rows.forEach((row) => {
    row.style.cursor = "pointer";
    row.addEventListener("click", () => handleSelectSkillRow(row, rows));
  });
}

function handleSelectSkillRow(selectedRow, allRows) {
  allRows.forEach((row) => row.classList.remove("is-selected"));
  selectedRow.classList.add("is-selected");
}

/* ACTION: submit-contact-form -> handleSubmitContactForm */
function bindSubmitContactFormAction() {
  const form = document.querySelector('[data-js-action="submit-contact-form"]');
  if (!form) return;

  form.addEventListener("submit", (event) => handleSubmitContactForm(event, form));
}

function handleSubmitContactForm(event, form) {
  const nameInput = form.querySelector('[data-js-field="name"]') || document.getElementById("name");
  const emailInput = form.querySelector('[data-js-field="email"]') || document.getElementById("email");
  const messageInput = form.querySelector('[data-js-field="message"]') || document.getElementById("message");

  if (!nameInput || !emailInput || !messageInput) return;

  if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
    event.preventDefault();
    alert("Vänligen fyll i alla fält innan du skickar meddelandet.");
  }
}

/* ACTION: explain-model -> handleExplainModel */
function bindExplainModelAction() {
  const button = document.querySelector('[data-js-action="explain-model"]');
  const target = document.querySelector('[data-js-target="machine-explanation"]');
  if (!button || !target) return;

  button.addEventListener("click", () => handleExplainModel(button, target));
}

function handleExplainModel(button, target) {
  const concept = button.getAttribute("data-concept");
  target.textContent = MODEL_EXPLANATIONS[concept] || "Ingen förklaring tillgänglig.";
}

/* ACTION: show-stats -> handleShowStats */
function bindShowStatsAction() {
  const button = document.querySelector('[data-js-action="show-stats"]');
  const target = document.querySelector('[data-js-target="stats-output"]');
  if (!button || !target) return;

  button.addEventListener("click", () => handleShowStats(button, target));
}

function handleShowStats(button, target) {
  const machine = button.getAttribute("data-machine");
  target.textContent = MACHINE_STATS[machine] || "Ingen statistik tillgänglig.";
}

/* ACTION: select-timeline-entry -> handleSelectTimelineEntry */
function bindSelectTimelineEntryAction() {
  const entries = document.querySelectorAll('[data-js-action="select-timeline-entry"]');
  if (entries.length === 0) return;

  entries.forEach((entry) => {
    entry.style.cursor = "pointer";
    entry.title = "Klicka för att markera";
    entry.addEventListener("click", () => handleSelectTimelineEntry(entry, entries));
  });
}

function handleSelectTimelineEntry(selectedEntry, allEntries) {
  allEntries.forEach((entry) => entry.classList.remove("is-active"));
  selectedEntry.classList.add("is-active");
}