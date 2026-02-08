// ===== ADMIN DASHBOARD PAGE =====

function loadUserInfo() {
  const user = getCurrentUser();
  document.getElementById('userDisplay').textContent = `Admin: ${user.username}`;
}

function loadDashboardData() {
  const students = getStudents();
  const courses = getCourses();
  const resources = getResources();
  const announcements = getAnnouncements();

  document.getElementById('totalStudents').textContent = students.length;
  document.getElementById('totalCoursesAdmin').textContent = courses.length;
  document.getElementById('totalResources').textContent = resources.length;
  document.getElementById('totalAnnouncements').textContent = announcements.length;

  // Load tables when tabs are switched
  loadStudentsTable();
  loadCoursesTable();
  loadAnnouncementsTable();
  loadLibraryTable();
}

function loadStudentsTable() {
  const students = getStudents();
  const tbody = document.getElementById('studentsTableBody');
  tbody.innerHTML = '';

  students.forEach(student => {
    tbody.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.grade}</td>
        <td>${student.enrolledCourses}</td>
        <td>${student.gpa.toFixed(1)}</td>
        <td>
          <button class="btn btn-small" onclick="alert('Edit user: ${student.name}')">Edit</button>
          <button class="btn btn-small btn-danger" onclick="alert('Delete user: ${student.name}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

function loadCoursesTable() {
  const courses = getCourses();
  const tbody = document.getElementById('coursesTableBody');
  tbody.innerHTML = '';

  courses.forEach(course => {
    tbody.innerHTML += `
      <tr>
        <td>${course.title}</td>
        <td>${course.instructor}</td>
        <td>${course.students}</td>
        <td>
          <div class="progress-bar" style="width: 100px;">
            <div class="progress-fill" style="width: ${course.progress}%"></div>
          </div>
          ${course.progress}%
        </td>
        <td><span class="status-badge status-active">${course.status}</span></td>
        <td>
          <button class="btn btn-small" onclick="alert('Edit course: ${course.title}')">Edit</button>
          <button class="btn btn-small btn-danger" onclick="alert('Delete course: ${course.title}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

function loadAnnouncementsTable() {
  const announcements = getAnnouncements();
  const tbody = document.getElementById('announcementsTableBody');
  tbody.innerHTML = '';

  announcements.forEach(announcement => {
    const priorityClass = announcement.priority === 'high' ? 'status-pending' : 'status-completed';
    tbody.innerHTML += `
      <tr>
        <td>${announcement.title}</td>
        <td>${announcement.date}</td>
        <td><span class="status-badge ${priorityClass}">${announcement.priority}</span></td>
        <td>
          <button class="btn btn-small" onclick="alert('Edit announcement: ${announcement.title}')">Edit</button>
          <button class="btn btn-small btn-danger" onclick="alert('Delete announcement: ${announcement.title}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

function loadLibraryTable() {
  const resources = getResources();
  const tbody = document.getElementById('libraryTableBody');
  tbody.innerHTML = '';

  resources.forEach(resource => {
    tbody.innerHTML += `
      <tr>
        <td>${resource.title}</td>
        <td>${resource.subject}</td>
        <td>${resource.type}</td>
        <td>${resource.downloads}</td>
        <td>
          <button class="btn btn-small" onclick="alert('Edit resource: ${resource.title}')">Edit</button>
          <button class="btn btn-small btn-danger" onclick="alert('Delete resource: ${resource.title}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

function switchTab(tabName) {
  // Hide all tabs
  document.getElementById('dashboardTab').style.display = 'none';
  document.getElementById('usersTab').style.display = 'none';
  document.getElementById('coursesTab').style.display = 'none';
  document.getElementById('announcementsTab').style.display = 'none';
  document.getElementById('reportsTab').style.display = 'none';
  document.getElementById('libraryTab').style.display = 'none';

  // Show selected tab
  document.getElementById(tabName + 'Tab').style.display = 'block';

  // Scroll to top
  window.scrollTo(0, 0);
}

function openUserModal() {
  alert('User creation modal - this would contain a form to add a new user');
}

function openCourseModal() {
  alert('Course creation modal - this would contain a form to add a new course');
}

function openResourceModal() {
  alert('Resource upload modal - this would contain a form to upload a new resource');
}

function publishAnnouncement() {
  const title = document.getElementById('annTitle').value;
  const content = document.getElementById('annContent').value;
  const priority = document.getElementById('annPriority').value;

  if (!title || !content) {
    alert('Please fill in all fields');
    return;
  }

  addAnnouncement(title, content, priority);
  alert('Announcement published successfully!');

  // Clear form
  document.getElementById('annTitle').value = '';
  document.getElementById('annContent').value = '';
  document.getElementById('annPriority').value = 'normal';

  // Reload table
  loadAnnouncementsTable();
}

// Load everything on page load
window.addEventListener('load', function() {
  requireRole(['admin']);
  loadUserInfo();
  loadDashboardData();
});
