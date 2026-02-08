// ===== LOGIN PAGE FUNCTIONALITY =====

let selectedRole = null;

function selectRole(role) {
  selectedRole = role;
  document.getElementById('roleInput').value = role;
  
  // Update UI
  document.querySelectorAll('.role-option').forEach(el => {
    el.classList.remove('selected');
  });
  event.target.closest('.role-option').classList.add('selected');
}

document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.getElementById('loginForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      if (!selectedRole) {
        alert('Please select a role');
        return;
      }

      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;

      // Validate credentials
      const credentials = {
        student: { username: 'student1', password: 'pass123' },
        admin: { username: 'admin1', password: 'admin123' }
      };

      const validCreds = credentials[selectedRole];
      if (username === validCreds.username && password === validCreds.password) {
        // Store user session
        localStorage.setItem('currentUser', JSON.stringify({
          role: selectedRole,
          username: username,
          loginTime: new Date().toISOString()
        }));
        
        // Redirect based on role
        if (selectedRole === 'student') {
          window.location.href = 'student-dashboard.html';
        } else {
          window.location.href = 'admin-dashboard.html';
        }
      } else {
        alert('Invalid credentials. Please try again.');
      }
    });
  }
});
