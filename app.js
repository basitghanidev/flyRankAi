const STORAGE_KEY = "flyrank.workflow.settings";

const form = document.querySelector("#settingsForm");
const statusMessage = document.querySelector("#statusMessage");
const saveButton = document.querySelector("#saveButton");
const resetButton = document.querySelector("#resetButton");
const summary = {
  projectName: document.querySelector("#summaryProject"),
  ownerEmail: document.querySelector("#summaryEmail"),
  reviewGoal: document.querySelector("#summaryGoal"),
  responseTone: document.querySelector("#summaryTone"),
  riskLevel: document.querySelector("#summaryRisk"),
  dailyDigest: document.querySelector("#summaryDigest"),
};

function getFormValues() {
  const data = new FormData(form);

  return {
    projectName: data.get("projectName"),
    ownerEmail: data.get("ownerEmail"),
    reviewGoal: data.get("reviewGoal"),
    responseTone: data.get("responseTone"),
    riskLevel: data.get("riskLevel"),
    dailyDigest: data.get("dailyDigest") === "on",
  };
}

function setError(name, message) {
  const field = form.elements[name];
  const error = document.querySelector(`#${name}Error`);

  if (!field || !error) return;

  error.textContent = message || "";

  if (field instanceof RadioNodeList) {
    Array.from(field).forEach((option) => {
      option.setAttribute("aria-invalid", message ? "true" : "false");
    });
    return;
  }

  field.setAttribute("aria-invalid", message ? "true" : "false");
}

function clearErrors() {
  ["projectName", "ownerEmail", "reviewGoal", "responseTone", "riskLevel"].forEach((name) => {
    setError(name, "");
  });
}

function renderSummary(values) {
  summary.projectName.textContent = values.projectName || "Not saved";
  summary.ownerEmail.textContent = values.ownerEmail || "Not saved";
  summary.reviewGoal.textContent = values.reviewGoal ? `${values.reviewGoal} reviews per day` : "Not saved";
  summary.responseTone.textContent = values.responseTone || "Not saved";
  summary.riskLevel.textContent = values.riskLevel || "Not saved";
  summary.dailyDigest.textContent = values.dailyDigest ? "Enabled" : "Disabled";
}

function restoreSavedSettings() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    const result = window.FlyRankSettings.validateSettings(parsed);

    if (!result.isValid) return;

    form.projectName.value = result.values.projectName;
    form.ownerEmail.value = result.values.ownerEmail;
    form.reviewGoal.value = result.values.reviewGoal;
    form.responseTone.value = result.values.responseTone;
    form.riskLevel.value = result.values.riskLevel;
    form.dailyDigest.checked = result.values.dailyDigest;
    renderSummary(result.values);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function focusFirstError(errors) {
  const firstField = Object.keys(errors)[0];
  if (!firstField) return;

  const control = form.elements[firstField];
  if (control instanceof RadioNodeList) {
    control[0].focus();
    return;
  }

  control.focus();
}

form.addEventListener("input", () => {
  statusMessage.textContent = "";
  const result = window.FlyRankSettings.validateSettings(getFormValues());

  Object.entries(result.errors).forEach(([name, message]) => setError(name, message));
  ["projectName", "ownerEmail", "reviewGoal", "responseTone", "riskLevel"]
    .filter((name) => !result.errors[name])
    .forEach((name) => setError(name, ""));

  saveButton.disabled = !result.isValid;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const result = window.FlyRankSettings.validateSettings(getFormValues());

  if (!result.isValid) {
    Object.entries(result.errors).forEach(([name, message]) => setError(name, message));
    statusMessage.textContent = "Fix the highlighted fields before saving.";
    statusMessage.dataset.state = "error";
    saveButton.disabled = true;
    focusFirstError(result.errors);
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(result.values));
  renderSummary(result.values);
  statusMessage.textContent = "Settings saved and ready for your AI review workflow.";
  statusMessage.dataset.state = "success";
  saveButton.disabled = false;
});

resetButton.addEventListener("click", () => {
  form.reset();
  clearErrors();
  localStorage.removeItem(STORAGE_KEY);
  renderSummary({});
  statusMessage.textContent = "Settings reset.";
  statusMessage.dataset.state = "success";
  saveButton.disabled = true;
});

restoreSavedSettings();
saveButton.disabled = !window.FlyRankSettings.validateSettings(getFormValues()).isValid;
