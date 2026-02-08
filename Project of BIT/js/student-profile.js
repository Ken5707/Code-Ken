// ===== STUDENT PROFILE PAGE =====

function loadUserInfo() {
  const user = getCurrentUser();
  document.getElementById('userDisplay').textContent = `Welcome, ${user.username}!`;
}

function loadProfileData() {
  const students = getStudents();
  const student = students[0]; // For demo, use first student

  if (student) {
    document.getElementById('studentName').textContent = student.name;
    document.getElementById('studentEmail').textContent = student.email;
  }

  loadGrades();
  loadTranscript();
}

function loadGrades() {
  const grades = getGrades();
  const tbody = document.getElementById('gradesTable');
  tbody.innerHTML = '';

  let totalPercentage = 0;

  grades.forEach(grade => {
    let remarks = 'Excellent';
    if (grade.percentage < 70) remarks = 'Needs Improvement';
    else if (grade.percentage < 80) remarks = 'Good';
    else if (grade.percentage < 90) remarks = 'Very Good';

    tbody.innerHTML += `
      <tr>
        <td>${grade.courseName}</td>
        <td><strong>${grade.grade}</strong></td>
        <td>${grade.percentage}%</td>
        <td>${remarks}</td>
      </tr>
    `;
    totalPercentage += grade.percentage;
  });

  const avgPercentage = Math.round(totalPercentage / grades.length);
  document.getElementById('avgPercentage').textContent = avgPercentage + '%';
  document.getElementById('totalGPA').textContent = (avgPercentage / 20).toFixed(1);
}

function loadTranscript() {
  const courses = getCourses();
  const tbody = document.getElementById('transcriptTable');
  tbody.innerHTML = '';

  courses.forEach(course => {
    const grades = getGrades().find(g => g.courseId === course.id);
    tbody.innerHTML += `
      <tr>
        <td>${course.title}</td>
        <td>${course.instructor}</td>
        <td>92%</td>
        <td>${grades ? grades.grade : 'N/A'}</td>
        <td>3</td>
      </tr>
    `;
  });
}

function switchProfileTab(tab) {
  // Hide all tabs
  document.getElementById('gradesTab-content').style.display = 'none';
  document.getElementById('transcriptTab-content').style.display = 'none';
  document.getElementById('settingsTab-content').style.display = 'none';

  // Update button styles
  document.getElementById('gradesTab').className = 'btn btn-secondary';
  document.getElementById('transcriptTab').className = 'btn btn-secondary';
  document.getElementById('settingsTab').className = 'btn btn-secondary';

  // Show selected tab
  document.getElementById(tab + 'Tab-content').style.display = 'block';
  document.getElementById(tab + 'Tab').className = 'btn';
}

window.addEventListener('load', function() {
  requireRole(['student']);
  loadUserInfo();
  loadProfileData();
});
