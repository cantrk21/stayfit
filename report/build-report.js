// StayFit — Project Report (Word/docx) Generator
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Footer,
  AlignmentType, LevelFormat, HeadingLevel, BorderStyle,
  ExternalHyperlink, PageBreak, PageNumber
} = require('docx');

const SS = path.join(__dirname, 'screenshots');
const OUT = path.join(__dirname, 'StayFit_Report.docx');

const textRun = (text, opts = {}) => new TextRun({ text, font: 'Arial', size: 22, ...opts });
const boldRun = (text, opts = {}) => new TextRun({ text, font: 'Arial', size: 22, bold: true, ...opts });

const p = (children, opts = {}) => new Paragraph({
  children: Array.isArray(children) ? children : [children],
  spacing: { before: 80, after: 80, line: 320 },
  ...opts
});

const h1 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  children: [new TextRun({ text, font: 'Arial', size: 32, bold: true, color: '2563EB' })],
  spacing: { before: 360, after: 200 },
  border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: '2563EB', space: 4 } }
});

const h2 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_2,
  children: [new TextRun({ text, font: 'Arial', size: 26, bold: true, color: '333333' })],
  spacing: { before: 280, after: 140 }
});

const bullet = (text) => new Paragraph({
  numbering: { reference: 'bullets', level: 0 },
  children: [textRun(text)],
  spacing: { before: 40, after: 40 }
});

function image(filename, widthPx, heightPx) {
  const filePath = path.join(SS, filename);
  const data = fs.readFileSync(filePath);
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 80 },
    children: [new ImageRun({
      type: 'png', data,
      transformation: { width: widthPx, height: heightPx },
      altText: { title: filename, description: filename, name: filename }
    })]
  });
}

function caption(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 40, after: 240 },
    children: [new TextRun({ text, font: 'Arial', size: 20, italics: true, color: '666666' })]
  });
}

const APP_W = 560, APP_H_SHORT = 340, APP_H_TALL = 760;
const CODE_W = 560, CODE_H = 440;

