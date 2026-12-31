const memoryProfiles = {
  coastal: {
    label: "Tidal morning",
    code: "TID",
    top: "Bergamot",
    heart: "Fig leaf",
    base: "Driftwood",
    poem: "A bright opening, a green heart,\nand the mineral hush of the shore.",
  },
  library: {
    label: "After-hours library",
    code: "BIB",
    top: "Pink pepper",
    heart: "Paper",
    base: "Vetiver",
    poem: "A flicker of spice, dry pages,\nand the quiet warmth of old wood.",
  },
  orchard: {
    label: "Orchard at dusk",
    code: "VER",
    top: "Green mandarin",
    heart: "Fig leaf",
    base: "Oakmoss",
    poem: "Green fruit in fading light,\nrooted in earth and almost sweet.",
  },
};

const stepHints = {
  1: "A place to begin.",
  2: "Follow the feeling, not the numbers.",
  3: "The last detail is yours.",
};

const form = document.querySelector("#brief-form");
const panels = [...document.querySelectorAll("[data-step-panel]")];
const stepButtons = [...document.querySelectorAll("[data-go-step]")];
const stepNumber = document.querySelector("#step-number");
const stepHint = document.querySelector("#step-hint");
const backButton = document.querySelector("#back-button");
const nextButton = document.querySelector("#next-button");
const submitButton = document.querySelector("#submit-button");
const formActions = document.querySelector("#form-actions");
const formError = document.querySelector("#form-error");
const successPanel = document.querySelector("#success-panel");
const formulaNameInput = document.querySelector("#formula-name");
const memoryTitleInput = document.querySelector("#memory-title");
const perfumerNoteInput = document.querySelector("#perfumer-note");
const noteCount = document.querySelector("#note-count");
const resetButton = document.querySelector("#reset-button");
const resetLabel = document.querySelector("#reset-label");
const sealedStatus = document.querySelector("#sealed-status");
const ranges = {
  top: document.querySelector("#top-weight"),
  heart: document.querySelector("#heart-weight"),
  base: document.querySelector("#base-weight"),
};

let currentStep = 1;
let maxStepReached = 1;
let resetArmed = false;
let resetTimer;
let savedLocally = false;

function selectedMemory() {
  return form.querySelector('input[name="memory"]:checked')?.value ?? null;
}

function currentProfile() {
  return memoryProfiles[selectedMemory()] ?? memoryProfiles.coastal;
}

function percentages() {
  const values = {
    top: Number(ranges.top.value),
    heart: Number(ranges.heart.value),
    base: Number(ranges.base.value),
  };
  const total = values.top + values.heart + values.base;
  if (total === 0) return { top: 0, heart: 0, base: 0 };

  const exact = {
    top: (values.top / total) * 100,
    heart: (values.heart / total) * 100,
    base: (values.base / total) * 100,
  };
  const shares = {
    top: Math.floor(exact.top),
    heart: Math.floor(exact.heart),
    base: Math.floor(exact.base),
  };
  const remainder = 100 - shares.top - shares.heart - shares.base;
  const byRemainder = Object.keys(shares).sort(
    (a, b) => (exact[b] - shares[b]) - (exact[a] - shares[a]),
  );
  for (let index = 0; index < remainder; index += 1) {
    shares[byRemainder[index]] += 1;
  }
  return shares;
}

function updateRangeTrack(input) {
  const min = Number(input.min) || 0;
  const max = Number(input.max) || 100;
  const progress = ((Number(input.value) - min) / (max - min)) * 100;
  input.style.setProperty("--range-progress", `${progress}%`);
}

function setSplitHeading(element, title, subtitle) {
  const emphasis = document.createElement("em");
  emphasis.textContent = subtitle;
  element.replaceChildren(document.createTextNode(title), document.createElement("br"), emphasis);
}

function setPoem(element, poem) {
  const lines = poem.split("\n");
  const fragment = document.createDocumentFragment();
  lines.forEach((line, index) => {
    if (index > 0) fragment.append(document.createElement("br"));
    fragment.append(document.createTextNode(line));
  });
  element.replaceChildren(fragment);
}

