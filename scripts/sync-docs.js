const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, 'build');
const docsDir = path.join(root, 'docs');

fs.rmSync(docsDir, { recursive: true, force: true });
fs.cpSync(buildDir, docsDir, { recursive: true });
