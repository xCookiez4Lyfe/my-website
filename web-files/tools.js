// About page tool stickers: toggle labels on click/tap and close on outside click or Escape
(() => {
  const tools = document.querySelectorAll('.tool');
  if (!tools.length) return;

  const closeAll = (except = null) => {
    tools.forEach((tool) => {
      if (tool !== except) tool.classList.remove('open');
    });
  };

  tools.forEach((tool) => {
    tool.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !tool.classList.contains('open');
      closeAll();
      tool.classList.toggle('open', willOpen);
    });
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
})();