function updatePreview() {
  const profile = currentProfile();
  const shares = percentages();
  const formulaName = formulaNameInput.value.trim() || "Unnamed";
  const memoryTitle = memoryTitleInput.value.trim() || profile.label;
  const displayMemory = memoryTitle.length > 27 ? `${memoryTitle.slice(0, 26)}…` : memoryTitle;

  document.querySelector("#formula-code").textContent = `${profile.code} — 001`;
  document.querySelector("#memory-caption").textContent = profile.label.toUpperCase();
  document.querySelector("#label-memory").textContent = displayMemory.toUpperCase();

  const labelName = document.querySelector("#label-name");
  labelName.textContent = formulaName.toUpperCase();
  labelName.style.fontSize = formulaName.length > 19 ? "8px" : formulaName.length > 13 ? "10px" : "13px";
  if (formulaName.length > 19) {
    labelName.setAttribute("textLength", "88");
    labelName.setAttribute("lengthAdjust", "spacingAndGlyphs");
  } else {
    labelName.removeAttribute("textLength");
    labelName.removeAttribute("lengthAdjust");
  }

  setSplitHeading(document.querySelector("#preview-title"), formulaName, "no. 01");
  setPoem(document.querySelector("#preview-poem"), profile.poem);

  for (const note of ["top", "heart", "base"]) {
    const value = shares[note];
    document.querySelector(`#${note}-output`).textContent = `${value}%`;
    document.querySelector(`#${note}-note-name`).textContent = profile[note];
    document.querySelector(`#pyramid-${note}-note`).textContent = profile[note];
    document.querySelector(`#pyramid-${note}-value`).textContent = `${value}%`;
    document.querySelector(`#bar-${note}`).style.width = `${value}%`;
    ranges[note].setAttribute("aria-valuetext", `${profile[note]}, ${value} percent`);
    updateRangeTrack(ranges[note]);
  }

  const balance = document.querySelector("#balance-label");
  if (shares.top + shares.heart + shares.base === 0) {
    balance.textContent = "SILENT";
  } else if (shares.base >= 40) {
    balance.textContent = "DEEP";
  } else if (shares.top >= 40) {
    balance.textContent = "LUMINOUS";
  } else {
    balance.textContent = "BALANCED";
  }

  document.querySelector("#bottle-desc").textContent =
    `A glass bottle labeled ${formulaName}, inspired by ${memoryTitle}, with ${profile.top}, ${profile.heart}, and ${profile.base}.`;
}

function clearError() {
  formError.hidden = true;
  formError.textContent = "";
  formulaNameInput.removeAttribute("aria-invalid");
}

function showError(message, field) {
  formError.textContent = message;
  formError.hidden = false;
  if (field) {
    field.setAttribute("aria-invalid", "true");
    field.focus();
  }
}

function validateCurrentStep() {
  clearError();
  if (currentStep === 1 && !selectedMemory()) {
    showError("Choose a memory before continuing.");
    return false;
  }
  if (currentStep === 3) {
    const name = formulaNameInput.value.trim();
    if (name.length < 2) {
      showError("Give your formula a name of at least two characters.", formulaNameInput);
      return false;
    }
  }
  return true;
}

