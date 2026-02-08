// ===== STUDENT DASHBOARD PAGE =====

function loadUserInfo() {
  const user = getCurrentUser();
  document.getElementById('userDisplay').textContent = `Welcome, ${user.username}!`;
}

function loadDashboardData() {
  const courses = getCourses();
  const assignments = getPendingAssignments();
  const grades = getGrades();
  const announcements = getAnnouncements();

  // Update stats
  document.getElementById('totalCourses').textContent = courses.length;
  document.getElementById('totalAssignments').textContent = assignments.length;
  
  const avgGPA = (grades.reduce((sum, g) => sum + g.percentage, 0) / grades.length / 20).toFixed(1);
  document.getElementById('avgGPA').textContent = avgGPA;
  
  const avgProgress = Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length);
  document.getElementById('completionRate').textContent = avgProgress + '%';

  // Load announcements
  loadAnnouncements();

  // Load pending assignments
  loadAssignments();

  // Load courses
  loadCourses();
}

function loadAnnouncements() {
  const announcements = getAnnouncements().slice(0, 3);
  const container = document.getElementById('announcementsContainer');
  container.innerHTML = '';

  announcements.forEach(announcement => {
    const priorityClass = announcement.priority === 'high' ? 'alert-danger' : 'alert-info';
    container.innerHTML += `
      <div class="alert ${priorityClass}">
        <span>
          <strong>${announcement.title}</strong>
          <p style="margin-top: 5px; font-size: 14px;">${announcement.content}</p>
          <small style="opacity: 0.7;">Posted on ${announcement.date}</small>
        </span>
      </div>
    `;
  });
}

function loadAssignments() {
  const assignments = getPendingAssignments();
  const container = document.getElementById('assignmentsContainer');
  container.innerHTML = '';

  if (assignments.length === 0) {
    container.innerHTML = '<p style="color: #10b981; text-align: center; padding: 20px;">✓ No pending assignments!</p>';
    return;
  }

  assignments.forEach(assignment => {
    container.innerHTML += `
      <div class="card" style="margin-bottom: 15px;">
        <h4>${assignment.title}</h4>
        <p style="color: #666; margin: 10px 0;">From Course ID: ${assignment.courseId}</p>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span class="status-badge status-pending">Due: ${assignment.dueDate}</span>
          <button class="btn btn-small" onclick="window.location.href='student-assignments.html'">View Details</button>
        </div>
      </div>
    `;
  });
}

function loadCourses() {
  const courses = getCourses();
  const container = document.getElementById('coursesContainer');
  container.innerHTML = '';

  courses.forEach(course => {
    container.innerHTML += `
      <div class="card">
        <h3>${course.title}</h3>
        <p style="color: #666; margin-bottom: 10px;"><strong>Instructor:</strong> ${course.instructor}</p>
        <div style="margin-bottom: 15px;">
          <div style="font-size: 12px; margin-bottom: 5px;">Progress: ${course.progress}%</div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${course.progress}%"></div>
          </div>
        </div>
        <div class="card-stats">
          <span>${course.students} students</span>
          <span class="status-badge status-active">${course.status}</span>
        </div>
      </div>
    `;
  });
}

function navigateTo(page) {
  // This is for active link styling in production
}

// Load everything on page load
window.addEventListener('load', function() {
  requireRole(['student']);
  loadUserInfo();
  loadDashboardData();
});
