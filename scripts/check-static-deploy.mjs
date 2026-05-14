import { existsSync, readFileSync } from 'node:fs';

const requiredFiles = [
  'docs/index.html',
  'docs/ai-strategy-page.html'
];

const html = readFileSync('docs/ai-strategy-page.html', 'utf8');
const checks = [
  {
    pattern: /(?:file:\/\/|[A-Za-z]:\\|C:\\)/,
    message: 'Found a local filesystem path reference.'
  },
  {
    pattern: /\b(?:src|href)=["']https?:\/\//i,
    message: 'Found an external asset reference that may fail after deployment.'
  },
  {
    pattern: /\bfetch\s*\(|\bXMLHttpRequest\b|\/api\//,
    message: 'Found an API dependency in the static demo.'
  }
];

const missingFiles = requiredFiles.filter(file => !existsSync(file));

if (missingFiles.length) {
  console.error(`Missing deployment files: ${missingFiles.join(', ')}`);
  process.exit(1);
}

const failures = checks
  .filter(check => check.pattern.test(html))
  .map(check => check.message);

if (failures.length) {
  failures.forEach(message => console.error(message));
  process.exit(1);
}

console.log('LandMind static deploy check passed.');
