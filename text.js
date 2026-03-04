// ─── Text Formatter ───────────────────────────────────────────────────────

function renderText(container) {
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Text <span>Formatter</span></h1>
      <p class="page-subtitle">Transform, clean and analyze text — trim, case-convert, remove spaces, and more.</p>
    </div>

    <div class="tool-grid two-col">
      <!-- Input -->
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <label>Input Text</label>
          <button class="btn btn-secondary btn-sm" onclick="txtClear()">Clear</button>
        </div>
        <textarea class="textarea" id="txt-input" placeholder="Paste or type your text here..." rows="14" style="min-height:300px;" oninput="txtUpdateStats()"></textarea>
        <!-- Stats -->
        <div style="display:flex;gap:16px;flex-wrap:wrap;" id="txt-stats">
          <span style="font-size:12px;color:var(--muted);">Characters: <span class="mono" id="stat-chars" style="color:var(--accent);">0</span></span>
          <span style="font-size:12px;color:var(--muted);">Words: <span class="mono" id="stat-words" style="color:var(--accent);">0</span></span>
          <span style="font-size:12px;color:var(--muted);">Lines: <span class="mono" id="stat-lines" style="color:var(--accent);">0</span></span>
          <span style="font-size:12px;color:var(--muted);">Sentences: <span class="mono" id="stat-sentences" style="color:var(--accent);">0</span></span>
          <span style="font-size:12px;color:var(--muted);">Paragraphs: <span class="mono" id="stat-paras" style="color:var(--accent);">0</span></span>
        </div>
      </div>

      <!-- Output + Actions -->
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-direction:column;gap:8px;flex:1;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <label>Output</label>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-secondary btn-sm" onclick="txtSwap()">⇄ Swap</button>
              <button class="btn btn-secondary btn-sm copy-btn" id="txt-copy-btn" onclick="txtCopy()">
                <span class="copied-tip">Copied!</span>Copy
              </button>
            </div>
          </div>
          <textarea class="textarea" id="txt-output" readonly rows="10" style="min-height:220px;" placeholder="Result appears here..."></textarea>
        </div>

        <!-- Transform buttons -->
        <div class="card" style="padding:14px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:10px;">Case</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtUpperCase)">UPPER</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtLowerCase)">lower</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtTitleCase)">Title Case</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtSentenceCase)">Sentence case</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtCamelCase)">camelCase</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtSnakeCase)">snake_case</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtKebabCase)">kebab-case</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtPascalCase)">PascalCase</button>
          </div>

          <div style="font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:10px;">Clean</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtTrim)">Trim</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtRemoveExtraSpaces)">Collapse Spaces</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtRemoveBlankLines)">Remove Blank Lines</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtStripHtml)">Strip HTML</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtRemoveNumbers)">Remove Numbers</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtRemovePunctuation)">Remove Punctuation</button>
          </div>

          <div style="font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:10px;">Transform</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtReverse)">Reverse Text</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtReverseLines)">Reverse Lines</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtSortLines)">Sort Lines A-Z</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtSortLinesDesc)">Sort Lines Z-A</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtDedupe)">Deduplicate Lines</button>
            <button class="btn btn-secondary btn-sm" onclick="txtApply(txtNumberLines)">Number Lines</button>
          </div>

          <!-- Find & Replace -->
          <div style="font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:10px;">Find & Replace</div>
          <div style="display:flex;gap:8px;margin-bottom:6px;">
            <input class="input" id="txt-find" placeholder="Find..." style="flex:1;" />
            <input class="input" id="txt-replace" placeholder="Replace..." style="flex:1;" />
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <label class="checkbox-group">
              <input type="checkbox" id="txt-regex" />
              <span>RegEx</span>
            </label>
            <label class="checkbox-group">
              <input type="checkbox" id="txt-case-sensitive" />
              <span>Case sensitive</span>
            </label>
            <button class="btn btn-primary btn-sm" onclick="txtFindReplace()" style="margin-left:auto;">Replace All</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function txtGetInput() { return document.getElementById('txt-input')?.value || ''; }
function txtSetOutput(v) { const el = document.getElementById('txt-output'); if (el) el.value = v; }

