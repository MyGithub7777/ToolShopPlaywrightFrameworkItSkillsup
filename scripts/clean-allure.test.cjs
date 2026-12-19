const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { cleanAllure } = require('./clean-allure.cjs');

test('cleanup preserves reports for result-only mode and unrelated files for both modes', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'allure-clean-check-'));
  try {
    for (const name of ['allure-results', 'allure-report', 'unrelated']) {
      fs.mkdirSync(path.join(root, name));
      fs.writeFileSync(path.join(root, name, 'marker'), name);
    }
    assert.throws(() => cleanAllure(['../unrelated'], root), /Usage/);
    assert.ok(fs.existsSync(path.join(root, 'allure-results', 'marker')));
    cleanAllure(['--results-only'], root);
    assert.ok(!fs.existsSync(path.join(root, 'allure-results')));
    assert.ok(fs.existsSync(path.join(root, 'allure-report', 'marker')));
    cleanAllure([], root);
    cleanAllure([], root); // idempotent when outputs do not exist
    assert.ok(!fs.existsSync(path.join(root, 'allure-report')));
    assert.ok(fs.existsSync(path.join(root, 'unrelated', 'marker')));
    assert.throws(() => cleanAllure([], path.parse(root).root), /filesystem root/);
  } finally {
    // root is the exact directory returned by mkdtemp above.
    fs.rmSync(root, { recursive: true, force: true });
  }
});
