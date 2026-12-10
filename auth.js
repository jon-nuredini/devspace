document.querySelectorAll('.show-password').forEach(function (button) {
  button.addEventListener('click', function () {
    const passwordInput = document.querySelector('#' + button.dataset.passwordTarget);
    const passwordIsHidden = passwordInput.type === 'password';
    passwordInput.type = passwordIsHidden ? 'text' : 'password';
    button.textContent = passwordIsHidden ? 'Hide' : 'Show';
  });
});

document.querySelectorAll('[data-open-workspace]').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    window.location.href = 'dashboard.html';
  });
});
