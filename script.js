const form = document.querySelector("#settingsForm");
const message = document.querySelector("#message");

const summaries = {
  projectName: document.querySelector("#summaryProject"),
  email: document.querySelector("#summaryEmail"),
  notificationLevel: document.querySelector("#summaryNotifications"),
  dailyGoal: document.querySelector("#summaryGoal"),
};

function updateSummary(values) {
  summaries.projectName.textContent = values.projectName || "Not set";
  summaries.email.textContent = values.email || "Not set";
  summaries.notificationLevel.textContent = values.notificationLevel || "Not set";
  summaries.dailyGoal.textContent = values.dailyGoal ? `${values.dailyGoal} reviews` : "Not set";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const values = {
    projectName: form.projectName.value.trim(),
    email: form.email.value.trim(),
    notificationLevel: form.notificationLevel.value,
    dailyGoal: form.dailyGoal.value,
    shareProgress: form.shareProgress.checked,
  };

  if (!values.projectName || !values.email || !values.notificationLevel || !values.dailyGoal) {
    message.textContent = "Please complete all fields before saving.";
    return;
  }

  if (!values.email.includes("@")) {
    message.textContent = "Please enter a valid email address.";
    return;
  }

  message.textContent = "Settings saved.";
  message.style.color = "#08775d";
  updateSummary(values);
});