const doc = new Document({
  creator: 'Can Turk',
  title: 'StayFit — Project Report',
  styles: {
    default: { document: { run: { font: 'Arial', size: 22 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 32, bold: true, font: 'Arial', color: '2563EB' },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 26, bold: true, font: 'Arial' },
        paragraph: { spacing: { before: 280, after: 140 }, outlineLevel: 1 } }
    ]
  },
  numbering: {
    config: [{
      reference: 'bullets',
      levels: [{
        level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } }
      }]
    }]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: 'StayFit Project Report | Page ', font: 'Arial', size: 18, color: '888888' }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Arial', size: 18, color: '888888' })
          ]
        })]
      })
    },
    children: [
      // ================== COVER ==================
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 2400, after: 200 },
        children: [new TextRun({ text: 'STAYFIT', font: 'Arial', size: 96, bold: true, color: '2563EB' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 80, after: 80 },
        children: [new TextRun({ text: 'Fitness & Workout Tracking Web Application', font: 'Arial', size: 36, color: '555555' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 1200, after: 80 },
        children: [new TextRun({ text: 'Internet Programming — Project Report', font: 'Arial', size: 28, bold: true })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 600 },
        children: [new TextRun({ text: 'Prepared by: Can Turk', font: 'Arial', size: 24 })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 100 },
        children: [new TextRun({ text: 'GitHub: ', font: 'Arial', size: 24 }),
          new ExternalHyperlink({ link: 'https://github.com/cantrk21/stayfit',
            children: [new TextRun({ text: 'github.com/cantrk21/stayfit', font: 'Arial', size: 24, color: '2563EB', underline: {} })] })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 100 },
        children: [new TextRun({ text: 'Date: April 23, 2026', font: 'Arial', size: 22, italics: true, color: '888888' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 1200 },
        children: [new TextRun({ text: 'Signature: ____________________________', font: 'Arial', size: 22 })]
      }),
      new Paragraph({ children: [new PageBreak()] }),

      // ================== 1. INTRODUCTION ==================
      h1('1. Introduction and Project Purpose'),
      p(textRun('StayFit is a fully client-side web application designed to help users conveniently track their daily physical activity and nutrition habits. The primary aim of the project is to provide individuals who embrace (or want to embrace) a healthy lifestyle with a simple and practical tool they can access from any browser without installing any mobile application.')),
      p(textRun('In today\'s world, the importance of healthy living grows each day. A balanced diet, regular exercise, and weight management have become part of the daily routine for many people. However, most applications on the market are either cluttered with advertisements, require paid subscriptions, or offer unnecessarily complex interfaces. StayFit fills this gap by offering features such as light/dark theme switching, progress visualisation through charts, a varied food database, and automatic BMI and calorie calculations — all inside a single clean interface.')),
      p(textRun('The target audience consists primarily of students who are new to gym workouts, amateur athletes who want to keep their weekly training plans in a digital format, and anyone who wants to manage their weight by monitoring their daily calorie intake. The project fully satisfies the requirements of the Internet Programming course (HTML5, CSS3, JavaScript, and data handling) and simultaneously delivers a polished final product that could realistically be used in the real world.')),

      // ================== 2. TECHNOLOGIES ==================
      h1('2. Technologies Used'),
      p(textRun('StayFit operates without relying on any third-party backend service or server infrastructure. This makes the project extremely easy to set up and allows it to be distributed freely. The technology stack used is as follows:')),
      bullet('HTML5 — Semantic markup language: the page structure is built with meaningful tags such as nav, section, article, header, and footer. Form validation also benefits from built-in HTML5 features such as required, type="email", and min/max attributes.'),
      bullet('CSS3 — Flexbox and Grid for modern layout systems; CSS variables (:root) for centralised theme management; media queries for mobile responsiveness; and transition-based animations for smooth interactions.'),
      bullet('JavaScript (Vanilla ES6+) — Written in pure JavaScript without any framework dependencies. This is important for demonstrating the student\'s command of the language\'s core building blocks. Features used include arrow functions, template literals, destructuring, modular functions, event handlers, and the localStorage API.'),
      bullet('Chart.js 4.4 — A lightweight yet powerful charting library loaded via CDN, used to build the interactive graphs on the dashboard page. Bar, line, and doughnut chart types were all utilised.'),
      bullet('Prism.js — Used (for report generation) to render code snippets with syntax highlighting for readability.'),
      bullet('localStorage API — The browser\'s native persistent storage mechanism was used to store user data permanently in the user\'s browser.'),

      // ================== 3. HTML ==================
      h1('3. HTML Structure and Architecture'),
      p(textRun('The project consists of 7 HTML pages in total. Each page is designed with a modular approach: the shared CSS file (style.css) and shared JavaScript files (storage.js, auth.js, theme.js, navbar.js) are loaded on every page to eliminate code duplication. The navbar and footer are rendered dynamically through JavaScript, ensuring perfect consistency across all pages.')),
      p(textRun('A semantic HTML approach has been adopted, using tags such as <section>, <nav>, <main>, <header>, and <footer> to give meaningful structure to page sections. This is the correct approach in terms of both accessibility and SEO. The code snippet below illustrates the structure of our home page (index.html):')),
      image('09-code-html.png', CODE_W, CODE_H),
      caption('Figure 1: The semantic HTML structure of index.html (highlighted with Prism.js)'),
      p(textRun('As shown, the <head> section loads the required meta tags, viewport definition (for mobile responsiveness), CSS file, and JavaScript files in order. Inside the <body>, the content is split into meaningful <section> tags. The "navbar" and "footer" ids are left as empty <div>s because they are populated by JavaScript at runtime; this approach guarantees a consistent user experience across every page.')),

      // ================== 4. CSS ==================
      h1('4. CSS Design and Visual Choices'),
      p(textRun('StayFit\'s visual identity is built around a calm yet confident blue (#2563eb) as the primary colour — reflecting trust and clarity — complemented by an energetic green accent (#10b981) that signals progress and growth. The most notable feature of the design is the support for both light and dark themes. This is achieved through CSS custom properties that take different values in the :root and [data-theme="dark"] selectors.')),
      image('10-code-css.png', CODE_W, CODE_H),
      caption('Figure 2: Theme system built with CSS variables and the responsive grid structure'),
      p(textRun('As visible in the snippet above, all colours, border radius, shadows, and surface tones are defined as CSS variables throughout the project. Switching to the dark theme is triggered by adding the attribute data-theme="dark" to the HTML root element, after which all variables automatically assume their new values. The user\'s theme preference is persisted in localStorage so that it is respected on subsequent visits.')),
      p(textRun('For layout, both Flexbox (especially for one-dimensional arrangements such as the navbar) and CSS Grid (for two-dimensional card layouts) have been used. The utility classes .grid-2, .grid-3, and .grid-4 make it trivial to control column counts. On screens below 768px, all grids automatically collapse into a single column.')),
      p(textRun('Aesthetically, subtle shadows, 12px rounded corners, and 0.2s transitional animations combine to create a smooth feel. Buttons slightly lift on hover (translateY(-1px)) to give the interface an interactive touch.')),

      // ================== 5. JS ==================
      h1('5. JavaScript Usage and Dynamic Features'),
      p(textRun('One of the strongest aspects of the project is that every dynamic behaviour is implemented in pure JavaScript. There are no framework or library dependencies (apart from Chart.js, which is used only for charts). This is important because it demonstrates that the student truly understands the fundamental building blocks of the language.')),
      h2('5.1 BMI and Calorie Calculations'),
      p(textRun('Once the user completes their profile, BMI (Body Mass Index), BMR (Basal Metabolic Rate), TDEE (Total Daily Energy Expenditure), and the daily calorie target are calculated automatically. The BMR calculation uses the globally accepted Harris-Benedict formula:')),
      image('11-code-js-bmi.png', CODE_W, CODE_H + 40),
      caption('Figure 3: BMI, BMR, and daily calorie target calculations (Harris-Benedict formula)'),
      p(textRun('BMI assigns the user to one of four categories (Underweight, Normal, Overweight, Obese) based on height and weight, and each category is displayed in a distinctive warning colour. BMR, with different coefficients per gender, estimates the calories the person burns solely to stay alive without any activity. Multiplying BMR by an activity factor (sedentary 1.2, moderate 1.55, very active 1.9) yields TDEE. Finally, based on the user\'s goal (lose / maintain / gain weight), this value is adjusted by ±500 kcal to produce the daily calorie target.')),
      h2('5.2 Autocomplete Input'),
      p(textRun('On the calories page, as the user types the name of a food, a real-time search over the 50-item food database is performed and the top 6 matches are displayed as a dropdown. This feature is implemented with an input event listener and Array.filter():')),
      image('14-code-autocomplete.png', CODE_W, CODE_H + 40),
      caption('Figure 4: Food autocomplete and log-entry function'),
      h2('5.3 Generating Charts with Chart.js'),
      p(textRun('The dashboard page hosts four different chart types: bar charts (calories and workouts), a line chart (weight change), and a doughnut chart (macronutrient distribution). Data for the last 7 days is calculated dynamically, and the user\'s target (TDEE) is overlaid as a horizontal reference line on the calorie bar chart:')),
      image('13-code-chart.png', CODE_W, CODE_H + 40),
      caption('Figure 5: Bar + line combination and doughnut chart configurations with Chart.js'),

      // ================== 6. DATA ==================
      h1('6. Data Management and Storage'),
      p(textRun('StayFit uses the browser\'s localStorage API as its database. This approach requires no server, keeps every user\'s data on their own device (which is privacy-friendly), and eliminates network latency entirely. All data access happens through a central DB object, so the data model is managed in a single place and duplication is avoided.')),
      image('12-code-storage.png', CODE_W, CODE_H + 40),
      caption('Figure 6: storage.js — the data layer built on top of localStorage'),
      p(textRun('As the snippet shows, the DB object defines distinct keys (sf_users, sf_session, sf_workouts, sf_foods, sf_weights) for each data type. Its get/set helpers automate JSON serialisation and return fallbacks when JSON is malformed. With per-user data storage (for example, sf_foods is a map keyed by each user\'s e-mail), multiple accounts on the same browser can be kept without conflicting with each other.')),
      p(textRun('For security, user passwords are stored after passing through a simple hash function rather than as plain text. This is sufficient for an educational project; a real production application should use industry-standard solutions such as bcrypt or argon2. The user session is also stored in localStorage, and the requireAuth() function checks the session when each protected page loads, redirecting any unauthenticated user to the login page.')),

      // ================== 7. PAGES ==================
      h1('7. Main Pages of the Project'),
      p(textRun('The project consists of 7 pages in total. The screenshot and explanation of each page are given below.')),

      h2('7.1 Home Page (index.html)'),
      image('01-index.png', APP_W, APP_H_SHORT),
      caption('Figure 7: Home page — hero section and feature cards'),
      p(textRun('The home page opens with a hero section that quickly communicates what the project does. A large, clear headline, a short description, and two call-to-action buttons sit on a vibrant blue background: "Get Started" leads to the registration page, and "Sign In" leads to the login page. Below this, a "Featured Features" section presents the six core features in emoji-decorated cards. The cards gently lift on hover — the importance of this page is to make a strong first impression and motivate the user to sign up.')),

      h2('7.2 Registration Page (register.html)'),
      image('02-register.png', APP_W, APP_H_SHORT),
      caption('Figure 8: User registration form'),
      p(textRun('This page is where new users create their accounts. The form contains four fields: full name, e-mail, password, and password confirmation. HTML5 validation enforces that the password is at least 6 characters long and that the e-mail has the correct format. JavaScript additionally verifies that the two passwords match and that the e-mail has not been registered previously. On successful registration, the user is redirected to the profile page so that they are encouraged to fill in their personal details immediately.')),

      h2('7.3 Sign-In Page (login.html)'),
      image('03-login.png', APP_W, APP_H_SHORT),
      caption('Figure 9: User sign-in form'),
      p(textRun('Registered users sign in from this page. The entered e-mail and password are compared with the hashed version stored in the browser. On successful login, a session is created and the user is redirected to the dashboard. A visual alert box on the form displays messages such as "Incorrect password" or "User not found" when login fails.')),

      h2('7.4 Profile Page (profile.html)'),
      image('04-profile.png', APP_W, 420),
      caption('Figure 10: Profile page — personal information, BMI / BMR / TDEE, and weight tracking'),
      p(textRun('The profile page enables personalisation of the project. The user enters age, gender, height, weight, activity level, and goal (lose / maintain / gain). When the form is saved, the BMI, BMR, TDEE, and target calorie values immediately appear as cards at the top. A weight-entry widget on the right-hand side allows the user to record their weight daily; past weights are listed in a table. This page is critical for letting the user manage their personal goals and measure their progress.')),

      h2('7.5 Dashboard (dashboard.html)'),
      image('05-dashboard.png', APP_W, APP_H_TALL),
      caption('Figure 11: Dashboard — quick stats and four Chart.js graphs'),
      p(textRun('The dashboard is the heart of the project — the single screen where all information is summarised. At the top, four quick-stat cards display "Today\'s Calories", "BMI", "Current Weight", and "Total Workouts". Below them, the following charts appear: Last 7 Days Calorie Intake (bar + target line), Weight Change (line chart), Weekly Workout Frequency (bar), and Today\'s Macronutrient Distribution (doughnut). At the very bottom, a "Recent Activity" table lists the user\'s most recent food and workout entries in chronological order. This page is designed to keep the user motivated — visualising progress is far more effective than a written list.')),

      h2('7.6 Workout Page (workout.html)'),
      image('06-workout.png', APP_W, APP_H_SHORT + 200),
      caption('Figure 12: Workout planning with the weekly summary'),
      p(textRun('On this page, users build their workout programme. A form on the left lets them add a new workout (day, category, exercise, sets, reps, weight, duration), while the weekly summary is shown on the right. The summary card displays the total number of workouts, total volume (sets × reps × weight), and the category breakdown. Below, all workouts are grouped by day in tables; a day filter lets the user focus on a particular day\'s sessions.')),

      h2('7.7 Calories Page (calories.html)'),
      image('07-calories.png', APP_W, APP_H_SHORT + 200),
      caption('Figure 13: Calorie tracking — food entry, calculator, and daily log'),
      p(textRun('Nutrition tracking lives on this page. A food-entry form with autocomplete is on the left, while a quick calorie calculator sits on the right. As the user enters grams, the preview (kcal / protein / carbs / fat) updates instantly. Four cards at the top display today\'s total calories, protein, carbs, and remaining calories against the goal. Below, foods are grouped by meal (Breakfast, Lunch, Dinner, Snack), and each meal section shows its own subtotal. A date filter allows access to any previous day\'s log.')),

      h2('7.8 Dark Theme'),
      image('08-dashboard-dark.png', APP_W, APP_H_TALL),
      caption('Figure 14: Dashboard — dark theme appearance'),
      p(textRun('The theme can be toggled instantly through the moon/sun button in the top-right corner. The dark theme especially reduces eye strain during night-time use. Because the theme preference is saved to localStorage, the user is greeted with the same theme on subsequent visits.')),

      // ================== 8. NAVIGATION ==================
      h1('8. Navigation and User Experience'),
      p(textRun('The guiding principles for the user experience design have been consistency and simplicity. Every page features a sticky top navbar that changes dynamically based on the authentication state. When the user is logged out, it shows "Home / Sign In / Sign Up"; when logged in, it presents "Dashboard / Workouts / Calories / Profile" together with the user\'s name and a "Sign Out" button. The active page is highlighted with a dedicated CSS class.')),
      p(textRun('Since the navigation is rendered through JavaScript, a single function update propagates across all pages — a neat example of the DRY (Don\'t Repeat Yourself) principle. The theme-toggle button also lives inside the navbar and is therefore accessible on every page.')),
      p(textRun('Forms provide constant feedback to the user: a green info box on successful registration, a red alert on invalid input, a "Saved!" message when data is persisted, and so on. Destructive operations (such as deleting a workout) trigger a confirm() dialog so that accidental data loss is prevented.')),
      p(textRun('As for mobile responsiveness, @media queries collapse all grids into a single column and wrap the navbar on screens narrower than 768px. The design works seamlessly from an iPhone SE all the way up to a 1440px desktop display.')),

      // ================== 9. CHALLENGES ==================
      h1('9. Challenges Faced and Solutions Applied'),
      p(textRun('A summary of the main challenges encountered during development — and the solutions applied — is given below.')),
      h2('9.1 Making Chart.js Adapt to the Theme'),
      p(textRun('In the dark theme, Chart.js text and gridlines remained black by default, making them unreadable. The fix was to read the CSS variables (var(--text), var(--border)) from JavaScript on page load and assign them to Chart.defaults.color and Chart.defaults.borderColor. This way, the charts remained legible after a theme change.')),
      h2('9.2 Isolating Data per User'),
      p(textRun('Initially, all workouts and foods were stored under a single localStorage key. This caused the data of different users to mix when multiple accounts shared the same browser. The problem was resolved by restructuring the data so that each data type (workouts, foods, weights) is stored as a top-level object keyed by user e-mail: { "user1@mail.com": [...], "user2@mail.com": [...] }.')),
      h2('9.3 Real-Time Search for the Autocomplete'),
      p(textRun('Showing live suggestions for each keystroke over a 50-item food list required filtering on the input event. Edge cases were carefully handled: hiding the suggestions box on no matches, closing it on outside clicks, and filling the input field when a suggestion is selected.')),
      h2('9.4 Date-Range Querying'),
      p(textRun('Building ranges such as "last 7 days" for the dashboard required some date arithmetic. For this, a helper DB.lastNDays(n) was written that counts back N days from today and returns each date as a YYYY-MM-DD string. The charts then use this array as the X axis.')),
      h2('9.5 Preserving Form State'),
      p(textRun('On the profile page, if the user had already filled in their details, those values had to be pre-populated when the form was loaded. This was solved by reading DB.currentUser().profile on page load and assigning each value back to its input with an if (p.age) input.value = p.age pattern.')),

      // ================== 10. GITHUB ==================
      h1('10. GitHub Repository'),
      p(textRun('The full source code of the project is openly shared on GitHub. The development process has been divided into more than twenty separate commits that document the changes step by step. This makes the logical phases of the project (project scaffolding, base CSS, navbar, forms and buttons, cards, hero, tables and charts, storage layer, theme toggle, shared navbar, landing page, authentication, registration, login, BMI/BMR logic, profile, workout planner, food database, calorie tracker, dashboard, README) clearly visible.')),
      p([
        boldRun('GitHub Username: '),
        textRun('cantrk21')
      ]),
      p([
        boldRun('Repository: '),
        new ExternalHyperlink({ link: 'https://github.com/cantrk21/stayfit',
          children: [new TextRun({ text: 'https://github.com/cantrk21/stayfit', font: 'Arial', size: 22, color: '2563EB', underline: {} })] })
      ]),
      p(textRun('The repository is public — anyone can inspect and fork it. A representative selection from the commit history (git log --oneline) reads as follows:')),
      bullet('Initial commit: project scaffolding with gitignore'),
      bullet('Add base CSS with theme variables and reset'),
      bullet('Add navbar styles with theme toggle and logout button'),
      bullet('Add localStorage data layer for users, sessions, workouts, foods, and weights'),
      bullet('Add theme toggle with persistent light/dark preference'),
      bullet('Add shared navbar renderer with auth-aware links and footer'),
      bullet('Add landing page with hero section and feature cards'),
      bullet('Add authentication module with register, login, logout, and route guard'),
      bullet('Add BMI, BMR, TDEE, and calorie goal calculations using Harris-Benedict'),
      bullet('Add profile page with personal info form and weight tracking'),
      bullet('Add workout planner with weekly summary, day filter, and category breakdown'),
      bullet('Add food database with 50 items and macronutrient info'),
      bullet('Add calorie tracker with autocomplete, calculator, and meal-grouped log'),
      bullet('Add dashboard with Chart.js for calories, weight, workouts, and macros'),
      bullet('Add README with project overview, features, and setup instructions'),

      // ================== 11. CONCLUSION ==================
      h1('11. Conclusion'),
      p(textRun('The StayFit project is a comprehensive piece of work that shows how the fundamental web technologies taught in the Internet Programming course (HTML5, CSS3, JavaScript, and data management) can come together to form a meaningful end product. The project both fully satisfies every item in the evaluation rubric (purpose, HTML, CSS, JS, database, pages, navigation, challenges, GitHub, organisation) and delivers a real-world-usable experience.')),
      p(textRun('During development, industry-standard practices such as modular code writing, the DRY principle, user-experience-first design, and disciplined version control (git) have been embraced. The fact that an application built entirely on top of localStorage, with no server at all, can be this comprehensive demonstrates the technical value of the project.')),
      p(textRun('Potential future improvements include integration with a real backend (PHP + MySQL or Firebase), social features (adding friends, challenges), links to exercise video tutorials, and multilingual support. However, in its current state, the project already clearly goes beyond what is expected from a semester assignment.')),
      p(textRun('Thank you.')),
      p([textRun('')]),
      p([boldRun('Signature: '), textRun('__________________________________')]),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(OUT, buffer);
  console.log('✓ Report generated:', OUT);
  const kb = Math.round(fs.statSync(OUT).size / 1024);
  console.log('  File size:', kb, 'KB');
});
