import express from 'express';
import http from 'http';
import { WebSocketServer } from 'ws';
import cors from 'cors';
import chokidar from 'chokidar';
import { marked } from 'marked';
import { glob } from 'glob';
import fs from 'fs/promises';
import path from 'path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const PORT = 3001;

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const server = http.createServer(app);

// ── WebSocket ──────────────────────────────────────────────────────────────────

const wss = new WebSocketServer({ server });

function broadcast(msg) {
  const payload = JSON.stringify(msg);
  for (const client of wss.clients) {
    if (client.readyState === 1) client.send(payload);
  }
}

// ── Helpers ────────────────────────────────────────────────────────────────────

async function readFile(filePath) {
  try {
    return await fs.readFile(filePath, 'utf-8');
  } catch {
    return null;
  }
}

async function dirExists(dirPath) {
  try {
    const stat = await fs.stat(dirPath);
    return stat.isDirectory();
  } catch {
    return false;
  }
}

function darkHtmlShell(title, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${title}</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0; padding: 2rem;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0f1117; color: #e2e8f0;
      line-height: 1.7;
    }
    h1,h2,h3,h4,h5,h6 { color: #f1f5f9; margin-top: 1.5em; }
    a { color: #60a5fa; }
    code { background: #1e293b; padding: 0.15em 0.4em; border-radius: 4px; font-size: 0.9em; }
    pre { background: #1e293b; padding: 1rem; border-radius: 8px; overflow-x: auto; }
    pre code { background: none; padding: 0; }
    table { border-collapse: collapse; width: 100%; margin: 1em 0; }
    th, td { border: 1px solid #334155; padding: 0.5rem 0.75rem; text-align: left; }
    th { background: #1e293b; }
    blockquote { border-left: 3px solid #475569; margin-left: 0; padding-left: 1rem; color: #94a3b8; }
    img { max-width: 100%; }
  </style>
</head>
<body>${bodyHtml}</body>
</html>`;
}

// ── GET /api/requirements ──────────────────────────────────────────────────────

app.get('/api/requirements', async (req, res) => {
  try {
    const reqDir = path.join(PROJECT_ROOT, 'requirements');
    if (!(await dirExists(reqDir))) return res.json([]);

    const entries = await fs.readdir(reqDir, { withFileTypes: true });
    const results = [];

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const id = entry.name;
      const dirPath = path.join(reqDir, id);
      const stat = await fs.stat(dirPath);

      let title = id;
      const briefContent = await readFile(path.join(dirPath, 'brief.md'));
      if (briefContent) {
        const m = briefContent.match(/^#\s+(.+)/m);
        if (m) title = m[1].trim();
      }

      let status = 'draft';
      const statusContent = await readFile(path.join(dirPath, 'status.md'));
      if (statusContent) {
        const m = statusContent.match(/^#\s+(.+)/m) || statusContent.match(/status:\s*(.+)/i);
        if (m) status = m[1].trim();
      }

      results.push({ id, title, status, lastModified: stat.mtime.toISOString() });
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/requirements/:id ──────────────────────────────────────────────────

app.get('/api/requirements/:id', async (req, res) => {
  try {
    const dirPath = path.join(PROJECT_ROOT, 'requirements', req.params.id);
    if (!(await dirExists(dirPath))) return res.status(404).json({ error: 'Not found' });

    const fileMap = { brief: '.md', prd: '.md', flow: '.svg', prototype: '.jsx', status: '.md', review: '.md' };
    const result = { id: req.params.id };

    for (const [name, ext] of Object.entries(fileMap)) {
      result[name] = await readFile(path.join(dirPath, name + ext)) || null;
    }

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── PUT /api/requirements/:id/status ───────────────────────────────────────────

app.put('/api/requirements/:id/status', async (req, res) => {
  try {
    const dirPath = path.join(PROJECT_ROOT, 'requirements', req.params.id);
    if (!(await dirExists(dirPath))) return res.status(404).json({ error: 'Not found' });

    const { status } = req.body;
    if (!status) return res.status(400).json({ error: 'status is required' });

    const filePath = path.join(dirPath, 'status.md');
    await fs.writeFile(filePath, `# ${status}\n`, 'utf-8');
    res.json({ ok: true, status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/feature-map ───────────────────────────────────────────────────────

app.get('/api/feature-map', async (req, res) => {
  try {
    const fmDir = path.join(PROJECT_ROOT, 'feature-map');
    const overview = await readFile(path.join(fmDir, 'OVERVIEW.md')) || '';

    const features = [];
    if (await dirExists(fmDir)) {
      const files = await glob('*.md', { cwd: fmDir });
      for (const file of files) {
        if (file === 'OVERVIEW.md') continue;
        const content = await readFile(path.join(fmDir, file));
        features.push({ file, content });
      }
    }

    res.json({ overview, features });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/search?q= ────────────────────────────────────────────────────────

app.get('/api/search', async (req, res) => {
  try {
    const query = (req.query.q || '').toLowerCase();
    if (!query) return res.json([]);

    const files = await glob('**/*.md', { cwd: PROJECT_ROOT, ignore: ['node_modules/**', 'server/**'] });
    const results = [];

    for (const file of files) {
      const content = await readFile(path.join(PROJECT_ROOT, file));
      if (!content) continue;

      const idx = content.toLowerCase().indexOf(query);
      if (idx === -1) continue;

      const lines = content.split('\n');
      let charCount = 0;
      let matchLine = 0;
      for (let i = 0; i < lines.length; i++) {
        charCount += lines[i].length + 1;
        if (charCount > idx) { matchLine = i; break; }
      }

      const start = Math.max(0, matchLine - 1);
      const end = Math.min(lines.length, matchLine + 2);
      const snippet = lines.slice(start, end).join('\n');

      results.push({ file, snippet });
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/artifacts ─────────────────────────────────────────────────────────

app.get('/api/artifacts', async (req, res) => {
  try {
    const reqDir = path.join(PROJECT_ROOT, 'requirements');
    if (!(await dirExists(reqDir))) return res.json([]);

    const files = await glob('**/*.{svg,jsx}', { cwd: reqDir });
    const results = files.map(f => {
      const parts = f.split('/');
      const reqId = parts[0];
      const file = parts.slice(1).join('/');
      const type = path.extname(f).slice(1);
      return { reqId, file, type, path: f };
    });

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/artifacts/:reqId/:file ────────────────────────────────────────────

app.get('/api/artifacts/:reqId/:file', async (req, res) => {
  try {
    const filePath = path.join(PROJECT_ROOT, 'requirements', req.params.reqId, req.params.file);
    const content = await readFile(filePath);
    if (content === null) return res.status(404).json({ error: 'Not found' });

    const ext = path.extname(req.params.file).toLowerCase();
    const types = { '.svg': 'image/svg+xml', '.jsx': 'text/jsx', '.md': 'text/markdown' };
    res.type(types[ext] || 'text/plain').send(content);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /sandbox/:reqId ────────────────────────────────────────────────────────

app.get('/sandbox/:reqId', async (req, res) => {
  try {
    const reqId = req.params.reqId;

    // Try to parse design tokens for CSS custom properties
    let cssVars = `
      --color-primary: #6366f1;
      --color-primary-hover: #4f46e5;
      --color-secondary: #0ea5e9;
      --color-background: #0f1117;
      --color-surface: #1e293b;
      --color-surface-hover: #334155;
      --color-text: #e2e8f0;
      --color-text-muted: #94a3b8;
      --color-border: #334155;
      --color-success: #22c55e;
      --color-warning: #f59e0b;
      --color-error: #ef4444;
      --radius-sm: 4px;
      --radius-md: 8px;
      --radius-lg: 12px;
      --spacing-xs: 4px;
      --spacing-sm: 8px;
      --spacing-md: 16px;
      --spacing-lg: 24px;
      --spacing-xl: 32px;
    `;

    const tokensContent = await readFile(path.join(PROJECT_ROOT, 'context', 'design-tokens.md'));
    if (tokensContent) {
      // Extract token-value pairs from markdown tables
      const rows = tokensContent.matchAll(/\|\s*([a-z-]+)\s*\|\s*(#[0-9a-fA-F]{3,8}|\d+px|[^|]+?)\s*\|/g);
      for (const row of rows) {
        const token = row[1].trim();
        const value = row[2].trim();
        if (token && value && value !== 'Value') {
          cssVars += `\n      --${token}: ${value};`;
        }
      }
    }

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Sandbox – ${reqId}</title>
  <script src="https://cdn.jsdelivr.net/npm/react@19/umd/react.development.js"><\/script>
  <script src="https://cdn.jsdelivr.net/npm/react-dom@19/umd/react-dom.development.js"><\/script>
  <script src="https://cdn.jsdelivr.net/npm/@babel/standalone/babel.min.js"><\/script>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <style>
    :root { ${cssVars} }
    body { margin: 0; background: var(--color-background); color: var(--color-text); }
    #root { min-height: 100vh; }
    #sandbox-error {
      display: none; position: fixed; bottom: 1rem; left: 1rem; right: 1rem;
      background: #7f1d1d; color: #fca5a5; padding: 1rem; border-radius: 8px;
      font-family: monospace; font-size: 0.85rem; white-space: pre-wrap;
    }
  </style>
</head>
<body>
  <div id="root"></div>
  <div id="sandbox-error"></div>
  <script>
    (async function() {
      const errEl = document.getElementById('sandbox-error');
      try {
        const res = await fetch('/api/artifacts/${reqId}/prototype.jsx');
        if (!res.ok) throw new Error('Failed to load prototype.jsx: ' + res.status);
        const code = await res.text();

        const transformed = Babel.transform(code, {
          presets: ['react'],
          filename: 'prototype.jsx'
        }).code;

        const module = { exports: {} };
        const fn = new Function('React', 'module', 'exports', 'require', transformed);
        fn(React, module, module.exports, () => {});

        const App = module.exports.default || module.exports.App || module.exports;
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(React.createElement(App));
      } catch (e) {
        errEl.textContent = e.message;
        errEl.style.display = 'block';
        console.error(e);
      }
    })();
  <\/script>
</body>
</html>`;

    res.type('html').send(html);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /markdown/* ────────────────────────────────────────────────────────────

app.get('/markdown/*filepath', async (req, res) => {
  try {
    const rawPath = req.params.filepath;
    const relPath = Array.isArray(rawPath) ? rawPath.join('/') : rawPath;
    if (!relPath || relPath.includes('..')) return res.status(400).json({ error: 'Invalid path' });

    const filePath = path.join(PROJECT_ROOT, relPath);
    const content = await readFile(filePath);
    if (content === null) return res.status(404).json({ error: 'Not found' });

    const html = await marked(content);
    res.type('html').send(darkHtmlShell(path.basename(relPath), html));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Chokidar file watcher ──────────────────────────────────────────────────────

const watchPaths = ['requirements', 'feature-map', 'context', 'memory'].map(d => path.join(PROJECT_ROOT, d));

const watcher = chokidar.watch(watchPaths, {
  ignoreInitial: true,
  persistent: true,
});

const knownReqDirs = new Set();

async function initKnownDirs() {
  const reqDir = path.join(PROJECT_ROOT, 'requirements');
  if (await dirExists(reqDir)) {
    const entries = await fs.readdir(reqDir, { withFileTypes: true });
    for (const e of entries) {
      if (e.isDirectory()) knownReqDirs.add(e.name);
    }
  }
}

initKnownDirs();

watcher.on('all', (event, filePath) => {
  const rel = path.relative(PROJECT_ROOT, filePath);
  const parts = rel.split(path.sep);

  if (parts[0] === 'feature-map') {
    broadcast({ type: 'feature-map:change', data: { file: rel } });
    return;
  }

  if (parts[0] === 'requirements' && parts.length >= 2) {
    const reqId = parts[1];
    const fileName = parts.slice(2).join('/');

    // New requirement directory
    if (event === 'addDir' && parts.length === 2 && !knownReqDirs.has(reqId)) {
      knownReqDirs.add(reqId);
      broadcast({ type: 'requirement:add', data: { id: reqId } });
      return;
    }

    // Artifact changes
    if (/\.(svg|jsx)$/i.test(fileName)) {
      const evtType = event === 'add' ? 'artifact:add' : 'artifact:change';
      broadcast({ type: evtType, data: { reqId, file: fileName } });
      return;
    }

    // Status change
    if (fileName === 'status.md') {
      broadcast({ type: 'requirement:status', data: { id: reqId } });
      return;
    }

    // Other requirement file change
    broadcast({ type: 'requirement:change', data: { id: reqId, file: fileName } });
  }
});

// ── Start server ───────────────────────────────────────────────────────────────

server.listen(PORT, () => {
  console.log(`PM Agent Server running on http://localhost:${PORT}`);
  console.log(`Project root: ${PROJECT_ROOT}`);
});
