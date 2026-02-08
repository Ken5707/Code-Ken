// Student Login Handler
document.getElementById('studentLoginForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const rememberMe = document.getElementById('rememberMe').checked;

  // Validate student credentials
  const validStudents = {
    'student1': 'pass123',
    'student2': 'pass123',
    'student3': 'pass123'
  };

  if (validStudents[username] && validStudents[username] === password) {
    // Store student session
    const userData = {
      username: username,
      role: 'student',
      loginTime: new Date().toISOString(),
      rememberMe: rememberMe
    };
    
    localStorage.setItem('currentUser', JSON.stringify(userData));
    
    if (rememberMe) {
      localStorage.setItem('rememberStudentLogin', username);
    }
    
    // Redirect to student dashboard
    window.location.href = 'student-dashboard.html';
  } else {
    alert('Invalid credentials. Please use student1 / pass123 (or student2, student3)');
  }
});

// Check if user was previously remembered
window.addEventListener('DOMContentLoaded', function() {
  const remembered = localStorage.getItem('rememberStudentLogin');
  if (remembered) {
    document.getElementById('username').value = remembered;
    document.getElementById('rememberMe').checked = true;
  }
});
