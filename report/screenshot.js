// Screenshot every page of StayFit
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const BASE = 'http://localhost:5174';
const OUT = path.join(__dirname, 'screenshots');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

async function shot(page, filename) {
  const file = path.join(OUT, filename);
  await page.screenshot({ path: file, fullPage: true });
  console.log('✓', filename);
}

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    defaultViewport: { width: 1440, height: 900 },
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();

  // 1) INDEX
  await page.goto(`${BASE}/index.html`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 400));
  await shot(page, '01-index.png');

  // 2) REGISTER
  await page.goto(`${BASE}/register.html`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 200));
  await shot(page, '02-register.png');

  await page.evaluate(() => {
    localStorage.clear();
    register('John Doe', 'demo@stayfit.com', '123456');
  });

  // 3) LOGIN
  await page.goto(`${BASE}/login.html`, { waitUntil: 'networkidle0' });
  await page.type('#email', 'demo@stayfit.com');
  await page.type('#password', '123456');
  await new Promise(r => setTimeout(r, 200));
  await shot(page, '03-login.png');

  await page.click('button[type="submit"]');
  await new Promise(r => setTimeout(r, 900));

  // 4) PROFILE
  await page.goto(`${BASE}/profile.html`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 300));

  await page.evaluate(() => {
    const email = 'demo@stayfit.com';
    DB.updateUser(email, {
      profile: { age: 24, gender: 'male', height: 178, weight: 75, activity: 'moderate', goal: 'maintain' }
    });

    const weights = [];
    const days = 7;
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const date = d.toISOString().split('T')[0];
      weights.push({ id: 'w'+i, date, kg: 76 - (i * 0.15) });
    }
    DB.saveWeights(email, weights);

    const today = new Date().toISOString().split('T')[0];
    const yesterday = (() => { const d = new Date(); d.setDate(d.getDate()-1); return d.toISOString().split('T')[0]; })();
    const d2 = (() => { const d = new Date(); d.setDate(d.getDate()-2); return d.toISOString().split('T')[0]; })();
    DB.saveWorkouts(email, [
      { id:'x1', day:'Monday', category:'Chest', exercise:'Bench Press', sets:4, reps:10, weight:60, duration:0, date: today },
      { id:'x2', day:'Monday', category:'Chest', exercise:'Incline Dumbbell Press', sets:3, reps:12, weight:20, duration:0, date: today },
      { id:'x3', day:'Tuesday', category:'Back', exercise:'Deadlift', sets:4, reps:8, weight:90, duration:0, date: yesterday },
      { id:'x4', day:'Tuesday', category:'Back', exercise:'Pull-Up', sets:3, reps:10, weight:0, duration:0, date: yesterday },
      { id:'x5', day:'Wednesday', category:'Legs', exercise:'Squat', sets:4, reps:10, weight:80, duration:0, date: d2 },
      { id:'x6', day:'Thursday', category:'Cardio', exercise:'Treadmill', sets:1, reps:1, weight:0, duration:30, date: today },
    ]);

    DB.saveFoods(email, [
      { id:'f1', name:'Oatmeal', grams:80, meal:'Breakfast', cal:311, protein:13.5, carbs:52.8, fat:5.5, date: today },
      { id:'f2', name:'Banana', grams:120, meal:'Breakfast', cal:107, protein:1.3, carbs:27.4, fat:0.4, date: today },
      { id:'f3', name:'Egg (boiled)', grams:100, meal:'Breakfast', cal:155, protein:13, carbs:1.1, fat:11, date: today },
      { id:'f4', name:'Chicken Breast (grilled)', grams:200, meal:'Lunch', cal:330, protein:62, carbs:0, fat:7.2, date: today },
      { id:'f5', name:'Rice (cooked)', grams:150, meal:'Lunch', cal:195, protein:4.1, carbs:42, fat:0.5, date: today },
      { id:'f6', name:'Broccoli', grams:100, meal:'Lunch', cal:34, protein:2.8, carbs:6.6, fat:0.4, date: today },
      { id:'f7', name:'Salmon (grilled)', grams:150, meal:'Dinner', cal:312, protein:30, carbs:0, fat:19.5, date: today },
      { id:'f8', name:'Bulgur Pilaf', grams:200, meal:'Dinner', cal:240, protein:8, carbs:50, fat:0.8, date: today },
      { id:'f9', name:'Almonds', grams:25, meal:'Snack', cal:145, protein:5.3, carbs:5.5, fat:12.5, date: today },
    ]);

    const foodsArr = DB.getFoods('demo@stayfit.com');
    for (let i = 1; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const date = d.toISOString().split('T')[0];
      foodsArr.push({ id:'fp'+i, name:'Chicken Breast (grilled)', grams: 150+i*10, meal:'Lunch',
        cal: 247 + i*15, protein: 46, carbs:0, fat:5.4, date });
      foodsArr.push({ id:'fp2'+i, name:'Rice (cooked)', grams: 150, meal:'Dinner',
        cal: 195, protein:4.1, carbs:42, fat:0.5, date });
      foodsArr.push({ id:'fp3'+i, name:'Oatmeal', grams:60, meal:'Breakfast',
        cal: 233, protein:10.1, carbs:39.6, fat:4.1, date });
    }
    DB.saveFoods('demo@stayfit.com', foodsArr);
  });

  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 500));
  await shot(page, '04-profile.png');

  // 5) DASHBOARD
  await page.goto(`${BASE}/dashboard.html`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1200));
  await shot(page, '05-dashboard.png');

  // 6) WORKOUT
  await page.goto(`${BASE}/workout.html`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 500));
  await shot(page, '06-workout.png');

  // 7) CALORIES
  await page.goto(`${BASE}/calories.html`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 500));
  await shot(page, '07-calories.png');

  // 8) DASHBOARD DARK
  await page.evaluate(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('sf_theme', 'dark');
  });
  await page.goto(`${BASE}/dashboard.html`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1200));
  await shot(page, '08-dashboard-dark.png');

  await browser.close();
  console.log('✓ Done.');
})();
