document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const u = document.getElementById('username').value;
  const p = document.getElementById('password').value;

  // Simple hardcoded checks
  if (u === 'Getu' && p === 'Getu@1234') {
    sessionStorage.setItem('adminLoggedIn', 'true');
    window.location.href = 'admin-dashboard.html';
  } else {
    alert('Invalid Credentials!');
  }
});