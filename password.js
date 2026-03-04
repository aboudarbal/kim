// ─── Password Generator ───────────────────────────────────────────────────

function renderPassword(container) {
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title"><span>Password</span> Generator</h1>
      <p class="page-subtitle">Generate cryptographically secure passwords using the Web Crypto API.</p>
    </div>

    <div class="tool-grid two-col">
      <!-- Controls -->
      <div class="card">
        <div style="font-size:13px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:16px;">Configuration</div>

        <div style="margin-bottom:16px;">
          <label>Length: <span id="pw-len-display" style="color:var(--accent);font-family:'JetBrains Mono',monospace;">16</span></label>
          <input type="range" id="pw-length" min="4" max="128" value="16" oninput="pwUpdateLength()" />
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--muted);font-family:'JetBrains Mono',monospace;margin-top:2px;">
            <span>4</span><span>128</span>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
          <label class="checkbox-group">
            <input type="checkbox" id="pw-upper" checked onchange="pwGenerate()" />
            <span>Uppercase (A–Z)</span>
          </label>
          <label class="checkbox-group">
            <input type="checkbox" id="pw-lower" checked onchange="pwGenerate()" />
            <span>Lowercase (a–z)</span>
          </label>
          <label class="checkbox-group">
            <input type="checkbox" id="pw-numbers" checked onchange="pwGenerate()" />
            <span>Numbers (0–9)</span>
          </label>
          <label class="checkbox-group">
            <input type="checkbox" id="pw-symbols" onchange="pwGenerate()" />
            <span>Symbols (!@#$%^&*)</span>
          </label>
          <label class="checkbox-group">
            <input type="checkbox" id="pw-noambig" onchange="pwGenerate()" />
            <span>Exclude ambiguous (0, O, l, 1)</span>
          </label>
        </div>

        <div style="margin-bottom:16px;">
          <label>Custom Exclude Characters</label>
          <input class="input" id="pw-exclude" placeholder="Characters to exclude..." oninput="pwGenerate()" />
        </div>

        <div style="margin-bottom:16px;">
          <label>Quantity</label>
          <input class="input" id="pw-count" type="number" min="1" max="50" value="1" oninput="pwGenMultiple()" />
        </div>

        <button class="btn btn-primary" style="width:100%;justify-content:center;" onclick="pwGenerate()">
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          Regenerate
        </button>
      </div>

      <!-- Output -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        <!-- Main password -->
        <div class="card" style="padding:20px;">
          <label style="margin-bottom:10px;">Generated Password</label>
          <div style="display:flex;gap:8px;margin-bottom:12px;">
            <input class="input" id="pw-result" readonly style="font-size:16px;font-weight:700;letter-spacing:.05em;" />
            <button class="btn btn-primary copy-btn" id="pw-copy-btn" onclick="pwCopy()" style="flex-shrink:0;">
              <span class="copied-tip">Copied!</span>
              Copy
            </button>
          </div>

          <!-- Strength -->
          <div style="margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:12px;color:var(--muted);font-weight:700;">Strength</span>
              <span id="pw-strength-label" class="badge"></span>
            </div>
            <div class="strength-bar">
              <div class="strength-fill" id="pw-strength-fill"></div>
            </div>
          </div>

          <!-- Entropy -->
          <div style="font-size:12px;color:var(--muted);font-family:'JetBrains Mono',monospace;" id="pw-entropy"></div>
        </div>

        <!-- Multiple passwords -->
        <div class="card" style="padding:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <label style="margin:0;">Batch (<span id="pw-batch-count">1</span>)</label>
            <button class="btn btn-secondary btn-sm" onclick="pwCopyAll()">Copy All</button>
          </div>
          <div id="pw-batch" style="display:flex;flex-direction:column;gap:6px;max-height:240px;overflow-y:auto;"></div>
        </div>

        <!-- Password history -->
        <div class="card" style="padding:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <label style="margin:0;">History (last 10)</label>
            <button class="btn btn-secondary btn-sm" onclick="pwClearHistory()">Clear</button>
          </div>
          <div id="pw-history" style="display:flex;flex-direction:column;gap:4px;max-height:200px;overflow-y:auto;"></div>
        </div>
      </div>
    </div>
  `;

  pwGenerate();
}

function pwUpdateLength() {
  const len = document.getElementById('pw-length').value;
  document.getElementById('pw-len-display').textContent = len;
  pwGenerate();
}

function pwGetCharset() {
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  const ambig = new Set(['0', 'O', 'l', '1', 'I']);

  let charset = '';
  if (document.getElementById('pw-upper')?.checked) charset += upper;
  if (document.getElementById('pw-lower')?.checked) charset += lower;
  if (document.getElementById('pw-numbers')?.checked) charset += numbers;
  if (document.getElementById('pw-symbols')?.checked) charset += symbols;

  const noAmbig = document.getElementById('pw-noambig')?.checked;
  const exclude = new Set((document.getElementById('pw-exclude')?.value || '').split(''));

  if (noAmbig) charset = charset.split('').filter(c => !ambig.has(c)).join('');
  charset = charset.split('').filter(c => !exclude.has(c)).join('');

  return [...new Set(charset.split(''))].join('');
}

function pwSecureRandom(charset, length) {
  const array = new Uint32Array(length);
  crypto.getRandomValues(array);
  return Array.from(array).map(v => charset[v % charset.length]).join('');
}

function pwGenerate() {
  const length = parseInt(document.getElementById('pw-length')?.value || 16);
  document.getElementById('pw-len-display').textContent = length;

  const charset = pwGetCharset();
  if (!charset) { toast('Select at least one character type', 'error'); return; }

  const password = pwSecureRandom(charset, length);
  const resultEl = document.getElementById('pw-result');
  if (resultEl) resultEl.value = password;

  pwUpdateStrength(password, charset.length);
  pwAddToHistory(password);
  pwGenMultiple();
}

function pwUpdateStrength(pw, charsetSize) {
  const entropy = pw.length * Math.log2(charsetSize || 1);
  let label, color, width;

  if (entropy < 28) { label = 'Very Weak'; color = '#ef4444'; width = '15%'; }
  else if (entropy < 36) { label = 'Weak'; color = '#f97316'; width = '30%'; }
  else if (entropy < 60) { label = 'Fair'; color = '#eab308'; width = '55%'; }
  else if (entropy < 80) { label = 'Strong'; color = '#22c55e'; width = '75%'; }
  else { label = 'Very Strong'; color = '#00e5cc'; width = '100%'; }

  const fillEl = document.getElementById('pw-strength-fill');
  const labelEl = document.getElementById('pw-strength-label');
  const entropyEl = document.getElementById('pw-entropy');

  if (fillEl) { fillEl.style.width = width; fillEl.style.background = color; }
  if (labelEl) { labelEl.textContent = label; labelEl.style.background = color + '22'; labelEl.style.color = color; labelEl.className = 'badge'; }
  if (entropyEl) entropyEl.textContent = `Entropy: ~${entropy.toFixed(1)} bits | Charset: ${charsetSize} chars`;
}

function pwGenMultiple() {
  const count = Math.min(50, Math.max(1, parseInt(document.getElementById('pw-count')?.value || 1)));
  document.getElementById('pw-batch-count').textContent = count;
  const charset = pwGetCharset();
  const length = parseInt(document.getElementById('pw-length')?.value || 16);
  if (!charset) return;

  const batch = document.getElementById('pw-batch');
  const passwords = Array.from({ length: count }, () => pwSecureRandom(charset, length));
  batch.innerHTML = passwords.map((pw, i) => `
    <div style="display:flex;align-items:center;gap:8px;background:var(--panel);border:1px solid var(--border);border-radius:6px;padding:6px 10px;">
      <span style="font-size:11px;color:var(--muted);font-family:'JetBrains Mono',monospace;min-width:20px;">${i+1}.</span>
      <span style="font-family:'JetBrains Mono',monospace;font-size:13px;flex:1;word-break:break-all;">${pw}</span>
      <button class="btn btn-secondary btn-sm" onclick="copyToClipboard('${pw}')">Copy</button>
    </div>
  `).join('');
}

function pwCopy() {
  const val = document.getElementById('pw-result')?.value;
  if (!val) return;
  copyToClipboard(val, document.getElementById('pw-copy-btn'));
}

function pwCopyAll() {
  const charset = pwGetCharset();
  const length = parseInt(document.getElementById('pw-length')?.value || 16);
  const count = Math.min(50, Math.max(1, parseInt(document.getElementById('pw-count')?.value || 1)));
  if (!charset) return;
  const all = Array.from({ length: count }, () => pwSecureRandom(charset, length)).join('\n');
  copyToClipboard(all);
}

const PW_HISTORY_KEY = 'pw_history';

function pwAddToHistory(pw) {
  let history = LS.get(PW_HISTORY_KEY, []);
  history = [pw, ...history.filter(p => p !== pw)].slice(0, 10);
  LS.set(PW_HISTORY_KEY, history);
  pwRenderHistory();
}

function pwRenderHistory() {
  const history = LS.get(PW_HISTORY_KEY, []);
  const el = document.getElementById('pw-history');
  if (!el) return;
  if (!history.length) { el.innerHTML = '<div style="color:var(--muted);font-size:12px;">No history yet.</div>'; return; }
  el.innerHTML = history.map(pw => `
    <div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid var(--border);">
      <span style="font-family:'JetBrains Mono',monospace;font-size:12px;flex:1;word-break:break-all;color:var(--muted);">${pw}</span>
      <button class="btn btn-secondary btn-sm" onclick="copyToClipboard('${pw}')">Copy</button>
    </div>
  `).join('');
}

function pwClearHistory() {
  LS.remove(PW_HISTORY_KEY);
  pwRenderHistory();
  toast('History cleared');
}
