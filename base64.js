// ─── Base64 Encode / Decode ───────────────────────────────────────────────

function renderBase64(container) {
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title"><span>Base64</span> Encode / Decode</h1>
      <p class="page-subtitle">Encode text or files to Base64. Decode Base64 back to text or download as file.</p>
    </div>

    <!-- Mode tabs -->
    <div style="display:flex;gap:4px;margin-bottom:20px;background:var(--panel);padding:4px;border-radius:8px;border:1px solid var(--border);width:fit-content;">
      <button class="btn btn-primary btn-sm" id="b64-tab-text" onclick="b64SwitchMode('text')">Text</button>
      <button class="btn btn-secondary btn-sm" id="b64-tab-file" onclick="b64SwitchMode('file')">File</button>
    </div>

    <!-- Text mode -->
    <div id="b64-text-mode">
      <div class="tool-grid two-col" style="margin-bottom:16px;">
        <div style="display:flex;flex-direction:column;gap:8px;">
          <label>Input</label>
          <textarea class="textarea" id="b64-input" placeholder="Enter text to encode or Base64 to decode..." rows="10" style="min-height:220px;"></textarea>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <label>Output</label>
          <textarea class="textarea" id="b64-output" placeholder="Result will appear here..." rows="10" style="min-height:220px;" readonly></textarea>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="b64Encode()">
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          Encode
        </button>
        <button class="btn btn-secondary" onclick="b64Decode()">
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 11V7a4 4 0 018 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"/></svg>
          Decode
        </button>
        <button class="btn btn-secondary copy-btn" id="b64-copy-btn" onclick="b64Copy()">
          <span class="copied-tip">Copied!</span>
          Copy Output
        </button>
        <button class="btn btn-secondary" onclick="b64Swap()">⇄ Swap</button>
        <button class="btn btn-secondary" onclick="b64Clear()">Clear</button>
      </div>

      <!-- URL safe toggle -->
      <div style="margin-top:16px;display:flex;gap:16px;align-items:center;">
        <label class="checkbox-group">
          <input type="checkbox" id="b64-urlsafe" />
          <span>URL-safe encoding (replace +/= with -/_)</span>
        </label>
      </div>
    </div>

    <!-- File mode -->
    <div id="b64-file-mode" style="display:none;">
      <div class="card" style="text-align:center;padding:40px;">
        <div style="font-size:40px;margin-bottom:12px;">📂</div>
        <div style="font-weight:700;margin-bottom:8px;">Drop a file or click to select</div>
        <div style="color:var(--muted);font-size:13px;margin-bottom:20px;">Converts any file to Base64 string</div>
        <input type="file" id="b64-file-input" style="display:none;" onchange="b64HandleFile(this)" />
        <button class="btn btn-primary" onclick="document.getElementById('b64-file-input').click()">Select File</button>
      </div>
      <div id="b64-file-result" style="display:none;margin-top:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <label>Base64 Output</label>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-secondary btn-sm" onclick="b64CopyFile()">Copy</button>
            <button class="btn btn-secondary btn-sm" onclick="b64DownloadFile()">Download .txt</button>
          </div>
        </div>
        <textarea class="textarea" id="b64-file-output" rows="8" readonly style="min-height:160px;word-break:break-all;"></textarea>
        <div style="margin-top:8px;font-size:12px;color:var(--muted);" id="b64-file-info"></div>
      </div>
    </div>
  `;
}

function b64SwitchMode(mode) {
  document.getElementById('b64-text-mode').style.display = mode === 'text' ? 'block' : 'none';
  document.getElementById('b64-file-mode').style.display = mode === 'file' ? 'block' : 'none';
  document.getElementById('b64-tab-text').className = mode === 'text' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
  document.getElementById('b64-tab-file').className = mode === 'file' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
}

function b64Encode() {
  const input = document.getElementById('b64-input').value;
  if (!input) { toast('Enter some text first', 'error'); return; }
  try {
    let encoded = btoa(unescape(encodeURIComponent(input)));
    if (document.getElementById('b64-urlsafe').checked) {
      encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
    }
    document.getElementById('b64-output').value = encoded;
  } catch (e) {
    toast('Encode error: ' + e.message, 'error');
  }
}

function b64Decode() {
  let input = document.getElementById('b64-input').value.trim();
  if (!input) { toast('Enter Base64 to decode', 'error'); return; }
  try {
    // Handle URL-safe
    input = input.replace(/-/g, '+').replace(/_/g, '/');
    // Pad if needed
    while (input.length % 4) input += '=';
    const decoded = decodeURIComponent(escape(atob(input)));
    document.getElementById('b64-output').value = decoded;
  } catch (e) {
    toast('Decode error — make sure input is valid Base64', 'error');
  }
}

function b64Copy() {
  const val = document.getElementById('b64-output').value;
  if (!val) { toast('Nothing to copy', 'error'); return; }
  copyToClipboard(val, document.getElementById('b64-copy-btn'));
}

function b64Swap() {
  const inp = document.getElementById('b64-input');
  const out = document.getElementById('b64-output');
  const tmp = inp.value;
  inp.value = out.value;
  out.value = tmp;
}

function b64Clear() {
  document.getElementById('b64-input').value = '';
  document.getElementById('b64-output').value = '';
}

function b64HandleFile(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const base64 = e.target.result.split(',')[1];
    document.getElementById('b64-file-output').value = base64;
    document.getElementById('b64-file-result').style.display = 'block';
    document.getElementById('b64-file-info').textContent =
      `File: ${file.name} | Size: ${(file.size / 1024).toFixed(2)} KB | Type: ${file.type || 'unknown'}`;
    toast('File encoded!');
  };
  reader.readAsDataURL(file);
}

function b64CopyFile() {
  const val = document.getElementById('b64-file-output').value;
  if (val) copyToClipboard(val);
}

function b64DownloadFile() {
  const val = document.getElementById('b64-file-output').value;
  if (!val) return;
  downloadFile(val, 'encoded.txt');
}
