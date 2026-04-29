// ============ AUTHENTICATION ============

// Simple password hash (educational only — production should use bcrypt)
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return 'h' + Math.abs(hash).toString(36);
}

function register(name, email, password) {
  if (!name || !email || !password) return { ok: false, msg: 'Please fill in all fields.' };
  if (password.length < 6) return { ok: false, msg: 'Password must be at least 6 characters.' };
  if (!/\S+@\S+\.\S+/.test(email)) return { ok: false, msg: 'Please enter a valid email.' };
  if (DB.findUser(email)) return { ok: false, msg: 'This email is already registered.' };

  const user = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password: simpleHash(password),
    createdAt: Date.now(),
    profile: { age: null, gender: null, height: null, weight: null, goal: 'maintain', activity: 'moderate' }
  };
  const users = DB.getUsers();
  users.push(user);
  DB.saveUsers(users);
  DB.setSession(user.email);
  return { ok: true, user };
}

function login(email, password) {
  const user = DB.findUser(email);
  if (!user) return { ok: false, msg: 'User not found.' };
  if (user.password !== simpleHash(password)) return { ok: false, msg: 'Incorrect password.' };
  DB.setSession(user.email);
  return { ok: true, user };
}

function logout() {
  DB.clearSession();
  window.location.href = 'login.html';
}

// For protected pages
function requireAuth() {
  const user = DB.currentUser();
  if (!user) {
    window.location.href = 'login.html';
    return null;
  }
  return user;
}

// Alert helper
function showAlert(containerId, msg, type = 'error') {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `<div class="alert alert-${type}">${msg}</div>`;
  if (type === 'success') setTimeout(() => { el.innerHTML = ''; }, 2500);
}
