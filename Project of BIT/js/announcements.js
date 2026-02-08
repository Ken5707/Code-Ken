// ===== ANNOUNCEMENTS PAGE =====

let allAnnouncements = [];

function loadUserInfo() {
  const user = getCurrentUser();
  document.getElementById('userDisplay').textContent = `Welcome, ${user.username}!`;
}

function loadAnnouncements() {
  allAnnouncements = getAnnouncements();
  renderAnnouncements(allAnnouncements);
}

function renderAnnouncements(announcements) {
  const container = document.getElementById('announcementsContainer');
  container.innerHTML = '';

  if (announcements.length === 0) {
    container.innerHTML = '<div style="text-align: center; padding: 60px 20px; color: #999;"><p style="font-size: 18px;">✓ No announcements</p></div>';
    return;
  }

  announcements.forEach(announcement => {
    const alertClass = announcement.priority === 'high' ? 'alert-danger' : 'alert-info';
    const priorityBadge = announcement.priority === 'high' ? '🔴 High Priority' : '🟡 Normal';

    container.innerHTML += `
      <div class="alert ${alertClass}" style="margin-bottom: 20px; padding: 20px;">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
            <h3 style="margin: 0; color: inherit;">${announcement.title}</h3>
            <span class="status-badge ${announcement.priority === 'high' ? 'status-pending' : 'status-completed'}" style="white-space: nowrap;">
              ${priorityBadge}
            </span>
          </div>
          <p style="margin: 15px 0; line-height: 1.6; color: inherit; opacity: 0.95;">${announcement.content}</p>
          <small style="opacity: 0.7;">📅 Posted on ${announcement.date}</small>
        </div>
      </div>
    `;
  });
}

function filterAnnouncements(priority) {
  // Update tab styling
  document.getElementById('allTab').className = priority === 'all' ? 'btn' : 'btn btn-secondary';
  document.getElementById('highTab').className = priority === 'high' ? 'btn' : 'btn btn-secondary';
  document.getElementById('normalTab').className = priority === 'normal' ? 'btn' : 'btn btn-secondary';

  let filtered = allAnnouncements;

  if (priority !== 'all') {
    filtered = allAnnouncements.filter(a => a.priority === priority);
  }

  renderAnnouncements(filtered);
}

window.addEventListener('load', function() {
  requireRole(['student']);
  loadUserInfo();
  loadAnnouncements();
});
