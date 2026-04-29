// ============ LOCALSTORAGE DATA LAYER ============
const DB = {
  KEYS: {
    USERS: 'sf_users',
    SESSION: 'sf_session',
    WORKOUTS: 'sf_workouts',
    FOODS: 'sf_foods',
    WEIGHTS: 'sf_weights'
  },

  get(key, fallback) {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    try { return JSON.parse(raw); } catch { return fallback; }
  },

  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  // --- Users ---
  getUsers() { return this.get(this.KEYS.USERS, []); },
  saveUsers(users) { this.set(this.KEYS.USERS, users); },
  findUser(email) {
    return this.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
  },
  updateUser(email, patch) {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
    if (idx >= 0) {
      users[idx] = { ...users[idx], ...patch };
      this.saveUsers(users);
      return users[idx];
    }
    return null;
  },

  // --- Session ---
  getSession() { return this.get(this.KEYS.SESSION, null); },
  setSession(email) { this.set(this.KEYS.SESSION, { email, loginAt: Date.now() }); },
  clearSession() { localStorage.removeItem(this.KEYS.SESSION); },
  currentUser() {
    const s = this.getSession();
    return s ? this.findUser(s.email) : null;
  },

  // --- Workouts (per user) ---
  getWorkouts(email) {
    const all = this.get(this.KEYS.WORKOUTS, {});
    return all[email] || [];
  },
  saveWorkouts(email, list) {
    const all = this.get(this.KEYS.WORKOUTS, {});
    all[email] = list;
    this.set(this.KEYS.WORKOUTS, all);
  },

  // --- Foods (per user) ---
  getFoods(email) {
    const all = this.get(this.KEYS.FOODS, {});
    return all[email] || [];
  },
  saveFoods(email, list) {
    const all = this.get(this.KEYS.FOODS, {});
    all[email] = list;
    this.set(this.KEYS.FOODS, all);
  },

  // --- Weight tracking ---
  getWeights(email) {
    const all = this.get(this.KEYS.WEIGHTS, {});
    return all[email] || [];
  },
  saveWeights(email, list) {
    const all = this.get(this.KEYS.WEIGHTS, {});
    all[email] = list;
    this.set(this.KEYS.WEIGHTS, all);
  },

  // --- Helper: today's date (YYYY-MM-DD) ---
  today() {
    const d = new Date();
    return d.toISOString().split('T')[0];
  },

  // List of dates for the last N days
  lastNDays(n) {
    const arr = [];
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      arr.push(d.toISOString().split('T')[0]);
    }
    return arr;
  },

  uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
};
