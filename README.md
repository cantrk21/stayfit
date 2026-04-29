# StayFit — Fitness & Workout Tracker

A fully client-side fitness tracking web application built with vanilla HTML, CSS, and JavaScript for the Internet Programming course. Users can register, sign in, plan workouts, track daily nutrition, and visualise their progress with interactive charts.

## Features

- 🔐 **Authentication** — Per-user data storage with secure session handling
- ⚖️ **BMI & Calorie Goals** — Auto-calculated using the Harris-Benedict formula
- 🏋️ **Workout Planner** — Day-by-day exercise tracking (sets / reps / weight)
- 🍎 **Calorie Tracker** — 50-item food database with autocomplete
- 📊 **Dashboard** — Interactive charts powered by Chart.js
- 🌓 **Light / Dark Theme** — Persistent theme preference
- 📱 **Responsive** — Works on mobile and desktop

## Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Flexbox, Grid, CSS variables, theming
- **JavaScript (Vanilla)** — All dynamic behaviour
- **Chart.js** — Charting library (CDN)
- **localStorage** — Persistent client-side storage (no backend)

## Pages

| Page | Description |
|---|---|
| `index.html` | Landing page — feature showcase |
| `register.html` | New user registration |
| `login.html` | User sign-in |
| `profile.html` | Personal info + BMI calculations |
| `dashboard.html` | Overview with 4 charts |
| `workout.html` | Workout planner |
| `calories.html` | Food log + calorie calculator |

## Getting Started

No dependencies. Just clone and open `index.html` in a browser.

```bash
git clone https://github.com/cantrk21/stayfit.git
cd stayfit
# Double-click index.html
```

## Project Structure

```
stayfit/
├── index.html
├── register.html
├── login.html
├── dashboard.html
├── workout.html
├── calories.html
├── profile.html
├── css/
│   └── style.css
├── js/
│   ├── storage.js     # localStorage data layer
│   ├── auth.js        # Authentication
│   ├── theme.js       # Theme toggle
│   ├── navbar.js      # Shared navbar
│   └── profile.js     # BMI/BMR calculations
└── assets/
    └── foods.js       # Food database
```

## Author

- **GitHub:** [@cantrk21](https://github.com/cantrk21)

## License

This project was built for educational purposes.
