// Admin Login Handler
document.getElementById('adminLoginForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const rememberMe = document.getElementById('rememberMe').checked;

  // Validate admin credentials
  const validAdmins = {
    'admin1': 'admin123',
    'admin2': 'admin123'
  };

  if (validAdmins[username] && validAdmins[username] === password) {
    // Store admin session
    const userData = {
      username: username,
      role: 'admin',
      loginTime: new Date().toISOString(),
      rememberMe: rememberMe
    };
    
    localStorage.setItem('currentUser', JSON.stringify(userData));
    
    if (rememberMe) {
      localStorage.setItem('rememberAdminLogin', username);
    }
    
    // Redirect to admin dashboard
    window.location.href = 'admin-dashboard.html';
  } else {
    alert('Invalid admin credentials. Please use admin1 / admin123 (or admin2)');
  }
});

// Check if user was previously remembered
window.addEventListener('DOMContentLoaded', function() {
  const remembered = localStorage.getItem('rememberAdminLogin');
  if (remembered) {
    document.getElementById('username').value = remembered;
    document.getElementById('rememberMe').checked = true;
  }
});