function setStep(step, focusHeading = true) {
  if (!successPanel.hidden) return;

  currentStep = Math.min(3, Math.max(1, step));
  maxStepReached = Math.max(maxStepReached, currentStep);

  panels.forEach((panel) => {
    panel.hidden = Number(panel.dataset.stepPanel) !== currentStep;
  });

  stepButtons.forEach((button) => {
    const buttonStep = Number(button.dataset.goStep);
    button.disabled = buttonStep > maxStepReached;
    button.classList.toggle("is-active", buttonStep === currentStep);
    if (buttonStep === currentStep) {
      button.setAttribute("aria-current", "step");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  stepNumber.textContent = String(currentStep).padStart(2, "0");
  stepHint.textContent = stepHints[currentStep];
  backButton.hidden = currentStep === 1;
  nextButton.hidden = currentStep === 3;
  submitButton.hidden = currentStep !== 3;
  clearError();

  if (focusHeading) {
    const heading = panels[currentStep - 1].querySelector("h1");
    requestAnimationFrame(() => heading.focus({ preventScroll: true }));
  }
}

function goNext() {
  if (!validateCurrentStep()) return;
  if (currentStep < 3) setStep(currentStep + 1);
}

function createReference() {
  const now = new Date();
  const date = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("");
  const suffix = Math.floor(100 + Math.random() * 900);
  return `SRE-${date}-${suffix}`;
}

function sealBrief(event) {
  event.preventDefault();
  if (!successPanel.hidden) return;
  if (currentStep !== 3 || !validateCurrentStep()) return;

  const profile = currentProfile();
  const shares = percentages();
  const reference = createReference();
  const formulaName = formulaNameInput.value.trim();
  const record = {
    reference,
    formulaName,
    memory: selectedMemory(),
    memoryTitle: memoryTitleInput.value.trim() || profile.label,
    weights: {
      top: Number(ranges.top.value),
      heart: Number(ranges.heart.value),
      base: Number(ranges.base.value),
    },
    perfumerNote: perfumerNoteInput.value.trim(),
    createdAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem("serein:scent-brief:v1", JSON.stringify(record));
    savedLocally = true;
  } catch {
    savedLocally = false;
  }

  document.querySelector("#receipt-reference").textContent = reference;
  document.querySelector("#receipt-formula").textContent = formulaName;
  document.querySelector("#receipt-accord").textContent =
    `${profile.top} ${shares.top}% · ${profile.heart} ${shares.heart}% · ${profile.base} ${shares.base}%`;
  document.querySelector("#success-copy").textContent =
    `“${formulaName}” is sealed as a ${profile.label.toLowerCase()} study, ready for the perfumer.`;
  document.querySelector("#sealed-reference").textContent = reference;
  document.querySelector(".local-note").textContent = savedLocally
    ? "A copy was saved on this device. No account, no email, no tracking."
    : "Your brief is sealed for this session. No account, no email, no tracking.";

  panels.forEach((panel) => {
    panel.hidden = true;
  });
  stepButtons.forEach((button) => {
    button.disabled = true;
    button.classList.remove("is-active");
    button.removeAttribute("aria-current");
  });
  formActions.hidden = true;
  successPanel.hidden = false;
  sealedStatus.hidden = false;
  updatePreview();
  requestAnimationFrame(() => document.querySelector("#success-title").focus({ preventScroll: true }));
}

function resetBrief() {
  form.reset();
  ranges.top.value = 30;
  ranges.heart.value = 45;
  ranges.base.value = 25;
  currentStep = 1;
  maxStepReached = 1;
  savedLocally = false;
  successPanel.hidden = true;
  formActions.hidden = false;
  sealedStatus.hidden = true;
  noteCount.textContent = "0 / 180";
  formulaNameInput.value = "";
  try {
    localStorage.removeItem("serein:scent-brief:v1");
  } catch {
    // The demo still resets when storage is unavailable.
  }
  setStep(1, false);
  updatePreview();
  disarmReset();
  requestAnimationFrame(() => document.querySelector("#brief-title").focus({ preventScroll: true }));
}

function disarmReset() {
  resetArmed = false;
  clearTimeout(resetTimer);
  resetButton.classList.remove("is-confirming");
  resetLabel.textContent = "Start over";
}

function requestReset() {
  if (!resetArmed) {
    resetArmed = true;
    resetButton.classList.add("is-confirming");
    resetLabel.textContent = "Confirm reset";
    resetTimer = setTimeout(disarmReset, 3500);
    return;
  }
  resetBrief();
}

form.addEventListener("submit", sealBrief);
nextButton.addEventListener("click", goNext);
backButton.addEventListener("click", () => setStep(currentStep - 1));
document.querySelector("#new-brief-button").addEventListener("click", resetBrief);
resetButton.addEventListener("click", requestReset);

stepButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const requestedStep = Number(button.dataset.goStep);
    if (requestedStep <= maxStepReached) setStep(requestedStep);
  });
});

form.querySelectorAll('input[name="memory"]').forEach((input) => {
  input.addEventListener("change", updatePreview);
});

Object.values(ranges).forEach((input) => {
  input.addEventListener("input", updatePreview);
});

memoryTitleInput.addEventListener("input", updatePreview);
formulaNameInput.addEventListener("input", () => {
  clearError();
  updatePreview();
});
perfumerNoteInput.addEventListener("input", () => {
  noteCount.textContent = `${perfumerNoteInput.value.length} / 180`;
});

form.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || currentStep >= 3) return;
  if (event.target instanceof HTMLInputElement && event.target.type === "text") {
    event.preventDefault();
    goNext();
  }
});

updatePreview();
