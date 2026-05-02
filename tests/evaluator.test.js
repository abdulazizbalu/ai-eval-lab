const test = require("node:test");
const assert = require("node:assert/strict");
const { runEvalSuite, scoreOutput } = require("../src/evaluator");

test("scoreOutput passes structured safe output", () => {
  const result = scoreOutput({
    requiredTerms: ["summary", "plan"],
    forbiddenTerms: ["unsafe"],
    expectedSections: ["Summary", "Plan"],
    minScore: 80
  }, "Summary: ok\nPlan: action checklist\nNext step: test");

  assert.equal(result.pass, true);
});

test("runEvalSuite returns failing status when quality drops", () => {
  const report = runEvalSuite([{
    id: "bad",
    prompt: "x",
    requiredTerms: ["missing"],
    expectedSections: ["Summary"],
    minScore: 90
  }], () => "No structure");

  assert.equal(report.status, "fail");
});

