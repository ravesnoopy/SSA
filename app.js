(() => {
  const screens = ['phase1', 'phase2', 'phase3', 'dashboard'];
  const password = '4321';
  const dialog = document.getElementById('passwordDialog');
  const passwordInput = document.getElementById('adminPassword');
  const passwordError = document.getElementById('passwordError');

  function show(id) {
    if (!screens.includes(id)) return;
    screens.forEach((screenId) => {
      document.getElementById(screenId).classList.toggle('active', screenId === id);
    });
    document.body.dataset.screen = id;
  }

  window.CyberApp = { show };

  document.getElementById('closeProgram').addEventListener('click', () => show('phase3'));

  document.getElementById('copyEmail').addEventListener('click', async () => {
    const email = 'romeroleonardo82325@gmail.com';
    const toast = document.getElementById('copyToast');
    try {
      await navigator.clipboard.writeText(email);
    } catch (error) {
      const helper = document.createElement('textarea');
      helper.value = email;
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      helper.remove();
    }
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 1800);
  });

  document.getElementById('adminAccess').addEventListener('click', () => {
    passwordInput.value = '';
    passwordError.textContent = '';
    dialog.showModal();
    passwordInput.focus();
  });

  document.getElementById('cancelPassword').addEventListener('click', () => dialog.close());
  document.getElementById('passwordForm').addEventListener('submit', (event) => {
    event.preventDefault();
    if (passwordInput.value === password) {
      dialog.close();
      show('dashboard');
    } else {
      passwordError.textContent = 'Contraseña incorrecta';
      passwordInput.select();
    }
  });
})();
