# EduLearn Project Structure

## 📁 Directory Organization

```
Project of BIT/
├── index.html                          # Landing page (public)
├── login.html                          # Login page (public)
├── style.css                           # Global CSS for entire application
├── README.md                           # Project documentation & credentials
├── STRUCTURE.md                        # This file
│
├── HTML Pages (Student Portal)
├── student-dashboard.html              # Student main dashboard
├── student-courses.html                # Student courses listing
├── student-assignments.html            # Student assignments management
├── student-profile.html                # Student profile & grades
├── library.html                        # E-library resource browser
├── announcements.html                  # Announcements feed
│
├── HTML Pages (Admin)
├── admin-dashboard.html                # Admin control panel
│
├── js/ (JavaScript Modules)
│   ├── auth.js                         # Authentication & data management (SHARED)
│   ├── login.js                        # Login page logic
│   ├── student-dashboard.js            # Student dashboard logic
│   ├── student-courses.js              # Student courses page logic
│   ├── student-assignments.js          # Student assignments page logic
│   ├── student-profile.js              # Student profile page logic
│   ├── library.js                      # E-library page logic
│   ├── announcements.js                # Announcements page logic
│   └── admin-dashboard.js              # Admin dashboard logic
│
└── LESSONS PAGE/                       # Existing folder (unused in current version)
```

## 🗂️ File Organization Pattern

Each main page follows a **trio pattern: HTML + CSS + JS**

### Public Pages (No Authentication Required)

```
index.html              + style.css    (global)
login.html              + style.css    + js/login.js
```

### Student Pages (Authentication Required - Student Role)

```
student-dashboard.html  + style.css    + js/auth.js + js/student-dashboard.js
student-courses.html    + style.css    + js/auth.js + js/student-courses.js
student-assignments.html + style.css   + js/auth.js + js/student-assignments.js
student-profile.html    + style.css    + js/auth.js + js/student-profile.js
library.html            + style.css    + js/auth.js + js/library.js
announcements.html      + style.css    + js/auth.js + js/announcements.js
```

### Admin Pages (Authentication Required - Admin Role)

```
admin-dashboard.html    + style.css    + js/auth.js + js/admin-dashboard.js
```

## 📋 File Descriptions

### HTML Files

| File                     | Purpose                             | Public | Requires Auth |
| ------------------------ | ----------------------------------- | ------ | ------------- |
| index.html               | Landing page with features overview | ✅     | ❌            |
| login.html               | Role-based login interface          | ✅     | ❌            |
| student-dashboard.html   | Main student hub with stats         | ❌     | ✅ Student    |
| student-courses.html     | Course listing & details            | ❌     | ✅ Student    |
| student-assignments.html | Assignment management               | ❌     | ✅ Student    |
| student-profile.html     | Profile, grades, settings           | ❌     | ✅ Student    |
| library.html             | E-library resource browser          | ❌     | ✅ Student    |
| announcements.html       | Announcement feed                   | ❌     | ✅ Student    |
| admin-dashboard.html     | Admin control panel                 | ❌     | ✅ Admin      |

### CSS File

| File      | Purpose                                                                   |
| --------- | ------------------------------------------------------------------------- |
| style.css | Global styles for entire application (color palette, layouts, components) |

### JavaScript Files

#### Shared Module

| File       | Purpose                                                  |
| ---------- | -------------------------------------------------------- |
| js/auth.js | Authentication, session management, and data persistence |

#### Page-Specific Modules

| File                      | Purpose                                       |
| ------------------------- | --------------------------------------------- |
| js/login.js               | Login form handling and credential validation |
| js/student-dashboard.js   | Dashboard data loading and rendering          |
| js/student-courses.js     | Course management, filtering, and modals      |
| js/student-assignments.js | Assignment display, submission, filtering     |
| js/student-profile.js     | Profile data, grades, transcript, settings    |
| js/library.js             | Resource browsing, filtering, downloads       |
| js/announcements.js       | Announcement display and filtering            |
| js/admin-dashboard.js     | Admin controls, user management, analytics    |

## 🔄 Script Loading Pattern

