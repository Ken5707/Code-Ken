# EduLearn - School E-Learning Platform

A comprehensive HTML/CSS/JavaScript-based e-learning platform for high schools. Features include a student portal, e-library, course management, and admin controls.

##  Getting Started

1. Open `index.html` in your web browser to view the landing page
2. Click "Sign In" to access the platform
3. Use demo credentials (see below)

##  Demo Credentials

### Student Account

- **Username:** `student1`
- **Password:** `pass123`

### Admin Account

- **Username:** `admin1`
- **Password:** `admin123`

## 📁 Project Structure

```
Project of BIT/
├── index.html                          # Landing page
├── login.html                          # Login page
├── style.css                           # Global styles
├── js/
│   ├── auth.js                         # Authentication & data management
│   ├── login.js                        # Login page logic
│   ├── student-dashboard.js            # Student dashboard logic
│   ├── student-courses.js              # Courses page logic
│   ├── student-assignments.js          # Assignments page logic
│   ├── student-profile.js              # Profile page logic
│   ├── library.js                      # E-library page logic
│   ├── announcements.js                # Announcements page logic
│   └── admin-dashboard.js              # Admin dashboard logic
├── student-dashboard.html
├── student-courses.html
├── student-assignments.html
├── student-profile.html
├── library.html
├── announcements.html
├── admin-dashboard.html
├── README.md                           # This file
└── LESSONS PAGE/                       # (Existing folder)
```

##  User Roles & Features

### Student Portal

- **Dashboard:** View courses, assignments, grades, and announcements
- **Courses:** Browse enrolled courses with progress tracking
- **Assignments:** View, download, and submit assignments
- **E-Library:** Search and download study materials by subject
- **Profile:** View academic performance, grades, and transcript
- **Announcements:** Stay updated with school news

#### Features:

- Progress tracking on courses
- Grade and GPA tracking
- Assignment submission system
- E-library with 6 subject categories (Mathematics, Literature, Physics, Chemistry, History, Biology)
- Personal profile and academic transcript
- Real-time announcement feed

### Admin Dashboard

- **System Overview:** Monitor platform statistics and activity
- **User Management:** View and manage student accounts
- **Course Management:** Create, edit, and manage courses
- **Announcements:** Publish and manage school announcements
- **E-Library:** Upload and manage study resources
- **Reports:** Generate system reports and analytics

#### Features:

- Student management with grade tracking
- Course enrollment management
- Resource library administration
- System activity monitoring
- Announcement publishing with priority levels

##  Design Features

- **Color Scheme:**
  - Primary: #1e3a8a (Dark Blue)
  - Primary Light: #2563eb (Bright Blue)
  - Accent: #f59e0b (Amber/Gold)
  - Secondary colors for status indicators

- **Responsive Layout:**
  - Desktop: Full sidebar + main content
  - Tablet: Responsive grid layout
  - Mobile: Stacked layout with collapsible navigation

- **UI Components:**
  - Stat cards with icons
  - Progress bars
  - Data tables with status badges
  - Modal dialogs
  - Alert notifications
  - Search & filter functionality

##  Sample Data

The platform includes pre-loaded sample data:

- **Courses:** 6 courses across different subjects
- **Students:** 5 student profiles with enrollment data
- **Assignments:** 5 assignments with various states
- **Resources:** 6 study materials in the e-library
- **Announcements:** 4 important school announcements
- **Grades:** Complete grade records for all students

##  Security Features

- **Role-Based Access Control (RBAC):**
  - Students can only access student pages
  - Admins can only access admin pages
  - Login page enforces authentication

- **Session Management:**
  - User sessions stored in localStorage
  - Automatic protection on restricted pages
  - Logout functionality available on all pages

- **Data Protection:**
  - Demo credentials hardcoded for security testing
  - No real database connectivity required
  - All data stored locally in browser

##  Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with variables and flexbox/grid
- **Vanilla JavaScript** - No external libraries
- **LocalStorage** - Client-side data persistence

##  Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Key Features

### For Students

- ✅ Dashboard with at-a-glance statistics
- ✅ Course enrollment and progress tracking
- ✅ Assignment submission system
- ✅ Grade tracking and transcript access
- ✅ E-library with categorized resources
- ✅ Real-time announcements
- ✅ Personal profile management

### For Administrators

- ✅ System overview and analytics
- ✅ Student and course management
- ✅ Resource library administration
- ✅ Announcement publishing
- ✅ Activity monitoring
- ✅ Report generation

## 📝 File Descriptions

### Core Files

- `index.html` - Landing page with platform overview
- `login.html` - Role-based login interface
- `style.css` - Global styles and responsive design

### Student Pages

- `student-dashboard.html` - Main student hub
- `student-courses.html` - Course listing and details
- `student-assignments.html` - Assignment management
- `student-profile.html` - Student profile and grades
- `library.html` - E-library resource browser
- `announcements.html` - Announcement feed

### Admin Pages

- `admin-dashboard.html` - Admin control panel

### JavaScript Files (`js/` folder)

- `auth.js` - Authentication, session, and data management
- `login.js` - Login page functionality
- `student-dashboard.js` - Student dashboard logic
- `student-courses.js` - Courses page logic
- `student-assignments.js` - Assignments page logic
- `student-profile.js` - Profile page logic
- `library.js` - E-library logic
- `announcements.js` - Announcements page logic
- `admin-dashboard.js` - Admin dashboard logic

## 🎓 How to Use

### For Students

1. Go to `login.html`
2. Select "Student" role
3. Enter demo credentials (student1 / pass123)
4. Access dashboard and explore features

### For Admins

1. Go to `login.html`
2. Select "Administrator" role
3. Enter demo credentials (admin1 / admin123)
4. Manage platform content from the admin dashboard

##  Data Flow

```
Landing Page (index.html)
    ↓
Login (login.html)
    ↓
Role Selection → Student/Admin Route
    ↓
Dashboard (student-dashboard.html / admin-dashboard.html)
    ↓
Various Features Pages
```

##  Sample Data Structure

The platform uses localStorage to manage data with the following structure:

```javascript
{
  courses: [/* Array of course objects */],
  assignments: [/* Array of assignment objects */],
  grades: [/* Array of grade objects */],
  announcements: [/* Array of announcement objects */],
  resources: [/* Array of resource/library objects */],
  students: [/* Array of student profiles */]
}
```

##  Future Enhancements

Potential features to add:

- Real database integration (Firebase, Node.js backend)
- Video lessons and multimedia content
- Discussion forums
- Peer grading system
- Mobile app version
- Advanced analytics and reporting
- API integration for third-party tools
- Calendar and scheduling
- Email notifications
- Two-factor authentication

##  License

This is a school project template. Free to use and modify for educational purposes.

##  Notes

- All data is stored locally in the browser using localStorage
- No backend server is required for testing
- Refresh the page to load the dashboard after login
- Use browser developer tools (F12) to inspect and modify data if needed
- Demo credentials are visible in this README for testing purposes

---

**Last Updated:** February 7, 2026  
**Version:** 1.0.0
