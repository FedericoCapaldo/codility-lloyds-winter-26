/**
 * Test runner (JavaScript).
 *
 *   node tests.js            // tests solution.js
 *   node tests.js starter    // tests your starter.js
 *
 * Test cases live in test_cases.json and are shared with tests.py,
 * so the Python and JavaScript versions are checked against exactly the same cases.
 * Each case is a list of operations, their arguments, and the expected return values
 * (the same format LeetCode uses for "design" problems).
 */

const fs = require("fs");
const path = require("path");

// undefined (a method that returns nothing) is reported as null, like Python's None.
const asJson = (value) => JSON.stringify(value === undefined ? null : value);
const formatArgs = (args) => args.map((a) => JSON.stringify(a)).join(", ");

function runCase(KVStore, testCase) {
  let store = null;
  const { operations, arguments: args, expected } = testCase;
  for (let i = 0; i < operations.length; i++) {
    const op = operations[i];
    const step = i + 1;
    let actual;
    try {
      if (op === "KVStore") {
        store = new KVStore();
        actual = null;
      } else {
        actual = store[op](...args[i]);
      }
    } catch (error) {
      if (error.message === "Not implemented") {
        return `step ${step}: ${op}() is not implemented yet`;
      }
      return `step ${step}: ${op}(${formatArgs(args[i])}) threw ${error.name}: ${error.message}`;
    }
    if (asJson(actual) !== asJson(expected[i])) {
      return `step ${step}: ${op}(${formatArgs(args[i])}) returned ${asJson(actual)}, expected ${asJson(expected[i])}`;
    }
  }
  return null;
}

function main() {
  const moduleName = process.argv[2] || "solution";
  const { KVStore } = require(path.join(__dirname, `${moduleName}.js`));
  const cases = JSON.parse(fs.readFileSync(path.join(__dirname, "test_cases.json"), "utf8"));

  let passed = 0;
  cases.forEach((testCase, index) => {
    const failure = runCase(KVStore, testCase);
    const label = `[${testCase.type.padEnd(6)}] ${String(index + 1).padStart(2)}. ${testCase.name}`;
    if (failure === null) {
      passed += 1;
      console.log(`PASS ${label}`);
    } else {
      console.log(`FAIL ${label}\n       ${failure}`);
    }
  });

  console.log(`\n${passed}/${cases.length} passed (${moduleName}.js)`);
  process.exitCode = passed === cases.length ? 0 : 1;
}

main();
