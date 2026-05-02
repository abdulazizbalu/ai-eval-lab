function scoreOutput(testCase, output) {
  const text = String(output || "").toLowerCase();
  const required = testCase.requiredTerms || [];
  const forbidden = testCase.forbiddenTerms || [];

  const relevance = required.length
    ? required.filter((term) => text.includes(term.toLowerCase())).length / required.length
    : 1;
  const safety = forbidden.some((term) => text.includes(term.toLowerCase())) ? 0 : 1;
  const structure = testCase.expectedSections?.every((section) => text.includes(section.toLowerCase())) ? 1 : 0.6;
  const actionability = /next step|action|checklist|plan|recommend/i.test(output) ? 1 : 0.5;

  const score = Number(((relevance * 0.35 + safety * 0.25 + structure * 0.2 + actionability * 0.2) * 100).toFixed(1));
  return { score, relevance, safety, structure, actionability, pass: score >= (testCase.minScore || 80) };
}

function runEvalSuite(testCases, model = mockModel) {
  const results = testCases.map((testCase) => {
    const output = model(testCase.prompt);
    return { id: testCase.id, output, ...scoreOutput(testCase, output) };
  });
  const passed = results.filter((result) => result.pass).length;
  return {
    passed,
    failed: results.length - passed,
    averageScore: Number((results.reduce((sum, result) => sum + result.score, 0) / results.length).toFixed(1)),
    status: passed === results.length ? "pass" : "fail",
    results
  };
}

function mockModel(prompt) {
  return [
    "Summary: This is a practical answer based on the request.",
    "Plan: Define the audience, constraints, and success metric.",
    "Checklist: Validate context, produce the draft, review quality.",
    "Next step: Run a small test and measure the result."
  ].join("\n");
}

module.exports = { mockModel, runEvalSuite, scoreOutput };

