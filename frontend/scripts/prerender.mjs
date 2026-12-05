import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendRoot = path.resolve(__dirname, '..');
const distDir = path.join(frontendRoot, 'dist');
const ssrDir = path.join(frontendRoot, 'dist-ssr');
const indexHtmlPath = path.join(distDir, 'index.html');

async function prerender() {
  await build({
    root: frontendRoot,
    logLevel: 'silent',
    build: {
      ssr: path.join(frontendRoot, 'src', 'entry-prerender.jsx'),
      outDir: ssrDir,
      emptyOutDir: true,
      rollupOptions: {
        output: {
          format: 'es',
        },
      },
    },
  });

  const entryPath = path.join(ssrDir, 'entry-prerender.js');
  const { renderLanding } = await import(pathToFileURL(entryPath).href);
  const appHtml = renderLanding();

  if (!appHtml.includes('<h1') || !appHtml.includes('Fytrova')) {
    throw new Error('Prerendered HTML is missing expected <h1> or Fytrova text.');
  }

  const template = fs.readFileSync(indexHtmlPath, 'utf-8');
  const marker = '<div id="root"></div>';
  if (!template.includes(marker)) {
    throw new Error('dist/index.html does not contain <div id="root"></div>.');
  }

  const finalHtml = template.replace(marker, `<div id="root">${appHtml}</div>`);
  fs.writeFileSync(indexHtmlPath, finalHtml, 'utf-8');
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log('Prerendered landing page HTML into dist/index.html');
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
