// ============ SHARED NAVBAR ============
function renderNavbar(activePage) {
  const user = DB.currentUser();
  const isAuth = !!user;

  const links = isAuth ? `
    <li><a href="dashboard.html" ${activePage==='dashboard'?'class="active"':''}>Dashboard</a></li>
    <li><a href="workout.html" ${activePage==='workout'?'class="active"':''}>Workouts</a></li>
    <li><a href="calories.html" ${activePage==='calories'?'class="active"':''}>Calories</a></li>
    <li><a href="profile.html" ${activePage==='profile'?'class="active"':''}>Profile</a></li>
    <li><span class="text-muted">👤 ${user.name}</span></li>
    <li><button class="logout-btn" onclick="logout()">Sign Out</button></li>
  ` : `
    <li><a href="index.html" ${activePage==='home'?'class="active"':''}>Home</a></li>
    <li><a href="login.html" ${activePage==='login'?'class="active"':''}>Sign In</a></li>
    <li><a href="register.html" ${activePage==='register'?'class="active"':''}>Sign Up</a></li>
  `;

  const html = `
    <nav class="navbar">
      <a href="${isAuth ? 'dashboard.html' : 'index.html'}" class="nav-logo">StayFit</a>
      <ul class="nav-links">
        ${links}
        <li><button id="themeBtn" class="theme-toggle" onclick="toggleTheme()">🌙</button></li>
      </ul>
    </nav>
  `;
  document.getElementById('navbar').innerHTML = html;

  const btn = document.getElementById('themeBtn');
  if (btn) {
    const current = document.documentElement.getAttribute('data-theme');
    btn.textContent = current === 'dark' ? '☀️' : '🌙';
  }
}

function renderFooter() {
  const el = document.getElementById('footer');
  if (el) {
    el.innerHTML = `<div class="footer">StayFit &copy; 2026 — Internet Programming Homework | GitHub: <a href="https://github.com/cantrk21/stayfit" target="_blank">github.com/cantrk21/stayfit</a></div>`;
  }
}
