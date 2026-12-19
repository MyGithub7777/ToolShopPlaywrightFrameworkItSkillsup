const fs = require('node:fs');
const path = require('node:path');

// Only these generated directories may be removed. Resolve from the script,
// never from the caller's current working directory or an environment variable.
function cleanAllure(args = [], root = path.resolve(__dirname, '..')) {
  if (args.length > 1 || (args.length === 1 && args[0] !== '--results-only')) {
    throw new Error('Usage: node scripts/clean-allure.cjs [--results-only]');
  }
  const workspace = path.resolve(root);
  if (workspace === path.parse(workspace).root) throw new Error('Refusing filesystem root');
  const names = args.length ? ['allure-results'] : ['allure-results', 'allure-report'];
  const targets = names.map(name => path.resolve(workspace, name));
  for (const target of targets) {
    if (path.dirname(target) !== workspace) throw new Error('Cleanup target outside workspace');
  }
  for (const target of targets) fs.rmSync(target, { recursive: true, force: true });
}

if (require.main === module) cleanAllure(process.argv.slice(2));
module.exports = { cleanAllure };
