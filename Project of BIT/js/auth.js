// ===== AUTHENTICATION & SESSION MANAGEMENT =====

// Check if user is logged in
function isLoggedIn() {
  return localStorage.getItem('currentUser') !== null;
}

// Get current user
function getCurrentUser() {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
}

// Check user role
function getUserRole() {
  const user = getCurrentUser();
  return user ? user.role : null;
}

// Logout function
function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

// Redirect to login if not authenticated
function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
  }
}

// Redirect if not authorized for role
function requireRole(allowedRoles) {
  requireAuth();
  const userRole = getUserRole();
  if (!allowedRoles.includes(userRole)) {
    alert('Access denied. You do not have permission to view this page.');
    window.location.href = 'login.html';
  }
}

// ===== DATA MANAGEMENT =====

// Initialize sample data in localStorage
function initializeSampleData() {
  if (!localStorage.getItem('courseData')) {
    const courseData = {
      courses: [
        { id: 1, title: 'Mathematics 101', instructor: 'Mr. Smith', progress: 75, students: 45, status: 'active' },
        { id: 2, title: 'English Literature', instructor: 'Ms. Johnson', progress: 60, students: 40, status: 'active' },
        { id: 3, title: 'Physics 201', instructor: 'Dr. Brown', progress: 45, students: 35, status: 'active' },
        { id: 4, title: 'Chemistry Lab', instructor: 'Prof. Davis', progress: 80, students: 38, status: 'active' },
        { id: 5, title: 'History & Culture', instructor: 'Ms. Wilson', progress: 55, students: 42, status: 'active' },
        { id: 6, title: 'Biology Advanced', instructor: 'Dr. Miller', progress: 70, students: 30, status: 'active' }
      ],
      assignments: [
        { id: 1, courseId: 1, title: 'Chapter 5 Exercises', dueDate: '2026-02-15', status: 'pending', submitted: false },
        { id: 2, courseId: 1, title: 'Algebra Project', dueDate: '2026-02-20', status: 'active', submitted: false },
        { id: 3, courseId: 2, title: 'Essay on Shakespeare', dueDate: '2026-02-18', status: 'pending', submitted: true },
        { id: 4, courseId: 3, title: 'Lab Report', dueDate: '2026-02-25', status: 'active', submitted: false },
        { id: 5, courseId: 4, title: 'Experiment Analysis', dueDate: '2026-02-22', status: 'pending', submitted: false }
      ],
      grades: [
        { courseId: 1, courseName: 'Mathematics 101', grade: 'A-', percentage: 88 },
        { courseId: 2, courseName: 'English Literature', grade: 'B+', percentage: 82 },
        { courseId: 3, courseName: 'Physics 201', grade: 'A', percentage: 92 },
        { courseId: 4, courseName: 'Chemistry Lab', grade: 'B', percentage: 78 },
        { courseId: 5, courseName: 'History & Culture', grade: 'A-', percentage: 87 },
        { courseId: 6, courseName: 'Biology Advanced', grade: 'B+', percentage: 81 }
      ],
      announcements: [
        { id: 1, title: 'School Closure on Feb 14', content: 'School will be closed on Valentine\'s Day', date: '2026-02-07', priority: 'high' },
        { id: 2, title: 'Mid-Term Exams Schedule', content: 'Mid-term exams will begin from Feb 28', date: '2026-02-06', priority: 'high' },
        { id: 3, title: 'Library Extended Hours', content: 'Library will remain open until 7 PM on weekdays', date: '2026-02-05', priority: 'normal' },
        { id: 4, title: 'Sports Day Registration', content: 'Register for annual sports day by Feb 20', date: '2026-02-04', priority: 'normal' }
      ],
      resources: [
        { id: 1, title: 'Calculus Study Guide', subject: 'Mathematics', type: 'PDF', downloads: 245 },
        { id: 2, title: 'Shakespeare Complete Works', subject: 'Literature', type: 'PDF', downloads: 189 },
        { id: 3, title: 'Physics Formula Sheet', subject: 'Physics', type: 'PDF', downloads: 312 },
        { id: 4, title: 'Periodic Table Reference', subject: 'Chemistry', type: 'PDF', downloads: 267 },
        { id: 5, title: 'World History Timeline', subject: 'History', type: 'PDF', downloads: 156 },
        { id: 6, title: 'Biology Lab Manual', subject: 'Biology', type: 'PDF', downloads: 198 }
      ],
      students: [
        { id: 1, name: 'John Doe', email: 'john.doe@school.com', grade: '10A', enrolledCourses: 6, gpa: 3.7 },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@school.com', grade: '10B', enrolledCourses: 6, gpa: 3.9 },
        { id: 3, name: 'Mike Johnson', email: 'mike.j@school.com', grade: '10A', enrolledCourses: 5, gpa: 3.5 },
        { id: 4, name: 'Sarah Williams', email: 'sarah.w@school.com', grade: '10C', enrolledCourses: 6, gpa: 3.8 },
        { id: 5, name: 'Tom Brown', email: 'tom.brown@school.com', grade: '10B', enrolledCourses: 6, gpa: 3.6 }
      ]
    };
    localStorage.setItem('courseData', JSON.stringify(courseData));
  }
}

