// ===== E-LIBRARY PAGE =====

let allResources = [];

function loadUserInfo() {
  const user = getCurrentUser();
  document.getElementById('userDisplay').textContent = `Welcome, ${user.username}!`;
}

function loadResources() {
  allResources = getResources();
  renderResources(allResources);
}

function renderResources(resources) {
  const container = document.getElementById('resourcesContainer');
  container.innerHTML = '';

  if (resources.length === 0) {
    container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No resources found.</p>';
    return;
  }

  resources.forEach(resource => {
    container.innerHTML += `
      <div class="card">
        <div style="font-size: 32px; margin-bottom: 10px;">📄</div>
        <h3>${resource.title}</h3>
        <p style="color: #666; margin-bottom: 10px; font-size: 14px;">
          <strong>Subject:</strong> ${resource.subject}
        </p>
        <p style="color: #666; margin-bottom: 10px; font-size: 14px;">
          <strong>Type:</strong> ${resource.type}
        </p>
        <p style="color: #999; font-size: 12px; margin-bottom: 15px;">
          📥 ${resource.downloads} downloads
        </p>
        <button class="btn btn-secondary" onclick="downloadResource('${resource.title}')">📥 Download</button>
      </div>
    `;
  });
}

function filterResources() {
  const search = document.getElementById('searchResource').value.toLowerCase();
  const subject = document.getElementById('filterSubject').value.toLowerCase();
  const type = document.getElementById('filterType').value;

  let filtered = allResources;

  if (search) {
    filtered = filtered.filter(r => r.title.toLowerCase().includes(search));
  }

  if (subject) {
    filtered = filtered.filter(r => r.subject.toLowerCase() === subject);
  }

  if (type) {
    filtered = filtered.filter(r => r.type === type);
  }

  renderResources(filtered);
}

function filterBySubject(subject) {
  document.getElementById('filterSubject').value = subject;
  document.getElementById('searchResource').value = '';
  document.getElementById('filterType').value = '';
  filterResources();
}

function downloadResource(title) {
  alert(`📥 Downloading: ${title}\n\nThe resource has been added to your downloads.`);
}

document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchResource');
  if (searchInput) {
    searchInput.addEventListener('input', filterResources);
  }

  requireRole(['student']);
  loadUserInfo();
  loadResources();
});
