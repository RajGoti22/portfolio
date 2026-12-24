import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-server');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(serverDir, 'entry-server.js');

async function prerender() {
  const template = fs.readFileSync(templatePath, 'utf-8');
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const appHtml = render();

  const html = template.replace(
    '<!--app-html-->',
    appHtml
  );

  if (!html.includes(appHtml) || html === template) {
    throw new Error('Failed to inject pre-rendered HTML into dist/index.html');
  }

  fs.writeFileSync(templatePath, html, 'utf-8');
  fs.rmSync(serverDir, { recursive: true, force: true });

  console.log(`Pre-rendered HTML injected into dist/index.html (${appHtml.length} chars).`);
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
