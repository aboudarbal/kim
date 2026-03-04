// ─── Home / Dashboard ─────────────────────────────────────────────────────

function renderHome(container) {
  const tools = [
    {
      page: 'json',
      icon: '{ }',
      iconBg: 'color-mix(in srgb, var(--accent) 15%, transparent)',
      iconColor: 'var(--accent)',
      title: 'JSON Formatter',
      desc: 'Beautify, minify, and validate JSON with syntax highlighting.',
      badge: 'Dev'
    },
    {
      page: 'base64',
      icon: '64',
      iconBg: 'color-mix(in srgb, #a78bfa 15%, transparent)',
      iconColor: '#a78bfa',
      title: 'Base64 Encode / Decode',
      desc: 'Encode strings or files to Base64 and decode back instantly.',
      badge: 'Dev'
    },
    {
      page: 'password',
      icon: '🔐',
      iconBg: 'color-mix(in srgb, var(--accent2) 15%, transparent)',
      iconColor: 'var(--accent2)',
      title: 'Password Generator',
      desc: 'Generate strong, customizable passwords with strength analysis.',
      badge: 'Security'
    },
    {
      page: 'text',
      icon: 'Tt',
      iconBg: 'color-mix(in srgb, #34d399 15%, transparent)',
      iconColor: '#34d399',
      title: 'Text Formatter',
      desc: 'Trim, change case, remove spaces, count words and chars.',
      badge: 'Utility'
    },
    {
      page: 'budget',
      icon: '$',
      iconBg: 'color-mix(in srgb, var(--success) 15%, transparent)',
      iconColor: 'var(--success)',
      title: 'Budget Tracker',
      desc: 'Track income & expenses by category with monthly summaries and CSV export.',
      badge: 'Finance'
    },
  ];

  // Quick stats from localStorage
  const transactions = LS.get('budget_transactions', []);
  const now = new Date();
  const thisMonth = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const income = thisMonth.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = thisMonth.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Welcome to <span>DevTools Hub</span></h1>
      <p class="page-subtitle">Your offline-first developer toolkit — all tools run entirely in your browser.</p>
    </div>

    <!-- Quick stats -->
    <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:16px; margin-bottom:32px;">
      <div class="card" style="padding:16px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:8px;">Tools Available</div>
        <div style="font-size:32px;font-weight:800;font-family:'JetBrains Mono',monospace;color:var(--accent);">5</div>
      </div>
      <div class="card" style="padding:16px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:8px;">This Month Income</div>
        <div style="font-size:24px;font-weight:800;font-family:'JetBrains Mono',monospace;color:var(--success);">${formatCurrency(income)}</div>
      </div>
      <div class="card" style="padding:16px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:8px;">This Month Expenses</div>
        <div style="font-size:24px;font-weight:800;font-family:'JetBrains Mono',monospace;color:var(--danger);">${formatCurrency(expense)}</div>
      </div>
      <div class="card" style="padding:16px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:8px;">Net Balance</div>
        <div style="font-size:24px;font-weight:800;font-family:'JetBrains Mono',monospace;color:${income-expense >= 0 ? 'var(--success)' : 'var(--danger)'};">${formatCurrency(income - expense)}</div>
      </div>
    </div>

    <!-- Tool cards -->
    <h2 style="font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:16px;">Available Tools</h2>
    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:16px;">
      ${tools.map(t => `
        <div class="tool-card" onclick="navigateTo('${t.page}')">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="tool-card-icon" style="background:${t.iconBg};color:${t.iconColor};font-family:'JetBrains Mono',monospace;font-weight:700;font-size:13px;">
              ${t.icon}
            </div>
            <div>
              <div style="font-weight:700;font-size:15px;">${t.title}</div>
              <span class="badge badge-accent" style="margin-top:2px;">${t.badge}</span>
            </div>
          </div>
          <p style="font-size:13px;color:var(--muted);line-height:1.5;">${t.desc}</p>
          <div style="font-size:12px;color:var(--accent);font-weight:700;margin-top:4px;">Open tool →</div>
        </div>
      `).join('')}
    </div>

    <!-- Footer note -->
    <div style="margin-top:40px;padding:16px 20px;background:var(--panel);border:1px solid var(--border);border-radius:8px;font-size:12px;color:var(--muted);font-family:'JetBrains Mono',monospace;">
      <span style="color:var(--accent);">// </span>All data is stored locally in your browser. No data is ever sent to a server. Works fully offline.
    </div>
  `;
}
