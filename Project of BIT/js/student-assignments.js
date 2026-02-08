// ===== STUDENT ASSIGNMENTS PAGE =====

let allAssignments = [];
let currentAssignment = null;

function loadUserInfo() {
  const user = getCurrentUser();
  document.getElementById('userDisplay').textContent = `Welcome, ${user.username}!`;
}

function loadAssignments() {
  allAssignments = getAssignments();
  renderAssignments('all');
}

function renderAssignments(filter) {
  let assignments = allAssignments;

  if (filter === 'pending') {
    assignments = assignments.filter(a => !a.submitted);
  } else if (filter === 'submitted') {
    assignments = assignments.filter(a => a.submitted);
  }

  const tbody = document.getElementById('assignmentsBody');
  tbody.innerHTML = '';

  if (assignments.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px; color: #666;">No assignments found.</td></tr>';
    return;
  }

  assignments.forEach(assignment => {
    const course = getCourseById(assignment.courseId);
    const courseName = course ? course.title : 'Unknown Course';
    const statusClass = assignment.submitted ? 'status-completed' : 'status-pending';
    const statusText = assignment.submitted ? '✅ Submitted' : '⏳ Pending';

    tbody.innerHTML += `
      <tr>
        <td>${assignment.title}</td>
        <td>${courseName}</td>
        <td>${assignment.dueDate}</td>
        <td><span class="status-badge ${statusClass}">${statusText}</span></td>
        <td>
          <button class="btn btn-small" onclick="openAssignmentModal(${assignment.id})">View & Submit</button>
        </td>
      </tr>
    `;
  });
}

function filterTab(filter) {
  // Update tab styling
  document.getElementById('tabAll').className = filter === 'all' ? 'btn' : 'btn btn-secondary';
  document.getElementById('tabPending').className = filter === 'pending' ? 'btn' : 'btn btn-secondary';
  document.getElementById('tabSubmitted').className = filter === 'submitted' ? 'btn' : 'btn btn-secondary';

  renderAssignments(filter);
}

function openAssignmentModal(assignmentId) {
  currentAssignment = allAssignments.find(a => a.id == assignmentId);
  if (!currentAssignment) return;

  const course = getCourseById(currentAssignment.courseId);
  const courseName = course ? course.title : 'Unknown Course';

  document.getElementById('assignmentTitle').textContent = currentAssignment.title;

  let details = `
    <div style="background: #f4f6f8; padding: 15px; border-radius: 4px; margin-bottom: 20px;">
      <p><strong>📚 Course:</strong> ${courseName}</p>
      <p><strong>📅 Due Date:</strong> ${currentAssignment.dueDate}</p>
      <p><strong>📋 Status:</strong> 
        <span class="status-badge ${currentAssignment.submitted ? 'status-completed' : 'status-pending'}">
          ${currentAssignment.submitted ? '✅ Submitted' : '⏳ Pending'}
        </span>
      </p>
    </div>
    
    <div>
      <h4 style="margin-bottom: 10px; color: #1e3a8a;">📝 Assignment Details</h4>
      <p style="color: #666; line-height: 1.6;">
        Complete this assignment and submit your work before the due date. 
        Ensure your submission meets all the requirements specified in the course.
      </p>
    </div>
  `;

  document.getElementById('assignmentDetails').innerHTML = details;
  document.getElementById('assignmentModal').style.display = 'flex';
}

function closeAssignmentModal() {
  document.getElementById('assignmentModal').style.display = 'none';
  document.getElementById('fileUpload').value = '';
  document.getElementById('submissionNotes').value = '';
}

function submitAssignment() {
  if (!currentAssignment) return;

  const file = document.getElementById('fileUpload').value;
  const notes = document.getElementById('submissionNotes').value;

  if (!file) {
    alert('Please choose a file to upload');
    return;
  }

  // Update assignment status
  updateAssignmentStatus(currentAssignment.id, true);

  alert(`✅ Assignment "${currentAssignment.title}" submitted successfully!`);
  
  // Reload and close modal
  loadAssignments();
  closeAssignmentModal();
}

document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('assignmentModal');
  if (modal) {
    window.addEventListener('click', function(event) {
      if (event.target === modal) {
        closeAssignmentModal();
      }
    });
  }

  requireRole(['student']);
  loadUserInfo();
  loadAssignments();
});