All HTML pages follow this pattern:

```html
<!-- Global authentication & data management -->
<script src="js/auth.js"></script>

<!-- Minimal inline scripts for auth checks -->
<script>
  requireRole(["student"]); // or ['admin'] for admin pages
</script>

<!-- Page-specific functionality -->
<script src="js/[page-specific].js"></script>
```

## 📦 Module Responsibilities

### auth.js (Shared Foundation)

- User authentication management
- Session persistence with localStorage
- Role-based access control
- Data initialization and CRUD operations
- Functions: `isLoggedIn()`, `getCurrentUser()`, `logout()`, `requireRole()`, `getCourses()`, `getAnnouncements()`, etc.

### Page-Specific JS Files

Each module handles:

- DOM manipulation for that specific page
- Event listeners and handlers
- Data fetching and rendering
- User interactions (clicks, form submissions, filtering)

## 🔐 Access Control

### Role-Based Protection

```javascript
// Applied at page load in each student page
requireRole(["student"]);

// Applied at page load in admin page
requireRole(["admin"]);
```

### Authentication Flow

1. User visits `login.html`
2. Selects role (Student/Admin)
3. Enters credentials
4. `login.js` validates and stores session
5. Redirects to appropriate dashboard
6. Protected pages check role with `requireRole()`

## 🎨 Styling Architecture

### Global CSS (style.css)

- CSS custom properties (`--primary`, `--accent`, etc.)
- Responsive layouts (Flexbox & Grid)
- Component styles (cards, buttons, forms, tables)
- Mobile-first responsive design

### No Page-Specific CSS

All styling is centralized in `style.css` for consistency

## 🚀 Initialization Flow

### On Page Load

1. HTML loads and renders
2. `js/auth.js` loads (shared module)
3. Initial inline `<script>` runs:
   - Checks authentication if needed
   - Checks role authorization
4. Page-specific `.js` file loads
5. DOMContentLoaded event listener:
   - Calls page-specific load functions
   - Initializes event listeners
   - Renders data

### Data Management

- All data stored in localStorage under `courseData` key
- Persistent across page refreshes
- Simulates backend database

## 💾 Data Storage

```javascript
localStorage.setItem('currentUser', JSON.stringify({
  role: 'student',
  username: 'student1',
  loginTime: '...'
}));

localStorage.setItem('courseData', JSON.stringify({
  courses: [...],
  assignments: [...],
  grades: [...],
  announcements: [...],
  resources: [...],
  students: [...]
}));
```

## 🔗 File Dependencies

```
login.html
  ├── style.css
  ├── js/auth.js
  └── js/login.js

student-dashboard.html
  ├── style.css
  ├── js/auth.js (provides requireRole, getCourses, etc.)
  └── js/student-dashboard.js (uses functions from auth.js)

admin-dashboard.html
  ├── style.css
  ├── js/auth.js (provides requireRole, getStudents, etc.)
  └── js/admin-dashboard.js (uses functions from auth.js)

... (similar pattern for all other pages)
```

## 📊 Development Tips

### Adding a New Page

1. Create `new-page.html` (in root, use style.css)
2. Create `js/new-page.js` (in js/ folder)
3. Link in HTML: `<script src="js/auth.js"></script>` then `<script src="js/new-page.js"></script>`
4. Add `requireRole(['student'])` if protected
5. Implement functions in `js/new-page.js`

### Modifying Styles

- Edit `style.css` directly
- All pages automatically inherit changes
- Use CSS variables for consistency

### Adding Functions to auth.js

- Add to `js/auth.js`
- Available to all pages immediately
- Document in README

### Testing Pages

- Open in browser: `index.html` → Links work → Login → Dashboard
- Check browser DevTools → LocalStorage for data
- Check console for any errors

## 🔒 Security Notes

- Demo credentials in README (not in UI)
- Role-based access control via JavaScript
- Session stored in localStorage (demo only)
- For production: implement backend authentication
- No sensitive data in localStorage for production

---

**Last Updated:** February 7, 2026  
**Organization:** HTML-CSS-JS Trios in `/js` folder