function txtApply(fn) {
  const input = txtGetInput();
  if (!input) { toast('Enter some text first', 'error'); return; }
  txtSetOutput(fn(input));
}

function txtUpdateStats() {
  const text = txtGetInput();
  document.getElementById('stat-chars').textContent = text.length;
  document.getElementById('stat-words').textContent = text.trim() ? text.trim().split(/\s+/).length : 0;
  document.getElementById('stat-lines').textContent = text ? text.split('\n').length : 0;
  document.getElementById('stat-sentences').textContent = text.trim() ? text.split(/[.!?]+/).filter(s => s.trim()).length : 0;
  document.getElementById('stat-paras').textContent = text.trim() ? text.split(/\n\s*\n/).filter(p => p.trim()).length : 0;
}

function txtClear() {
  document.getElementById('txt-input').value = '';
  document.getElementById('txt-output').value = '';
  txtUpdateStats();
}

function txtCopy() {
  const val = document.getElementById('txt-output')?.value;
  if (!val) { toast('Nothing to copy', 'error'); return; }
  copyToClipboard(val, document.getElementById('txt-copy-btn'));
}

function txtSwap() {
  const inp = document.getElementById('txt-input');
  const out = document.getElementById('txt-output');
  inp.value = out.value;
  out.value = '';
  txtUpdateStats();
}

// ── Transforms ──────────────────────────────────────────────

const txtUpperCase     = t => t.toUpperCase();
const txtLowerCase     = t => t.toLowerCase();
const txtTitleCase     = t => t.replace(/\w\S*/g, w => w[0].toUpperCase() + w.slice(1).toLowerCase());
const txtSentenceCase  = t => t.replace(/(^\w|[.!?]\s+\w)/gm, m => m.toUpperCase());
const txtCamelCase     = t => t.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase());
const txtSnakeCase     = t => t.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');
const txtKebabCase     = t => t.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
const txtPascalCase    = t => t.replace(/\w\S*/g, w => w[0].toUpperCase() + w.slice(1).toLowerCase()).replace(/\s+/g, '');
const txtTrim          = t => t.split('\n').map(l => l.trim()).join('\n').trim();
const txtRemoveExtraSpaces = t => t.replace(/[^\S\n]+/g, ' ').replace(/\n{3,}/g, '\n\n');
const txtRemoveBlankLines  = t => t.split('\n').filter(l => l.trim()).join('\n');
const txtStripHtml     = t => t.replace(/<[^>]*>/g, '');
const txtRemoveNumbers = t => t.replace(/\d+/g, '');
const txtRemovePunctuation = t => t.replace(/[^\w\s]/g, '');
const txtReverse       = t => t.split('').reverse().join('');
const txtReverseLines  = t => t.split('\n').reverse().join('\n');
const txtSortLines     = t => t.split('\n').sort((a,b) => a.localeCompare(b)).join('\n');
const txtSortLinesDesc = t => t.split('\n').sort((a,b) => b.localeCompare(a)).join('\n');
const txtDedupe        = t => [...new Set(t.split('\n'))].join('\n');
const txtNumberLines   = t => t.split('\n').map((l, i) => `${String(i+1).padStart(3,' ')}. ${l}`).join('\n');

function txtFindReplace() {
  const text = txtGetInput();
  const find = document.getElementById('txt-find')?.value;
  const replace = document.getElementById('txt-replace')?.value || '';
  const useRegex = document.getElementById('txt-regex')?.checked;
  const caseSensitive = document.getElementById('txt-case-sensitive')?.checked;

  if (!text || !find) { toast('Enter text and a search term', 'error'); return; }

  try {
    let result;
    if (useRegex) {
      const flags = 'g' + (caseSensitive ? '' : 'i');
      result = text.replace(new RegExp(find, flags), replace);
    } else {
      const flags = 'g' + (caseSensitive ? '' : 'i');
      result = text.replace(new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags), replace);
    }
    txtSetOutput(result);
    toast('Replace complete');
  } catch (e) {
    toast('RegEx error: ' + e.message, 'error');
  }
}
