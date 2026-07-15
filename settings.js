(function registerSettingsModule(globalScope) {
  const TONES = new Set(["balanced", "direct", "coaching"]);
  const RISK_LEVELS = new Set(["low", "medium", "high"]);

  function cleanString(value) {
    return String(value || "").trim();
  }

  function validateSettings(input) {
    const values = {
      projectName: cleanString(input.projectName),
      ownerEmail: cleanString(input.ownerEmail).toLowerCase(),
      reviewGoal: Number(input.reviewGoal),
      responseTone: cleanString(input.responseTone),
      riskLevel: cleanString(input.riskLevel),
      dailyDigest: Boolean(input.dailyDigest),
    };

    const errors = {};

    if (values.projectName.length < 3 || values.projectName.length > 60) {
      errors.projectName = "Use 3 to 60 characters for the project name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.ownerEmail)) {
      errors.ownerEmail = "Enter a valid email address.";
    }

    if (!Number.isInteger(values.reviewGoal) || values.reviewGoal < 1 || values.reviewGoal > 8) {
      errors.reviewGoal = "Choose a whole number from 1 to 8.";
    }

    if (!TONES.has(values.responseTone)) {
      errors.responseTone = "Choose a response tone.";
    }

    if (!RISK_LEVELS.has(values.riskLevel)) {
      errors.riskLevel = "Choose a review strictness level.";
    }

    return {
      errors,
      isValid: Object.keys(errors).length === 0,
      values,
    };
  }

  const api = { validateSettings };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  globalScope.FlyRankSettings = api;
})(typeof window !== "undefined" ? window : globalThis);
