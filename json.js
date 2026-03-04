// ─── JSON Formatter ───────────────────────────────────────────────────────

function renderJSON(container) {
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title"><span>JSON</span> Formatter</h1>
      <p class="page-subtitle">Beautify, minify, and validate JSON data.</p>
    </div>

    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
      <button class="btn btn-primary" onclick="jsonFormat()">
        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h8"/></svg>
        Beautify
      </button>
      <button class="btn btn-secondary" onclick="jsonMinify()">
        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 9l2 2-2 2m4 0h3"/></svg>
        Minify
      </button>
      <button class="btn btn-secondary" onclick="jsonValidate()">
        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        Validate
      </button>
      <button class="btn btn-secondary" onclick="jsonClear()">Clear</button>
      <button class="btn btn-secondary copy-btn" id="json-copy-btn" onclick="jsonCopy()">
        <span class="copied-tip">Copied!</span>
        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
        Copy
      </button>
    </div>

    <div class="tool-grid two-col" style="height:calc(100vh - 300px); min-height:400px;">
      <div style="display:flex;flex-direction:column;gap:8px;">
        <label>Input JSON</label>
        <textarea class="textarea" id="json-input" placeholder='Paste your JSON here...\n\n{"name": "DevTools Hub", "version": 1}' style="flex:1;min-height:200px;"></textarea>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <label>Output</label>
          <span id="json-status" class="badge" style="display:none;"></span>
        </div>
        <pre id="json-output" class="textarea" style="flex:1;min-height:200px;overflow:auto;white-space:pre-wrap;word-break:break-all;"></pre>
      </div>
    </div>

    <div id="json-error" style="display:none;margin-top:12px;" class="panel">
      <span style="color:var(--danger);font-family:'JetBrains Mono',monospace;font-size:13px;" id="json-error-msg"></span>
    </div>

    <!-- JSON path explorer -->
    <div style="margin-top:16px;">
      <div class="card" style="padding:16px;">
        <div style="font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:12px;">JSON Path Query</div>
        <div style="display:flex;gap:8px;">
          <input class="input" id="json-path" placeholder="e.g. user.name or items[0].id" style="font-family:'JetBrains Mono',monospace;" />
          <button class="btn btn-secondary" onclick="jsonQuery()">Query</button>
        </div>
        <div id="json-query-result" style="margin-top:10px;display:none;">
          <div style="font-size:11px;color:var(--muted);margin-bottom:4px;">Result:</div>
          <pre style="background:var(--panel);padding:10px;border-radius:6px;font-family:'JetBrains Mono',monospace;font-size:12px;overflow-x:auto;" id="json-query-output"></pre>
        </div>
      </div>
    </div>
  `;
}

function jsonGetInput() {
  return document.getElementById('json-input').value.trim();
}

function jsonSetOutput(text, isError = false) {
  const out = document.getElementById('json-output');
  out.textContent = text;
  out.style.color = isError ? 'var(--danger)' : 'var(--text)';
}

function jsonShowStatus(valid) {
  const el = document.getElementById('json-status');
  el.style.display = 'inline-flex';
  if (valid) {
    el.className = 'badge badge-success';
    el.textContent = '✓ Valid JSON';
  } else {
    el.className = 'badge badge-danger';
    el.textContent = '✗ Invalid JSON';
  }
}

function jsonHideError() {
  document.getElementById('json-error').style.display = 'none';
}

function jsonShowError(msg) {
  const el = document.getElementById('json-error');
  el.style.display = 'block';
  document.getElementById('json-error-msg').textContent = msg;
}

function jsonFormat() {
  const input = jsonGetInput();
  if (!input) { toast('Paste some JSON first', 'error'); return; }
  try {
    const parsed = JSON.parse(input);
    jsonSetOutput(JSON.stringify(parsed, null, 2));
    jsonShowStatus(true);
    jsonHideError();
  } catch (e) {
    jsonShowStatus(false);
    jsonShowError(`Parse error: ${e.message}`);
    jsonSetOutput(e.message, true);
  }
}

function jsonMinify() {
  const input = jsonGetInput();
  if (!input) { toast('Paste some JSON first', 'error'); return; }
  try {
    const parsed = JSON.parse(input);
    jsonSetOutput(JSON.stringify(parsed));
    jsonShowStatus(true);
    jsonHideError();
  } catch (e) {
    jsonShowStatus(false);
    jsonShowError(`Parse error: ${e.message}`);
  }
}

function jsonValidate() {
  const input = jsonGetInput();
  if (!input) { toast('Paste some JSON first', 'error'); return; }
  try {
    JSON.parse(input);
    jsonShowStatus(true);
    jsonHideError();
    toast('Valid JSON ✓', 'success');
  } catch (e) {
    jsonShowStatus(false);
    jsonShowError(`Parse error: ${e.message}`);
    toast('Invalid JSON', 'error');
  }
}

function jsonClear() {
  document.getElementById('json-input').value = '';
  document.getElementById('json-output').textContent = '';
  document.getElementById('json-status').style.display = 'none';
  jsonHideError();
  document.getElementById('json-query-result').style.display = 'none';
}

function jsonCopy() {
  const output = document.getElementById('json-output').textContent;
  if (!output) { toast('Nothing to copy', 'error'); return; }
  copyToClipboard(output, document.getElementById('json-copy-btn'));
}

function jsonQuery() {
  const input = jsonGetInput();
  const path = document.getElementById('json-path').value.trim();
  if (!input || !path) { toast('Enter JSON and a path', 'error'); return; }
  try {
    const obj = JSON.parse(input);
    // Simple path evaluator: supports dot notation and bracket notation
    const parts = path.replace(/\[(\d+)\]/g, '.$1').split('.').filter(Boolean);
    let result = obj;
    for (const part of parts) {
      if (result === null || result === undefined) break;
      result = result[part];
    }
    const out = document.getElementById('json-query-result');
    out.style.display = 'block';
    document.getElementById('json-query-output').textContent = JSON.stringify(result, null, 2);
  } catch (e) {
    toast('Invalid JSON: ' + e.message, 'error');
  }
}
