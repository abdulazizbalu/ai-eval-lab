const fs = require("node:fs");
const { runEvalSuite } = require("./evaluator");

const file = process.argv[2];
if (!file) {
  console.error("Usage: node src/cli.js <dataset.json>");
  process.exit(1);
}

const dataset = JSON.parse(fs.readFileSync(file, "utf8"));
const report = runEvalSuite(dataset);
console.log(JSON.stringify(report, null, 2));
process.exit(report.status === "pass" ? 0 : 1);

