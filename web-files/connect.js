// Floating connect button: briefly displays the prompt once per session
(() => {
  const fab = document.querySelector('.connect-fab');
  if (!fab) return;

  try {
    if (sessionStorage.getItem('connectPopped') === '1') return;
  } catch {
    // Ignore storage restrictions
  }

  setTimeout(() => {
    fab.classList.add('show');
    try {
      sessionStorage.setItem('connectPopped', '1');
    } catch {
      // Ignore storage restrictions
    }
    setTimeout(() => fab.classList.remove('show'), 6000);
  }, 3500);
})();