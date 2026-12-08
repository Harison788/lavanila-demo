(() => {
  const style = document.createElement('style');
  style.textContent = `
    #demo-lavanila { position: fixed; left: 16px; bottom: 16px; z-index: 99999;
      background: #1f4d3a; color: #fff; padding: 9px 14px; border-radius: 999px;
      font: 700 11px/1.2 Nunito, system-ui, sans-serif; letter-spacing: .02em;
      box-shadow: 0 8px 22px rgba(0,0,0,.22); pointer-events: none; }
    #demo-lavanila-toast { position: fixed; left: 50%; bottom: 64px; transform: translateX(-50%);
      z-index: 100000; background: #2d2a45; color: #fff; padding: 11px 18px;
      border-radius: 12px; font: 600 13px/1.4 Nunito, system-ui, sans-serif;
      box-shadow: 0 10px 28px rgba(0,0,0,.28); opacity: 0; transition: opacity .2s; pointer-events: none; }
    #demo-lavanila-toast.visible { opacity: 1; }
  `;
  document.head.appendChild(style);

  const badge = document.createElement('div');
  badge.id = 'demo-lavanila';
  badge.textContent = 'DÉMO STATIQUE · Lavanila · données fictives';
  document.body.appendChild(badge);

  let toast;
  const showToast = (message) => {
    if (!toast) { toast = document.createElement('div'); toast.id = 'demo-lavanila-toast'; document.body.appendChild(toast); }
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('visible'), 2400);
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast("Formulaire désactivé : version de démonstration en lecture seule.");
      });
    });
    document.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href');
      if (href && href.startsWith('/') && !href.startsWith('//')) {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          showToast("Cette page n'est pas incluse dans la démo statique.");
        });
      }
    });
  });
})();
