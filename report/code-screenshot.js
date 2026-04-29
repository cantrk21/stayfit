// Code snippet screenshots with syntax highlighting
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const OUT = path.join(__dirname, 'screenshots');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

const snippets = [
  {
    file: '09-code-html.png',
    title: 'index.html — Landing Page (Semantic HTML)',
    lang: 'html',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>StayFit — Fitness & Workout Tracker</title>
  <link rel="stylesheet" href="css/style.css" />
  <script src="js/storage.js"></script>
  <script src="js/theme.js"></script>
  <script src="js/navbar.js"></script>
</head>
<body>
  <div id="navbar"></div>

  <section class="hero">
    <h1>Track Your Fitness Journey 🏃</h1>
    <p>Build your workout plan, count your calories,
       and visualise your progress with charts.</p>
    <a href="register.html" class="btn">Get Started</a>
    <a href="login.html" class="btn btn-secondary">Sign In</a>
  </section>

  <section class="features">
    <div class="grid grid-3">
      <div class="feature-card">
        <div class="feature-icon">🏋️</div>
        <h3>Workout Planner</h3>
        <p>Build your weekly workout plan day by day.</p>
      </div>
      <!-- more feature cards ... -->
    </div>
  </section>

  <div id="footer"></div>
  <script>
    renderNavbar('home');
    renderFooter();
  </script>
</body>
</html>`
  },
  {
    file: '10-code-css.png',
    title: 'style.css — CSS Variables and Theme System',
    lang: 'css',
    code: `/* ============ THEME VARIABLES ============ */
:root {
  --bg: #f4f6fb;
  --surface: #ffffff;
  --text: #1a1f2e;
  --primary: #2563eb;
  --accent: #10b981;
  --border: #e3e8f0;
  --shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  --radius: 12px;
}

[data-theme="dark"] {
  --bg: #0f1419;
  --surface: #1a1f2e;
  --text: #e8ecf4;
  --primary: #3b82f6;
  --accent: #34d399;
  --border: #2d3348;
}

/* Responsive grid */
.grid { display: grid; gap: 1.5rem; }
.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-3 { grid-template-columns: repeat(3, 1fr); }

@media (max-width: 768px) {
  .grid-2, .grid-3 { grid-template-columns: 1fr; }
}

/* Card */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  box-shadow: var(--shadow);
}

/* Button */
.btn {
  background: var(--primary);
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  transition: all 0.2s;
}
.btn:hover { transform: translateY(-1px); }`
  },
  {
    file: '11-code-js-bmi.png',
    title: 'profile.js — BMI and Calorie Calculations',
    lang: 'javascript',
    code: `// BMI = kg / m^2
function calcBMI(weight, height) {
  if (!weight || !height) return null;
  const h = height / 100;
  return weight / (h * h);
}

function bmiCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#3498db' };
  if (bmi < 25)   return { label: 'Normal',      color: '#2ecc71' };
  if (bmi < 30)   return { label: 'Overweight',  color: '#f39c12' };
  return            { label: 'Obese',       color: '#e74c3c' };
}

// Harris-Benedict formula: BMR (Basal Metabolic Rate)
function calcBMR(gender, weight, height, age) {
  if (!gender || !weight || !height || !age) return null;
  if (gender === 'male') {
    return 88.362 + (13.397 * weight) +
           (4.799 * height) - (5.677 * age);
  }
  return 447.593 + (9.247 * weight) +
         (3.098 * height) - (4.330 * age);
}

// Activity multiplier for total daily energy
function activityFactor(level) {
  const map = {
    sedentary: 1.2, light: 1.375,
    moderate: 1.55, active: 1.725, veryactive: 1.9
  };
  return map[level] || 1.55;
}

// Goal-based calorie adjustment
function goalAdjust(tdee, goal) {
  if (goal === 'lose') return tdee - 500;
  if (goal === 'gain') return tdee + 400;
  return tdee;
}`
  },
  {
    file: '12-code-storage.png',
    title: 'storage.js — localStorage Data Layer',
    lang: 'javascript',
    code: `// Lightweight database layer built on localStorage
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

  // Users
  getUsers() { return this.get(this.KEYS.USERS, []); },
  findUser(email) {
    return this.getUsers().find(u =>
      u.email.toLowerCase() === email.toLowerCase());
  },

  // Session
  setSession(email) {
    this.set(this.KEYS.SESSION, { email, loginAt: Date.now() });
  },
  currentUser() {
    const s = this.getSession();
    return s ? this.findUser(s.email) : null;
  },

  // Per-user food log
  getFoods(email) {
    const all = this.get(this.KEYS.FOODS, {});
    return all[email] || [];
  },
  saveFoods(email, list) {
    const all = this.get(this.KEYS.FOODS, {});
    all[email] = list;
    this.set(this.KEYS.FOODS, all);
  }
};`
  },
  {
    file: '13-code-chart.png',
    title: 'dashboard.html — Chart.js Setup',
    lang: 'javascript',
    code: `// Last 7 days of calorie intake (bar chart)
const last7 = DB.lastNDays(7);
const foodData = DB.getFoods(user.email);
const calPerDay = last7.map(d =>
  foodData.filter(f => f.date === d)
          .reduce((a, f) => a + f.cal, 0)
);

