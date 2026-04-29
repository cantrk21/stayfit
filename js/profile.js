// ============ PROFILE PAGE LOGIC ============

// BMI = kg / m^2
function calcBMI(weight, height) {
  if (!weight || !height) return null;
  const h = height / 100;
  return weight / (h * h);
}

function bmiCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#3498db' };
  if (bmi < 25) return { label: 'Normal', color: '#2ecc71' };
  if (bmi < 30) return { label: 'Overweight', color: '#f39c12' };
  return { label: 'Obese', color: '#e74c3c' };
}

// Harris-Benedict: BMR
function calcBMR(gender, weight, height, age) {
  if (!gender || !weight || !height || !age) return null;
  if (gender === 'male') {
    return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
  }
  return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
}

// Activity multiplier
function activityFactor(level) {
  const map = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, veryactive: 1.9 };
  return map[level] || 1.55;
}

// Goal-based calorie adjustment
function goalAdjust(tdee, goal) {
  if (goal === 'lose') return tdee - 500;
  if (goal === 'gain') return tdee + 400;
  return tdee;
}

function renderProfileStats(user) {
  const p = user.profile || {};
  const bmi = calcBMI(p.weight, p.height);
  const bmr = calcBMR(p.gender, p.weight, p.height, p.age);
  const tdee = bmr ? bmr * activityFactor(p.activity) : null;
  const target = tdee ? goalAdjust(tdee, p.goal) : null;

  const stats = document.getElementById('stats');
  if (!bmi || !bmr) {
    stats.innerHTML = '<div class="alert alert-info">Complete your profile (height, weight, age, gender) to see calculations.</div>';
    return;
  }

  const cat = bmiCategory(bmi);
  stats.innerHTML = `
    <div class="grid grid-4">
      <div class="stat-card">
        <div class="stat-label">BMI</div>
        <div class="stat-value">${bmi.toFixed(1)}</div>
        <span class="badge" style="background:${cat.color};color:white">${cat.label}</span>
      </div>
      <div class="stat-card">
        <div class="stat-label">BMR</div>
        <div class="stat-value">${Math.round(bmr)}</div>
        <small class="text-muted">kcal/day at rest</small>
      </div>
      <div class="stat-card">
        <div class="stat-label">TDEE</div>
        <div class="stat-value">${Math.round(tdee)}</div>
        <small class="text-muted">daily need</small>
      </div>
      <div class="stat-card">
        <div class="stat-label">Calorie Goal</div>
        <div class="stat-value">${Math.round(target)}</div>
        <small class="text-muted">${p.goal==='lose'?'To lose weight':p.goal==='gain'?'To gain weight':'To maintain'}</small>
      </div>
    </div>
  `;
}
