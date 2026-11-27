// Copies the site into dist/ so it can be uploaded to any static host
// (Netlify, GitHub Pages, etc.). Run with: npm run build
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const outDir = path.join(root, 'dist');
const siteFiles = ['index.html', 'video.html', 'css', 'js', 'public'];

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir);

for (const name of siteFiles) {
  const from = path.join(root, name);
  if (!fs.existsSync(from)) {
    console.error(`Missing ${name}, build stopped.`);
    process.exit(1);
  }
  fs.cpSync(from, path.join(outDir, name), { recursive: true });
}

console.log(`Built site into ${path.relative(process.cwd(), outDir) || 'dist'}/`);
