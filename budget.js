// ─── Budget Tracker ───────────────────────────────────────────────────────

const BUDGET_KEY = 'budget_transactions';
const BUDGET_CATS_KEY = 'budget_categories';

const DEFAULT_CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other Income'],
  expense: ['Housing', 'Food', 'Transport', 'Healthcare', 'Entertainment', 'Shopping', 'Utilities', 'Education', 'Other Expense']
};

function budgetGetData() { return LS.get(BUDGET_KEY, []); }
function budgetSaveData(d) { LS.set(BUDGET_KEY, d); }
function budgetGetCategories() { return LS.get(BUDGET_CATS_KEY, DEFAULT_CATEGORIES); }

function renderBudget(container) {
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Budget <span>Tracker</span></h1>
      <p class="page-subtitle">Track income & expenses by category. Data saved locally in your browser.</p>
    </div>

    <!-- Summary cards -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;margin-bottom:24px;" id="budget-summary">
    </div>

    <!-- Month filter + actions -->
    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:20px;">
      <div style="display:flex;align-items:center;gap:8px;">
        <label style="margin:0;white-space:nowrap;">Filter Month</label>
        <input type="month" class="input" id="budget-month-filter" style="width:160px;" onchange="budgetRender()" />
      </div>
      <button class="btn btn-secondary btn-sm" onclick="budgetClearFilter()">All Time</button>
      <div style="margin-left:auto;display:flex;gap:8px;">
        <button class="btn btn-secondary btn-sm" onclick="budgetExportCSV()">
          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
          Export CSV
        </button>
        <button class="btn btn-danger btn-sm" onclick="budgetClearAll()">Clear All</button>
      </div>
    </div>

    <div class="tool-grid two-col">
      <!-- Add transaction form -->
      <div class="card" style="align-self:start;">
        <div style="font-size:13px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:16px;" id="budget-form-title">Add Transaction</div>

        <!-- Type toggle -->
        <div style="display:flex;gap:4px;margin-bottom:16px;background:var(--panel);padding:4px;border-radius:8px;border:1px solid var(--border);">
          <button class="btn btn-primary btn-sm" id="budget-type-income" onclick="budgetSetType('income')" style="flex:1;justify-content:center;">+ Income</button>
          <button class="btn btn-secondary btn-sm" id="budget-type-expense" onclick="budgetSetType('expense')" style="flex:1;justify-content:center;">- Expense</button>
        </div>

        <input type="hidden" id="budget-type" value="income" />
        <input type="hidden" id="budget-edit-id" value="" />

        <div style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <label>Description</label>
            <input class="input" id="budget-desc" placeholder="e.g. Monthly salary, Grocery run..." />
          </div>
          <div>
            <label>Amount (USD)</label>
            <input class="input" id="budget-amount" type="number" min="0.01" step="0.01" placeholder="0.00" />
          </div>
          <div>
            <label>Category</label>
            <select class="select input" id="budget-category"></select>
          </div>
          <div>
            <label>Date</label>
            <input class="input" id="budget-date" type="date" />
          </div>
          <div>
            <label>Note (optional)</label>
            <input class="input" id="budget-note" placeholder="Any additional notes..." />
          </div>
        </div>

        <div style="display:flex;gap:8px;margin-top:16px;">
          <button class="btn btn-primary" style="flex:1;justify-content:center;" onclick="budgetSubmit()" id="budget-submit-btn">Add Transaction</button>
          <button class="btn btn-secondary" onclick="budgetCancelEdit()" id="budget-cancel-btn" style="display:none;">Cancel</button>
        </div>
      </div>

      <!-- Transactions list + chart -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        <!-- Category breakdown -->
        <div class="card" style="padding:16px;">
          <div style="font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:12px;">Category Breakdown</div>
          <div id="budget-breakdown" style="display:flex;flex-direction:column;gap:6px;"></div>
        </div>

        <!-- Transactions -->
        <div class="card" style="padding:0;overflow:hidden;">
          <div style="padding:14px 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;">
            <div style="font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);">Transactions</div>
            <div style="display:flex;gap:8px;">
              <input class="input" id="budget-search" placeholder="Search..." style="width:160px;padding:5px 10px;font-size:12px;" oninput="budgetRender()" />
              <select class="select input" id="budget-filter-cat" style="width:140px;padding:5px 10px;font-size:12px;" onchange="budgetRender()">
                <option value="">All Categories</option>
              </select>
            </div>
          </div>
          <div id="budget-list" style="max-height:500px;overflow-y:auto;"></div>
        </div>
      </div>
    </div>
  `;

  // Set default date to today
  document.getElementById('budget-date').value = new Date().toISOString().split('T')[0];

  // Set default month filter to current month
  const now = new Date();
  document.getElementById('budget-month-filter').value = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;

  budgetPopulateCategories('income');
  budgetRender();
}

function budgetSetType(type) {
  document.getElementById('budget-type').value = type;
  document.getElementById('budget-type-income').className = type === 'income' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
  document.getElementById('budget-type-expense').className = type === 'expense' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
  document.getElementById('budget-type-income').style.flex = '1';
  document.getElementById('budget-type-expense').style.flex = '1';
  document.getElementById('budget-type-income').style.justifyContent = 'center';
  document.getElementById('budget-type-expense').style.justifyContent = 'center';
  budgetPopulateCategories(type);
}

function budgetPopulateCategories(type) {
  const cats = budgetGetCategories();
  const sel = document.getElementById('budget-category');
  if (!sel) return;
  sel.innerHTML = cats[type].map(c => `<option value="${c}">${c}</option>`).join('');
}

function budgetSubmit() {
  const desc = document.getElementById('budget-desc').value.trim();
  const amount = parseFloat(document.getElementById('budget-amount').value);
  const category = document.getElementById('budget-category').value;
  const date = document.getElementById('budget-date').value;
  const note = document.getElementById('budget-note').value.trim();
  const type = document.getElementById('budget-type').value;
  const editId = document.getElementById('budget-edit-id').value;

  if (!desc) { toast('Enter a description', 'error'); return; }
  if (!amount || amount <= 0) { toast('Enter a valid amount', 'error'); return; }
  if (!date) { toast('Select a date', 'error'); return; }

  const data = budgetGetData();

  if (editId) {
    const idx = data.findIndex(t => t.id === editId);
    if (idx !== -1) {
      data[idx] = { ...data[idx], desc, amount, category, date, note, type };
      toast('Transaction updated');
    }
  } else {
    data.unshift({ id: Date.now().toString(), desc, amount, category, date, note, type, createdAt: new Date().toISOString() });
    toast('Transaction added');
  }

  budgetSaveData(data);
  budgetResetForm();
  budgetRender();
}

function budgetResetForm() {
  document.getElementById('budget-desc').value = '';
  document.getElementById('budget-amount').value = '';
  document.getElementById('budget-note').value = '';
  document.getElementById('budget-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('budget-edit-id').value = '';
  document.getElementById('budget-form-title').textContent = 'Add Transaction';
  document.getElementById('budget-submit-btn').textContent = 'Add Transaction';
  document.getElementById('budget-cancel-btn').style.display = 'none';
}

function budgetCancelEdit() { budgetResetForm(); }

function budgetEdit(id) {
  const data = budgetGetData();
  const t = data.find(t => t.id === id);
  if (!t) return;
  budgetSetType(t.type);
  document.getElementById('budget-desc').value = t.desc;
  document.getElementById('budget-amount').value = t.amount;
  document.getElementById('budget-date').value = t.date;
  document.getElementById('budget-note').value = t.note || '';
  document.getElementById('budget-edit-id').value = t.id;
  document.getElementById('budget-form-title').textContent = 'Edit Transaction';
  document.getElementById('budget-submit-btn').textContent = 'Update';
  document.getElementById('budget-cancel-btn').style.display = 'inline-flex';
  // Set category after populating
  setTimeout(() => {
    const sel = document.getElementById('budget-category');
    if (sel) sel.value = t.category;
  }, 50);
  document.getElementById('budget-desc').scrollIntoView({ behavior: 'smooth' });
}

function budgetDelete(id) {
  if (!confirm('Delete this transaction?')) return;
  let data = budgetGetData().filter(t => t.id !== id);
  budgetSaveData(data);
  budgetRender();
  toast('Deleted');
}

function budgetClearAll() {
  if (!confirm('Delete ALL transactions? This cannot be undone.')) return;
  LS.remove(BUDGET_KEY);
  budgetRender();
  toast('All transactions cleared');
}

function budgetGetFiltered() {
  let data = budgetGetData();
  const monthVal = document.getElementById('budget-month-filter')?.value;
  const search = document.getElementById('budget-search')?.value.toLowerCase() || '';
  const catFilter = document.getElementById('budget-filter-cat')?.value || '';

  if (monthVal) {
    const [y, m] = monthVal.split('-').map(Number);
    data = data.filter(t => {
      const d = new Date(t.date);
      return d.getFullYear() === y && d.getMonth() + 1 === m;
    });
  }
  if (search) {
    data = data.filter(t => t.desc.toLowerCase().includes(search) || t.category.toLowerCase().includes(search) || (t.note||'').toLowerCase().includes(search));
  }
  if (catFilter) {
    data = data.filter(t => t.category === catFilter);
  }
  return data;
}

function budgetClearFilter() {
  document.getElementById('budget-month-filter').value = '';
  budgetRender();
}

function budgetRender() {
  const data = budgetGetFiltered();
  const all = budgetGetData();

  const income = data.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = data.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const net = income - expense;

  // Summary cards
  const summary = document.getElementById('budget-summary');
  if (summary) {
    summary.innerHTML = `
      <div class="card" style="padding:16px;border-color:color-mix(in srgb, var(--success) 30%, transparent);">
        <div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:6px;">Total Income</div>
        <div style="font-size:24px;font-weight:800;font-family:'JetBrains Mono',monospace;color:var(--success);">${formatCurrency(income)}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:4px;">${data.filter(t=>t.type==='income').length} transactions</div>
      </div>
      <div class="card" style="padding:16px;border-color:color-mix(in srgb, var(--danger) 30%, transparent);">
        <div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:6px;">Total Expenses</div>
        <div style="font-size:24px;font-weight:800;font-family:'JetBrains Mono',monospace;color:var(--danger);">${formatCurrency(expense)}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:4px;">${data.filter(t=>t.type==='expense').length} transactions</div>
      </div>
      <div class="card" style="padding:16px;border-color:color-mix(in srgb, ${net >= 0 ? 'var(--accent)' : 'var(--danger)'} 30%, transparent);">
        <div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:6px;">Net Balance</div>
        <div style="font-size:24px;font-weight:800;font-family:'JetBrains Mono',monospace;color:${net >= 0 ? 'var(--accent)' : 'var(--danger)'};">${formatCurrency(net)}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:4px;">Savings rate: ${income > 0 ? ((net/income)*100).toFixed(1) : '0'}%</div>
      </div>
      <div class="card" style="padding:16px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:6px;">All-Time Transactions</div>
        <div style="font-size:24px;font-weight:800;font-family:'JetBrains Mono',monospace;color:var(--text);">${all.length}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:4px;">stored locally</div>
      </div>
    `;
  }

  // Category breakdown (expenses only)
  const breakdown = document.getElementById('budget-breakdown');
  if (breakdown) {
    const expenseData = data.filter(t => t.type === 'expense');
    const catTotals = {};
    expenseData.forEach(t => { catTotals[t.category] = (catTotals[t.category] || 0) + t.amount; });
    const sorted = Object.entries(catTotals).sort((a,b) => b[1] - a[1]);

    if (sorted.length === 0) {
      breakdown.innerHTML = '<div style="color:var(--muted);font-size:12px;">No expense data for this period.</div>';
    } else {
      breakdown.innerHTML = sorted.map(([cat, amount]) => {
        const pct = expense > 0 ? (amount / expense * 100).toFixed(1) : 0;
        return `
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px;">
              <span style="font-weight:600;">${cat}</span>
              <span style="font-family:'JetBrains Mono',monospace;">${formatCurrency(amount)} <span style="color:var(--muted);">(${pct}%)</span></span>
            </div>
            <div style="height:5px;background:var(--border);border-radius:3px;overflow:hidden;">
              <div style="height:100%;width:${pct}%;background:var(--danger);border-radius:3px;transition:width 0.4s;"></div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // Category filter dropdown
  const catFilter = document.getElementById('budget-filter-cat');
  if (catFilter) {
    const allCats = [...new Set(all.map(t => t.category))].sort();
    const currentCat = catFilter.value;
    catFilter.innerHTML = '<option value="">All Categories</option>' + allCats.map(c => `<option value="${c}" ${c === currentCat ? 'selected' : ''}>${c}</option>`).join('');
  }

  // Transaction list
  const list = document.getElementById('budget-list');
  if (!list) return;

  if (data.length === 0) {
    list.innerHTML = '<div style="padding:32px;text-align:center;color:var(--muted);font-size:13px;">No transactions found. Add one using the form!</div>';
    return;
  }

  list.innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Description</th>
          <th>Category</th>
          <th style="text-align:right;">Amount</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${data.map(t => `
          <tr>
            <td style="font-family:'JetBrains Mono',monospace;font-size:12px;white-space:nowrap;">${formatDate(t.date)}</td>
            <td>
              <div style="font-weight:600;font-size:13px;">${t.desc}</div>
              ${t.note ? `<div style="font-size:11px;color:var(--muted);">${t.note}</div>` : ''}
            </td>
            <td>
              <span class="badge ${t.type === 'income' ? 'badge-success' : 'badge-danger'}">${t.category}</span>
            </td>
            <td style="text-align:right;font-family:'JetBrains Mono',monospace;font-weight:700;${t.type === 'income' ? 'color:var(--success)' : 'color:var(--danger)'};">
              ${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}
            </td>
            <td style="text-align:right;white-space:nowrap;">
              <button class="btn btn-secondary btn-sm" onclick="budgetEdit('${t.id}')">Edit</button>
              <button class="btn btn-danger btn-sm" onclick="budgetDelete('${t.id}')" style="margin-left:4px;">Del</button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function budgetExportCSV() {
  const data = budgetGetFiltered();
  if (!data.length) { toast('No data to export', 'error'); return; }

  const headers = ['Date', 'Type', 'Description', 'Category', 'Amount', 'Note'];
  const rows = data.map(t => [
    t.date, t.type, `"${t.desc.replace(/"/g, '""')}"`, t.category, t.amount, `"${(t.note||'').replace(/"/g, '""')}"`
  ]);

  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const month = document.getElementById('budget-month-filter')?.value || 'all';
  downloadFile(csv, `budget-${month}.csv`, 'text/csv');
}
