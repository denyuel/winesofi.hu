import { resolve, relative } from 'path';
import { readdirSync, statSync } from 'fs';
import { defineConfig } from 'vite';

function collectHtmlInputs(dir, baseDir, acc = {}) {
  for (const entry of readdirSync(dir)) {
    const fullPath = resolve(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      collectHtmlInputs(fullPath, baseDir, acc);
    } else if (entry.endsWith('.html')) {
      const rel = relative(baseDir, fullPath).replace(/\\/g, '/');
      const key = rel.replace(/\.html$/, '').replace(/\//g, '_') || 'index';
      acc[key] = fullPath;
    }
  }
  return acc;
}

const srcRoot = resolve(__dirname, 'src');

export default defineConfig({
  root: srcRoot,
  publicDir: resolve(__dirname, 'static'),
  build: {
    outDir: resolve(__dirname, 'public'),
    emptyOutDir: true,
    rollupOptions: {
      input: collectHtmlInputs(srcRoot, srcRoot)
    }
  }
});
