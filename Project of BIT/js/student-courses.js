// ===== STUDENT COURSES PAGE =====

let currentCourses = [];

function loadUserInfo() {
  const user = getCurrentUser();
  document.getElementById('userDisplay').textContent = `Welcome, ${user.username}!`;
}

function loadCourses() {
  currentCourses = getCourses();
  renderCourses(currentCourses);
}

function renderCourses(courses) {
  const container = document.getElementById('coursesContainer');
  container.innerHTML = '';

  if (courses.length === 0) {
    container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No courses found.</p>';
    return;
  }

  courses.forEach(course => {
    const statusColor = course.progress >= 75 ? '#10b981' : course.progress >= 50 ? '#f59e0b' : '#2563eb';
    container.innerHTML += `
      <div class="card" onclick="openCourseModal('${course.id}', '${course.title}', '${course.instructor}', '${course.progress}', '${course.students}')">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
          <h3>${course.title}</h3>
          <span class="status-badge status-active">${course.progress}%</span>
        </div>
        <p style="color: #666; margin-bottom: 10px;"><strong>👨‍🏫 Instructor:</strong> ${course.instructor}</p>
        <div style="margin-bottom: 15px;">
          <div style="font-size: 12px; margin-bottom: 5px; color: #666;">Progress</div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${course.progress}%; background: ${statusColor};"></div>
          </div>
        </div>
        <div class="card-stats">
          <span>👥 ${course.students} students</span>
          <span>📅 ${course.status}</span>
        </div>
        <button class="btn btn-small" style="margin-top: 15px; width: 100%;">View Course</button>
      </div>
    `;
  });
}

function openCourseModal(id, title, instructor, progress, students) {
  const modal = document.getElementById('courseModal');
  document.getElementById('courseTitle').textContent = title;
  
  const assignments = getAssignments().filter(a => a.courseId == id);
  
  let details = `
    <div style="margin-bottom: 20px;">
      <p><strong>👨‍🏫 Instructor:</strong> ${instructor}</p>
      <p><strong>📊 Progress:</strong> ${progress}%</p>
      <p><strong>👥 Enrolled Students:</strong> ${students}</p>
    </div>
    
    <div style="margin-bottom: 20px;">
      <h4 style="margin-bottom: 10px; color: #1e3a8a;">Course Progress</h4>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${progress}%"></div>
      </div>
    </div>
    
    <div style="margin-bottom: 20px;">
      <h4 style="margin-bottom: 10px; color: #1e3a8a;">Related Assignments (${assignments.length})</h4>
  `;

  if (assignments.length === 0) {
    details += '<p style="color: #666; font-size: 14px;">No assignments for this course.</p>';
  } else {
    assignments.forEach(a => {
      details += `
        <div style="background: #f4f6f8; padding: 10px; border-radius: 4px; margin-bottom: 10px;">
          <strong>${a.title}</strong>
          <p style="font-size: 12px; color: #666;">Due: ${a.dueDate}</p>
          <span class="status-badge ${a.submitted ? 'status-completed' : 'status-pending'}" style="font-size: 11px;">
            ${a.submitted ? '✓ Submitted' : '⏳ Pending'}
          </span>
        </div>
      `;
    });
  }

  details += '</div>';
  document.getElementById('courseDetails').innerHTML = details;
  modal.style.display = 'flex';
}

function closeModal() {
  document.getElementById('courseModal').style.display = 'none';
}

function filterCourses() {
  const status = document.getElementById('filterStatus').value;
  const search = document.getElementById('searchCourse').value.toLowerCase();

  let filtered = currentCourses;

  if (status) {
    filtered = filtered.filter(c => c.status === status);
  }

  if (search) {
    filtered = filtered.filter(c => c.title.toLowerCase().includes(search));
  }

  renderCourses(filtered);
}

document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchCourse');
  if (searchInput) {
    searchInput.addEventListener('input', filterCourses);
  }

  window.addEventListener('click', function(event) {
    const modal = document.getElementById('courseModal');
    if (event.target === modal) {
      closeModal();
    }
  });

  requireRole(['student']);
  loadUserInfo();
  loadCourses();
});