new Chart(document.getElementById('calChart'), {
  type: 'bar',
  data: {
    labels: last7.map(d => d.slice(5)),
    datasets: [{
      label: 'Calories',
      data: calPerDay,
      backgroundColor: '#2563eb',
      borderRadius: 6
    }, {
      label: 'Goal',
      data: last7.map(() => Math.round(target)),
      type: 'line',
      borderColor: '#10b981',
      borderDash: [6, 6],
      pointRadius: 0
    }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});

// Macronutrient distribution (doughnut)
new Chart(document.getElementById('macroChart'), {
  type: 'doughnut',
  data: {
    labels: ['Protein', 'Carbs', 'Fat'],
    datasets: [{
      data: [macroP, macroC, macroF],
      backgroundColor: ['#10b981', '#f39c12', '#9b59b6']
    }]
  },
  options: { plugins: { legend: { position: 'bottom' } } }
});`
  },
  {
    file: '14-code-autocomplete.png',
    title: 'calories.html — Food Autocomplete',
    lang: 'javascript',
    code: `// Suggest foods as the user types
const foodNameInput = document.getElementById('foodName');
const suggBox = document.getElementById('suggestions');

foodNameInput.addEventListener('input', () => {
  const q = foodNameInput.value.toLowerCase().trim();
  if (!q) { suggBox.classList.add('hidden'); return; }

  const matches = FOOD_DB
    .filter(f => f.name.toLowerCase().includes(q))
    .slice(0, 6);

  if (!matches.length) {
    suggBox.classList.add('hidden');
    return;
  }

  suggBox.innerHTML = matches.map(f =>
    \`<div class="autocomplete-item" data-name="\${f.name}">
       \${f.name}
       <small class="text-muted">(\${f.cal} kcal/100g)</small>
     </div>\`
  ).join('');
  suggBox.classList.remove('hidden');
});

// Fill the input when a suggestion is clicked
suggBox.addEventListener('click', (e) => {
  const item = e.target.closest('.autocomplete-item');
  if (!item) return;
  foodNameInput.value = item.dataset.name;
  suggBox.classList.add('hidden');
  updatePreview();
});

// Persist food entry on form submission
document.getElementById('foodForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const food = FOOD_DB.find(f =>
    f.name.toLowerCase() === foodNameInput.value.toLowerCase());
  const factor = grams / 100;
  list.push({
    id: DB.uid(), name: food.name, grams, meal,
    cal: Math.round(food.cal * factor),
    protein: +(food.protein * factor).toFixed(1),
    carbs:   +(food.carbs * factor).toFixed(1),
    fat:     +(food.fat * factor).toFixed(1),
    date: dateInput.value
  });
  DB.saveFoods(user.email, list);
});`
  }
];

const escapeHtml = (s) => s
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

function makePage(snippet) {
  return `<!DOCTYPE html>
<html><head>
<meta charset="UTF-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism-tomorrow.min.css">
<style>
  body {
    margin: 0; padding: 32px;
    background: linear-gradient(135deg, #1e1e2e 0%, #2d2d44 100%);
    font-family: 'Segoe UI', Tahoma, sans-serif;
  }
  .window {
    max-width: 1000px; margin: 0 auto;
    background: #282a36; border-radius: 12px; overflow: hidden;
    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
  }
  .titlebar {
    background: #21222c; padding: 12px 16px;
    display: flex; align-items: center; gap: 12px;
    border-bottom: 1px solid #44475a;
  }
  .dots { display: flex; gap: 6px; }
  .dot { width: 12px; height: 12px; border-radius: 50%; }
  .dot.red { background: #ff5f56; }
  .dot.yellow { background: #ffbd2e; }
  .dot.green { background: #27c93f; }
  .title {
    color: #f8f8f2; font-size: 13px; font-weight: 500;
    font-family: 'Consolas', monospace;
  }
  pre {
    margin: 0 !important; padding: 20px 24px !important;
    font-size: 13px !important; line-height: 1.55 !important;
    background: #282a36 !important; max-height: none !important;
  }
  code { font-family: 'Consolas', 'Courier New', monospace !important; }
</style>
</head><body>
<div class="window">
  <div class="titlebar">
    <div class="dots"><span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span></div>
    <div class="title">${escapeHtml(snippet.title)}</div>
  </div>
  <pre><code class="language-${snippet.lang}">${escapeHtml(snippet.code)}</code></pre>
</div>
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/prism.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/prism-markup.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/prism-css.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/prism-javascript.min.js"></script>
<script>window.addEventListener('load', () => { Prism.highlightAll(); window.__prismDone = true; });</script>
</body></html>`;
}

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    defaultViewport: { width: 1100, height: 800 },
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();

  for (const s of snippets) {
    const html = makePage(s);
    const tmpPath = path.join(__dirname, '_tmp.html');
    fs.writeFileSync(tmpPath, html);
    await page.goto('file:///' + tmpPath.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => window.__prismDone === true, { timeout: 5000 });
    await new Promise(r => setTimeout(r, 300));
    const out = path.join(OUT, s.file);
    await page.screenshot({ path: out, fullPage: true });
    console.log('✓', s.file);
  }

  fs.unlinkSync(path.join(__dirname, '_tmp.html'));
  await browser.close();
  console.log('✓ Code screenshots done.');
})();
