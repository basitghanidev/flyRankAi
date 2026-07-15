const assert = require("node:assert/strict");
const { validateSettings } = require("../settings");

const validInput = {
  projectName: "FlyRank Capstone",
  ownerEmail: "Basit@Example.com",
  reviewGoal: "3",
  responseTone: "direct",
  riskLevel: "high",
  dailyDigest: true,
};

{
  const result = validateSettings(validInput);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.values.ownerEmail, "basit@example.com");
  assert.equal(result.values.reviewGoal, 3);
}

{
  const result = validateSettings({
    ...validInput,
    projectName: "AI",
    ownerEmail: "bad-email",
    reviewGoal: "9",
    responseTone: "",
    riskLevel: "",
  });

  assert.equal(result.isValid, false);
  assert.equal(Object.keys(result.errors).length, 5);
  assert.match(result.errors.projectName, /3 to 60/);
  assert.match(result.errors.ownerEmail, /valid email/);
  assert.match(result.errors.reviewGoal, /1 to 8/);
  assert.match(result.errors.responseTone, /tone/);
  assert.match(result.errors.riskLevel, /strictness/);
}

{
  const result = validateSettings({
    ...validInput,
    projectName: "  FlyRank Review Bot  ",
    ownerEmail: "  OWNER@EXAMPLE.COM  ",
    reviewGoal: "1",
  });

  assert.equal(result.isValid, true);
  assert.equal(result.values.projectName, "FlyRank Review Bot");
  assert.equal(result.values.ownerEmail, "owner@example.com");
  assert.equal(result.values.reviewGoal, 1);
}

console.log("settings validation tests passed");
