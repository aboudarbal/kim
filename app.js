// ─── App Bootstrap ────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Apply saved theme
  applyTheme();

  // Restore sidebar state
  const wasCollapsed = LS.get('sidebarCollapsed', false);
  if (wasCollapsed) {
    sidebarCollapsed = true;
    document.getElementById('sidebar').classList.add('collapsed');
  }

  // Handle responsive
  handleResize();

  // Start clock
  startClock();

  // Navigate to hash or home
  const hash = window.location.hash.replace('#', '') || 'home';
  navigateTo(PAGES[hash] ? hash : 'home');
});
