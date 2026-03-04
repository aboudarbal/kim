// ─── Router ───────────────────────────────────────────────────────────────

const PAGES = {
  home:     { label: 'dashboard',          render: renderHome },
  json:     { label: 'tools / json',       render: renderJSON },
  base64:   { label: 'tools / base64',     render: renderBase64 },
  password: { label: 'tools / password',   render: renderPassword },
  text:     { label: 'tools / text',       render: renderText },
  budget:   { label: 'finance / budget',   render: renderBudget },
};

let currentPage = 'home';

function navigateTo(page) {
  if (!PAGES[page]) page = 'home';
  currentPage = page;

  // Update active nav
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });

  // Update breadcrumb
  document.getElementById('breadcrumb').textContent = `~/ ${PAGES[page].label}`;

  // Render
  const content = document.getElementById('content');
  content.innerHTML = '';
  PAGES[page].render(content);

  // Close mobile sidebar on nav
  closeMobileSidebar();

  // Update hash
  window.location.hash = page === 'home' ? '' : `#${page}`;
}

// Handle browser back/forward
window.addEventListener('hashchange', () => {
  const hash = window.location.hash.replace('#', '') || 'home';
  if (PAGES[hash]) navigateTo(hash);
});