// Get all courses
function getCourses() {
  initializeSampleData();
  const data = JSON.parse(localStorage.getItem('courseData'));
  return data.courses || [];
}

// Get course by ID
function getCourseById(id) {
  const courses = getCourses();
  return courses.find(c => c.id == id);
}

// Get assignments
function getAssignments() {
  initializeSampleData();
  const data = JSON.parse(localStorage.getItem('courseData'));
  return data.assignments || [];
}

// Get grades
function getGrades() {
  initializeSampleData();
  const data = JSON.parse(localStorage.getItem('courseData'));
  return data.grades || [];
}

// Get announcements
function getAnnouncements() {
  initializeSampleData();
  const data = JSON.parse(localStorage.getItem('courseData'));
  return data.announcements || [];
}

// Get resources
function getResources() {
  initializeSampleData();
  const data = JSON.parse(localStorage.getItem('courseData'));
  return data.resources || [];
}

// Get students
function getStudents() {
  initializeSampleData();
  const data = JSON.parse(localStorage.getItem('courseData'));
  return data.students || [];
}

// Get resources by subject
function getResourcesBySubject(subject) {
  const resources = getResources();
  if (!subject) return resources;
  return resources.filter(r => r.subject.toLowerCase() === subject.toLowerCase());
}

// Add announcement (Admin only)
function addAnnouncement(title, content, priority = 'normal') {
  initializeSampleData();
  const data = JSON.parse(localStorage.getItem('courseData'));
  const newAnnouncement = {
    id: Math.max(...data.announcements.map(a => a.id), 0) + 1,
    title: title,
    content: content,
    date: new Date().toISOString().split('T')[0],
    priority: priority
  };
  data.announcements.unshift(newAnnouncement);
  localStorage.setItem('courseData', JSON.stringify(data));
  return newAnnouncement;
}

// Update assignment status
function updateAssignmentStatus(assignmentId, submitted) {
  initializeSampleData();
  const data = JSON.parse(localStorage.getItem('courseData'));
  const assignment = data.assignments.find(a => a.id == assignmentId);
  if (assignment) {
    assignment.submitted = submitted;
    localStorage.setItem('courseData', JSON.stringify(data));
  }
}

// Get pending assignments
function getPendingAssignments() {
  const assignments = getAssignments();
  return assignments.filter(a => !a.submitted);
}

// Get completed assignments
function getCompletedAssignments() {
  const assignments = getAssignments();
  return assignments.filter(a => a.submitted);
}

// Initialize data on first load
initializeSampleData();
