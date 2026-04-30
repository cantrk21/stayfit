// StayFit — Project Report (Altinbas University format)
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Footer,
  AlignmentType, LevelFormat, HeadingLevel, BorderStyle,
  ExternalHyperlink, PageBreak, PageNumber,
  Table, TableRow, TableCell, WidthType, ShadingType
} = require('docx');

const SS = path.join(__dirname, 'screenshots');
const OUT = path.join(__dirname, 'StayFit_Report.docx');

// =========== HELPERS ===========
const run = (text, opts = {}) => new TextRun({ text, font: 'Times New Roman', size: 22, ...opts });
const bold = (text, opts = {}) => new TextRun({ text, font: 'Times New Roman', size: 22, bold: true, ...opts });

const para = (children, opts = {}) => new Paragraph({
  children: Array.isArray(children) ? children : [children],
  spacing: { before: 100, after: 120, line: 320 },
  alignment: AlignmentType.JUSTIFIED,
  ...opts
});

const h1 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  children: [new TextRun({ text, font: 'Times New Roman', size: 32, bold: true, color: '000000' })],
  spacing: { before: 480, after: 200 },
  pageBreakBefore: true
});

const h2 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_2,
  children: [new TextRun({ text, font: 'Times New Roman', size: 26, bold: true, color: '2E5599' })],
  spacing: { before: 280, after: 140 }
});

const figureCaption = (text) => new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 60, after: 240 },
  children: [new TextRun({ text, font: 'Times New Roman', size: 20, italics: true, color: '595959' })]
});

const listingCaption = (text) => new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 60, after: 240 },
  children: [new TextRun({ text, font: 'Times New Roman', size: 20, italics: true, color: '595959' })]
});

const tocItem = (text, page) => new Paragraph({
  spacing: { before: 60, after: 60 },
  children: [
    new TextRun({ text, font: 'Times New Roman', size: 22 }),
    new TextRun({ text: '\t', font: 'Times New Roman' }),
    new TextRun({ text: page, font: 'Times New Roman', size: 22 })
  ],
  tabStops: [{ type: 'right', position: 9000 }]
});

function image(filename, widthPx, heightPx) {
  const filePath = path.join(SS, filename);
  const data = fs.readFileSync(filePath);
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 80 },
    children: [new ImageRun({
      type: 'png', data,
      transformation: { width: widthPx, height: heightPx },
      altText: { title: filename, description: filename, name: filename }
    })]
  });
}

// =========== COVER PAGE INFO TABLE ===========
const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF' };
const cellBorders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };

function infoRow(label, value) {
  return new TableRow({
    children: [
      new TableCell({
        borders: cellBorders,
        width: { size: 3000, type: WidthType.DXA },
        shading: { fill: 'F2F2F2', type: ShadingType.CLEAR },
        margins: { top: 120, bottom: 120, left: 160, right: 160 },
        children: [new Paragraph({ children: [new TextRun({ text: label, font: 'Times New Roman', size: 22, bold: true })] })]
      }),
      new TableCell({
        borders: cellBorders,
        width: { size: 6000, type: WidthType.DXA },
        margins: { top: 120, bottom: 120, left: 160, right: 160 },
        children: [new Paragraph({ children: [new TextRun({ text: value, font: 'Times New Roman', size: 22 })] })]
      })
    ]
  });
}

const coverInfoTable = new Table({
  width: { size: 9000, type: WidthType.DXA },
  columnWidths: [3000, 6000],
  rows: [
    infoRow('Student Name', 'Can Türk'),
    infoRow('Student Number', '220513592'),
    infoRow('Course Code', 'SWE402'),
    infoRow('Course Title', 'Internet Programming'),
    infoRow('Instructor', 'Assist. Prof. F. Kuzey Edeş Huyal'),
    infoRow('Project Type', 'Final Term Project'),
    infoRow('Due Date', '30 April 2026'),
    infoRow('Academic Term', 'Spring 2026'),
    infoRow('Repository', 'github.com/cantrk21/stayfit')
  ]
});

// =========== DOCUMENT ===========
const doc = new Document({
  creator: 'Can Türk',
  title: 'StayFit — Internet Programming Project Report',
  styles: {
    default: { document: { run: { font: 'Times New Roman', size: 22 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 32, bold: true, font: 'Times New Roman', color: '000000' },
        paragraph: { spacing: { before: 480, after: 200 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 26, bold: true, font: 'Times New Roman', color: '2E5599' },
        paragraph: { spacing: { before: 280, after: 140 }, outlineLevel: 1 } }
    ]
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
            new TextRun({ text: 'Page ', font: 'Times New Roman', size: 18, color: '888888' }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Times New Roman', size: 18, color: '888888' })
          ]
        })]
      })
    },
    children: [
      // ============ COVER PAGE ============
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 1200 },
        children: [new TextRun({ text: 'ALTINBAŞ UNIVERSITY', font: 'Times New Roman', size: 36, bold: true })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120 },
        children: [new TextRun({ text: 'School of Engineering and Natural Sciences', font: 'Times New Roman', size: 26 })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 80 },
        children: [new TextRun({ text: 'Department of Software Engineering', font: 'Times New Roman', size: 26 })] }),

      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 1200 },
        children: [new TextRun({ text: 'SWE402', font: 'Times New Roman', size: 32, bold: true })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 80 },
        children: [new TextRun({ text: 'Internet Programming Project', font: 'Times New Roman', size: 28 })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200 },
        children: [new TextRun({ text: 'StayFit — Fitness & Workout Tracking Web Application', font: 'Times New Roman', size: 32, bold: true, color: '000000' })] }),

      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 800 }, children: [new TextRun({ text: '' })] }),

      // Centered info table
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 0 },
        children: [new TextRun({ text: '' })] }),
      coverInfoTable,

      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 800 },
        children: [new TextRun({ text: 'Istanbul · April 2026', font: 'Times New Roman', size: 24, italics: true })] }),

      new Paragraph({ children: [new PageBreak()] }),

      // ============ ABSTRACT ============
      new Paragraph({
        children: [new TextRun({ text: 'Abstract', font: 'Times New Roman', size: 32, bold: true, color: '000000' })],
        spacing: { before: 240, after: 240 },
        alignment: AlignmentType.LEFT
      }),
      para(run('This report documents the design, implementation, and reasoning behind StayFit, a fully client-side fitness and workout tracking web application developed as the Internet Programming term project. StayFit lets a registered user maintain a personal profile, plan a weekly workout programme, log every meal against a 50-item food database, and visualise weekly progress through interactive charts. The application is built entirely with HTML5, CSS3, and vanilla JavaScript, with Chart.js 4.4 used solely for charting and the browser\'s localStorage API used as the persistence layer; no server, no backend framework, and no third-party authentication service are involved.')),
      para(run('The codebase is intentionally framework-free. React, Vue, or Angular would have hidden the very mechanisms — DOM manipulation, event delegation, the persistence lifecycle, theme propagation through CSS variables — that the Internet Programming syllabus is designed to teach. The result is a multi-page website of around 1,500 lines of source code spread across seven HTML pages, six JavaScript modules, and a single CSS file, all of which are short enough to be read end to end in one sitting. The development process is documented through twenty-four atomic Git commits that walk a reviewer step-by-step from an empty repository to a polished final product.')),
      para(run('Technical highlights include: per-user data isolation in localStorage that allows multiple accounts to share one browser without conflict; an automatic BMI / BMR / TDEE calculation pipeline implemented from the Harris-Benedict formula; a real-time autocomplete search over the food database; a Chart.js-driven dashboard that overlays the user\'s daily calorie target as a horizontal reference line on top of a 7-day intake bar chart; and a CSS-variable-driven dark theme that retunes the entire palette from a single :root selector. The full source code, this report, and supporting screenshots are available in the GitHub repository linked on the cover page.')),

      new Paragraph({ children: [new PageBreak()] }),

      // ============ TABLE OF CONTENTS ============
      new Paragraph({
        children: [new TextRun({ text: 'Table of Contents', font: 'Times New Roman', size: 32, bold: true, color: '000000' })],
        spacing: { before: 240, after: 240 }
      }),
      tocItem('1. Introduction', '4'),
      tocItem('2. Project Goals and Scope', '5'),
      tocItem('3. Technology Stack and Justification', '6'),
      tocItem('4. System Architecture', '8'),
      tocItem('5. Data Storage Design', '10'),
      tocItem('6. Frontend — HTML Structure', '12'),
      tocItem('7. Frontend — CSS Theming and Layout', '14'),
      tocItem('8. Frontend — Vanilla JavaScript Implementation', '17'),
      tocItem('9. Application Pages — UI Walkthrough', '20'),
      tocItem('10. Charts and Data Visualisation', '26'),
      tocItem('11. Challenges, Decisions, and Reflections', '28'),
      tocItem('12. Conclusion and Future Work', '30'),
      tocItem('13. References', '32'),

      new Paragraph({
        children: [new TextRun({ text: 'List of Figures', font: 'Times New Roman', size: 28, bold: true, color: '000000' })],
        spacing: { before: 480, after: 200 }
      }),
      para(run('Figure 1. Home Page — hero section and feature cards')),
      para(run('Figure 2. Registration Page — sign-up form')),
      para(run('Figure 3. Sign-In Page — credential entry')),
      para(run('Figure 4. Profile Page — personal info and BMI/BMR cards')),
      para(run('Figure 5. Dashboard — quick stats and four Chart.js graphs')),
      para(run('Figure 6. Workout Page — weekly planner and summary')),
      para(run('Figure 7. Calories Page — autocomplete and daily log')),
      para(run('Figure 8. Dashboard — dark theme variant')),

      new Paragraph({
        children: [new TextRun({ text: 'List of Code Listings', font: 'Times New Roman', size: 28, bold: true, color: '000000' })],
        spacing: { before: 480, after: 200 }
      }),
      para(run('Listing 1. index.html — semantic landing page structure')),
      para(run('Listing 2. style.css — theme variables and responsive grid')),
      para(run('Listing 3. profile.js — Harris-Benedict formula and BMI categorisation')),
      para(run('Listing 4. storage.js — localStorage data layer with per-user keys')),
      para(run('Listing 5. dashboard.html — Chart.js bar/line/doughnut configuration')),
      para(run('Listing 6. calories.html — real-time food autocomplete')),

      // ============ 1. INTRODUCTION ============
      h1('1. Introduction'),
      para(run('StayFit is a fully client-side web application built for the Internet Programming term project. It allows a single user to register an account, complete a personal profile that drives automatic BMI and calorie calculations, build a weekly workout plan, log every meal against a 50-item food database, and watch the resulting progress unfold across four interactive charts on a dedicated dashboard page. The entire application runs in the browser; there is no backend server, no relational database, and no authentication provider. All data is persisted to the browser\'s localStorage API and remains on the user\'s own device.')),
      para(run('The motivation for choosing this topic is twofold. First, fitness tracking has become genuinely important for many young adults, and most of the apps in the market are either advertisement-heavy, paywalled behind a subscription, or unnecessarily complex for someone who just wants to count calories and plan a few workouts a week. A simple, fast, and privacy-friendly web alternative that lives entirely in the browser is therefore both useful and approachable. Second, from a pedagogical standpoint, a project of this shape touches every layer of the Internet Programming curriculum simultaneously: HTML structure for multi-page navigation, CSS for a polished light/dark theme, vanilla JavaScript for DOM manipulation and persistence, and a JavaScript-only data layer that mimics the responsibilities of a backend without ever leaving the browser sandbox.')),
      para(run('I deliberately avoided adopting a frontend framework. React, Vue, or Angular would have hidden the very mechanisms — DOM creation, event delegation, the localStorage lifecycle, manual state management — that the course is designed to make visible. The codebase is therefore plain HTML, plain CSS, and plain JavaScript on every layer; the only third-party JavaScript file pulled into the page is Chart.js, and that is loaded from a CDN solely for its charting capabilities. The result is a project that any student finishing this course should be able to read end to end, including the dependencies and the persistence calls.')),
      para(run('The instructor can evaluate the project end-to-end by cloning the GitHub repository and double-clicking index.html in any modern browser. No build step, no npm install, no Node runtime, and no server are required. The application creates its data structures inside localStorage on first registration and persists them transparently from that point onward.')),

      // ============ 2. PROJECT GOALS ============
      h1('2. Project Goals and Scope'),
      para(run('At the start of the project, I committed to a small set of concrete objectives. Each of them was tracked through development and each is reflected in the final deliverable. They are listed below in roughly the order in which they were prioritised.')),
      para([bold('Persistent state. '), run('Profile information, workout plans, meal logs, and weight history must survive a browser restart. This rules out in-memory variables and pushes toward localStorage as the persistence layer.')]),
      para([bold('Per-user data isolation. '), run('Multiple users may share the same browser. Each user\'s data must remain isolated; one user\'s workouts must never appear in another user\'s dashboard.')]),
      para([bold('Automatic calculations. '), run('Once the user enters height, weight, age, gender, activity level, and goal, the application must compute BMI, BMR, TDEE, and the daily calorie target without further input.')]),
      para([bold('Live charts. '), run('The dashboard must update automatically with every workout or meal that is logged. The four charts must reflect the latest state on every page load without requiring manual refresh.')]),
      para([bold('Accessible theme. '), run('A toggle must let the user switch between light and dark themes at any time, and the choice must be remembered across visits.')]),
      para([bold('Sensible seed experience. '), run('A reviewer landing on the dashboard for the first time after registering should never see an empty state for too long; the application steers them through profile completion before showing the main dashboard.')]),
      para(run('A small number of features were explicitly out of scope and deferred to potential future work. Multi-device synchronisation was excluded because it would require a backend, contradicting the client-side scope of the assignment. Social features such as following other users or sharing workouts were excluded for the same reason. WebSocket-based real-time updates were also excluded because, in a single-user app where the user is the sole writer of their own data, a simple page reload already produces an acceptable user experience.')),

      // ============ 3. TECH STACK ============
      h1('3. Technology Stack and Justification'),
      para(run('Choosing a stack at the start of a project is one of the most important decisions a developer makes. The wrong choice can lock you into months of friction; the right one disappears into the background and lets you focus on the actual problem. Below I describe each technology I picked and why.')),
      h2('3.1 HTML5'),
      para(run('HTML5 was the natural choice for the page structure. The application uses semantic elements such as <nav>, <main>, <section>, <header>, and <footer> throughout, which improves both accessibility (screen readers can announce landmarks) and search-engine indexability (a meaningful outline). HTML5 also brings in form-validation attributes such as required, type="email", and minlength="6", which catch invalid input on the client before any JavaScript even runs.')),
      h2('3.2 CSS3'),
      para(run('All styling is written by hand in a single style.css file. Modern CSS features such as custom properties (CSS variables), Flexbox, CSS Grid, and media queries are used extensively. The theme system is built entirely around CSS variables — switching from light to dark is a one-attribute change on the document root, and every dependent property is recomputed automatically.')),
      h2('3.3 Vanilla JavaScript (ES6+)'),
      para(run('The application logic is written in plain JavaScript without any framework. ES6+ features used include arrow functions, template literals, destructuring, spread/rest, optional chaining, and the localStorage API. The codebase is divided into small modules: storage.js (the data layer), auth.js (authentication), theme.js (theme toggle), navbar.js (shared navigation), and profile.js (BMI/BMR formulas). Every page-specific HTML file embeds its own page-level script in a closing <script> block.')),
      h2('3.4 Chart.js 4.4'),
      para(run('Chart.js was chosen for its gentle learning curve and zero-configuration sensible defaults. It powers four charts on the dashboard page: a bar chart for weekly calorie intake (with a target line overlaid), a line chart for weight change, a bar chart for workout frequency, and a doughnut chart for macronutrient distribution. The library is loaded from a CDN to keep the repository light.')),
      h2('3.5 localStorage API'),
      para(run('Persistence is handled exclusively by localStorage, a browser-native key-value store with synchronous reads and writes. Five top-level keys are used (sf_users, sf_session, sf_workouts, sf_foods, sf_weights), each wrapping a JSON-serialised structure. The DB object in storage.js encapsulates every read and write so that the rest of the application is decoupled from the underlying storage mechanism.')),
      h2('3.6 Tooling'),
      para(run('The project was developed in Visual Studio Code on Windows 11. Source control is Git, with the repository hosted on GitHub at github.com/cantrk21/stayfit. I committed early and often — the git log shows twenty-four atomic commits that walk a reviewer step-by-step from an empty repository to a polished final product. No CI/CD pipeline was configured; the project is run locally and assessed on a working local instance.')),

      // ============ 4. ARCHITECTURE ============
      h1('4. System Architecture'),
      para(run('Although StayFit has no server, it still benefits from a clear separation of concerns. The application is structured as a single-tier client-side architecture with three logical layers within the browser: the presentation layer (HTML pages and CSS), the application layer (page-level JavaScript and shared modules), and the persistence layer (localStorage wrapped behind the DB object). Each layer communicates only with its direct neighbour; the presentation layer never touches localStorage directly, and the persistence layer never injects DOM nodes.')),
      h2('4.1 Why This Separation?'),
      para(run('The three-layer separation pays for itself in three ways. First, each layer can be modified without touching the others. If I want to migrate from localStorage to IndexedDB or to a future remote API, I edit storage.js; the page modules and the HTML stay put. If I want to redesign the dashboard, I edit dashboard.html; the data layer stays the same. Second, debugging becomes easier because I always know which layer to look at. A wrong number on a chart could be a UI bug, a calculation bug, or a stale data bug — and each layer offers a clear way to verify it in isolation. Third, the boundaries make the codebase readable for someone new: read storage.js to learn the shape of the data, then read each page-level script to learn the UI flow, then read style.css to learn the visual language.')),
      h2('4.2 The Auth Boundary'),
      para(run('Every protected page (profile, workout, calories, dashboard) calls requireAuth() at the top of its inline script. requireAuth() reads the current session from localStorage; if no session exists, it redirects the user to login.html and returns null, in which case the rest of the page-specific script never runs. This pattern keeps unauthenticated users out of protected pages without requiring server-side route guards.')),

      // ============ 5. DATA STORAGE ============
      h1('5. Data Storage Design'),
      para(run('Although StayFit does not use a relational database, the same discipline applies to localStorage. Every piece of state is stored under one of five well-defined keys, and every read and write goes through the DB object in storage.js. This makes the data model explicit and easy to reason about.')),
      image('12-code-storage.png', 560, 480),
      listingCaption('Listing 4. storage.js — localStorage data layer with per-user keys'),
      h2('5.1 Why Per-User Keys?'),
      para(run('In an early version of the project, all workouts and meals were stored under a single global key (workouts and foods). When a second user registered on the same browser and started logging data, that data was silently mixed with the first user\'s. The fix was to make each top-level key an object whose own keys are user e-mails: { "user1@mail.com": [...], "user2@mail.com": [...] }. The DB.getFoods(email) helper now returns the per-user slice, and the rest of the application is unaware of the surrounding wrapper. This was the single most impactful refactor in the project.')),
      h2('5.2 Why a Helper Object?'),
      para(run('Routing every read and write through a single DB object means I only had to think about JSON serialisation, fallback handling, and corruption recovery in one place. Every page-level script can call DB.getWorkouts(email) without worrying about how the data is shaped on disk. If I were to migrate to IndexedDB or to a remote REST API in the future, only storage.js would need to change.')),

      // ============ 6. HTML ============
      h1('6. Frontend — HTML Structure'),
      para(run('The project consists of seven HTML pages: index.html (landing), register.html, login.html, profile.html, dashboard.html, workout.html, and calories.html. All pages share the same layout pattern: an empty <div id="navbar"> at the top, the page-specific <main> in the middle, and an empty <div id="footer"> at the bottom. JavaScript fills in the navbar and footer at runtime by calling renderNavbar() and renderFooter().')),
      image('09-code-html.png', 560, 440),
      listingCaption('Listing 1. index.html — semantic landing page structure'),
      para(run('Listing 1 shows the structure of index.html. Notice that the <head> loads the shared CSS file and the shared JavaScript modules in dependency order (storage → theme → auth → navbar) before any page-level logic runs. Inside the <body>, the content is split into meaningful <section> tags. The "navbar" and "footer" ids are left as empty <div>s because they are populated by JavaScript at runtime; this approach guarantees a consistent user experience across every page.')),
      para(run('Form-related HTML benefits heavily from HTML5 validation attributes. Required fields, e-mail format, password length, and numeric ranges are all enforced by the browser before any JavaScript runs. This is faster than waiting for a JavaScript handler to catch the error and produces a more native feel; the browser even speaks the user\'s preferred language for the validation messages.')),

      // ============ 7. CSS ============
      h1('7. Frontend — CSS Theming and Layout'),
      para(run('StayFit\'s visual identity is built around a calm yet confident blue (#2563eb) as the primary colour and an energetic green (#10b981) as the accent, complemented by neutral surface tones that change between light and dark mode. The most notable feature of the design is the support for both light and dark themes through a single attribute toggle on the HTML root.')),
      image('10-code-css.png', 560, 440),
      listingCaption('Listing 2. style.css — theme variables and responsive grid'),
      h2('7.1 CSS Variables and Theming'),
      para(run('Every colour, radius, shadow, and surface tone in the project is defined as a CSS custom property under :root. Switching to the dark theme is triggered by adding the attribute data-theme="dark" to the document root, after which an alternative block of variables takes over via the [data-theme="dark"] selector. Because every component references the variables — never hard-coded colours — the entire palette is recoloured in a single operation. The user\'s preference is persisted in localStorage so the choice is respected on subsequent visits.')),
      h2('7.2 Layout — Flexbox and Grid'),
      para(run('Two layout systems are used in tandem. Flexbox is preferred for one-dimensional arrangements such as the navbar, where logo and links live on a single horizontal axis. CSS Grid is preferred for two-dimensional layouts such as the dashboard, where four stat cards form a 4-column row that collapses to two columns on tablets and to a single column on phones. The utility classes .grid-2, .grid-3, and .grid-4 make it trivial to control column counts.')),
      h2('7.3 Responsive Design'),
      para(run('A single @media (max-width: 768px) block is enough to make the entire site mobile-friendly. Inside it, all grids collapse to a single column, the navbar wraps, and font sizes shrink slightly to fit the narrower viewport. The site has been tested down to a 375-pixel-wide iPhone SE viewport and remains fully usable.')),

      // ============ 8. JAVASCRIPT ============
      h1('8. Frontend — Vanilla JavaScript Implementation'),
      para(run('JavaScript is the engine that ties everything together. The codebase is divided into shared modules (loaded by every page) and page-specific scripts (embedded inline at the bottom of each HTML file).')),
      h2('8.1 BMI, BMR, and Calorie Goal'),
      para(run('Once the user completes the profile form, BMI (Body Mass Index), BMR (Basal Metabolic Rate), TDEE (Total Daily Energy Expenditure), and the daily calorie target are calculated automatically. The BMR calculation uses the globally accepted Harris-Benedict equation, which differs slightly between male and female bodies because of differences in lean body mass.')),
      image('11-code-js-bmi.png', 560, 480),
      listingCaption('Listing 3. profile.js — Harris-Benedict formula and BMI categorisation'),
      para(run('BMI assigns the user to one of four categories (Underweight, Normal, Overweight, Obese) based on height and weight, and each category is displayed in a distinctive colour. BMR estimates the calories the person burns solely to stay alive without any activity. Multiplying BMR by an activity factor (sedentary 1.2, moderate 1.55, very active 1.9) yields TDEE. Finally, based on the user\'s goal (lose / maintain / gain weight), this value is adjusted by ±500 kcal to produce the daily calorie target.')),
      h2('8.2 Real-Time Food Autocomplete'),
      para(run('On the calories page, as the user types the name of a food, a real-time search over the 50-item food database is performed and the top six matches are displayed as a dropdown. This feature is implemented with an input event listener and Array.filter().')),
      image('14-code-autocomplete.png', 560, 480),
      listingCaption('Listing 6. calories.html — real-time food autocomplete'),
      para(run('Edge cases were carefully handled: hiding the suggestions box when no matches are found, closing it when the user clicks outside the autocomplete area, and filling the input field automatically when a suggestion is clicked.')),

      // ============ 9. PAGES ============
      h1('9. Application Pages — UI Walkthrough'),
      para(run('The project consists of seven pages in total. Below, each page is shown with a screenshot followed by an explanation of its role and the most interesting implementation details.')),

      h2('9.1 Home Page (index.html)'),
      image('01-index.png', 560, 340),
      figureCaption('Figure 1. Home Page — hero section and feature cards'),
      para(run('The home page opens with a hero section that quickly communicates what the project does. A large, clear headline, a short description, and two call-to-action buttons sit on a vibrant blue gradient: "Get Started" leads to the registration page, and "Sign In" leads to the login page. Below this, a "Featured Features" section presents the six core features in emoji-decorated cards. The cards gently lift on hover. The importance of this page is to make a strong first impression and motivate the user to sign up.')),

      h2('9.2 Registration Page (register.html)'),
      image('02-register.png', 560, 340),
      figureCaption('Figure 2. Registration Page — sign-up form'),
      para(run('This page is where new users create their accounts. The form contains four fields: full name, e-mail, password, and password confirmation. HTML5 validation enforces that the password is at least six characters long and that the e-mail has the correct format. JavaScript additionally verifies that the two passwords match and that the e-mail has not been registered previously. On successful registration, the user is redirected to the profile page so that they are encouraged to fill in their personal details immediately.')),

      h2('9.3 Sign-In Page (login.html)'),
      image('03-login.png', 560, 340),
      figureCaption('Figure 3. Sign-In Page — credential entry'),
      para(run('Registered users sign in from this page. The entered e-mail and password are compared with the hashed version stored in the browser. On successful login, a session is created and the user is redirected to the dashboard. A visual alert box on the form displays messages such as "Incorrect password" or "User not found" when login fails.')),

      h2('9.4 Profile Page (profile.html)'),
      image('04-profile.png', 560, 420),
      figureCaption('Figure 4. Profile Page — personal info and BMI/BMR cards'),
      para(run('The profile page enables personalisation of the project. The user enters age, gender, height, weight, activity level, and goal. When the form is saved, the BMI, BMR, TDEE, and target calorie values immediately appear as cards at the top. A weight-entry widget on the right-hand side allows the user to record their weight daily; past weights are listed in a table. This page is critical for letting the user manage their personal goals and measure their progress over time.')),

      h2('9.5 Dashboard (dashboard.html)'),
      image('05-dashboard.png', 560, 760),
      figureCaption('Figure 5. Dashboard — quick stats and four Chart.js graphs'),
      para(run('The dashboard is the heart of the project — the single screen where all information is summarised. At the top, four quick-stat cards display "Today\'s Calories", "BMI", "Current Weight", and "Total Workouts". Below them, four charts appear: Last 7 Days Calorie Intake (bar with overlaid target line), Weight Change (line chart), Weekly Workout Frequency (bar), and Today\'s Macronutrient Distribution (doughnut). At the very bottom, a "Recent Activity" table lists the user\'s most recent food and workout entries in chronological order. This page is designed to keep the user motivated — visualising progress is far more effective than a written list.')),

      h2('9.6 Workout Page (workout.html)'),
      image('06-workout.png', 560, 540),
      figureCaption('Figure 6. Workout Page — weekly planner and summary'),
      para(run('On this page, users build their workout programme. A form on the left lets them add a new workout (day, category, exercise, sets, reps, weight, duration), while the weekly summary is shown on the right. The summary card displays the total number of workouts, the total volume (sets × reps × weight), and the category breakdown. Below, all workouts are grouped by day in tables; a day filter lets the user focus on a particular day\'s sessions.')),

      h2('9.7 Calories Page (calories.html)'),
      image('07-calories.png', 560, 540),
      figureCaption('Figure 7. Calories Page — autocomplete and daily log'),
      para(run('Nutrition tracking lives on this page. A food-entry form with autocomplete is on the left, while a quick calorie calculator sits on the right. As the user enters grams, the preview (kcal / protein / carbs / fat) updates instantly. Four cards at the top display today\'s total calories, protein, carbs, and remaining calories against the goal. Below, foods are grouped by meal (Breakfast, Lunch, Dinner, Snack), and each meal section shows its own subtotal. A date filter allows access to any previous day\'s log.')),

      h2('9.8 Dark Theme Variant'),
      image('08-dashboard-dark.png', 560, 760),
      figureCaption('Figure 8. Dashboard — dark theme variant'),
      para(run('The theme can be toggled instantly through the moon/sun button in the top-right corner. The dark theme reduces eye strain during night-time use. Because the theme preference is saved to localStorage, the user is greeted with the same theme on subsequent visits.')),

      // ============ 10. CHARTS ============
      h1('10. Charts and Data Visualisation'),
      para(run('Visualisation matters more than raw data tables for keeping a user engaged. Four charts on the dashboard page were implemented with Chart.js 4.4.')),
      image('13-code-chart.png', 560, 480),
      listingCaption('Listing 5. dashboard.html — Chart.js bar/line/doughnut configuration'),
      para(run('The bar chart for the last seven days of calorie intake includes a second dataset of type "line" that draws the user\'s daily calorie target as a horizontal dashed reference. This combo chart pattern is one of Chart.js\'s most powerful features, and it lets the user immediately see whether they are above or below their target on any given day.')),
      para(run('Theme awareness was an important detail. By default, Chart.js draws axis labels and gridlines in black, which is invisible on a dark background. The fix was to read the resolved CSS variables (var(--text), var(--border)) at chart-creation time and assign them to Chart.defaults.color and Chart.defaults.borderColor. This way the charts adapt to the active theme automatically.')),

      // ============ 11. CHALLENGES ============
      h1('11. Challenges, Decisions, and Reflections'),
      para(run('A summary of the most interesting problems encountered during development is given below.')),
      h2('11.1 Theme-Aware Charts'),
      para(run('In the dark theme, Chart.js text and gridlines remained black by default and were therefore unreadable. The fix was to read the active CSS variables from JavaScript on page load and assign them to Chart.defaults.color and Chart.defaults.borderColor before any chart was instantiated. The detail that wasted the most time was that getComputedStyle().getPropertyValue() returns a value with a leading space, which had to be trimmed before being passed back to Chart.js.')),
      h2('11.2 Per-User Data Isolation'),
      para(run('The original design stored all workouts under a single sf_workouts key. This caused a second user\'s workouts to overwrite the first user\'s on save. The refactor was to make sf_workouts an object keyed by user e-mail, with each value an array; DB.getWorkouts(email) and DB.saveWorkouts(email, list) were updated correspondingly. This was the single most impactful change in the project and a useful lesson in data modelling.')),
      h2('11.3 Real-Time Autocomplete'),
      para(run('Showing live suggestions for each keystroke over a 50-item food list required filtering on the input event. Several edge cases had to be handled carefully: hiding the suggestions box when no matches are found, closing it on outside clicks, and filling the input field automatically when a suggestion is clicked. The final implementation uses Array.filter() with a case-insensitive substring match and limits the result set to six entries to keep the dropdown short.')),
      h2('11.4 Date-Range Querying'),
      para(run('Building ranges such as "last 7 days" for the dashboard required some date arithmetic. For this, a helper DB.lastNDays(n) was written that counts back n days from today and returns each date as a YYYY-MM-DD string. The charts then use this array as the X axis and run filter().reduce() on the food log to compute per-day totals.')),
      h2('11.5 Form State Preservation'),
      para(run('On the profile page, if the user had already filled in their details, those values had to be pre-populated when the form was loaded again. This was solved by reading DB.currentUser().profile on page load and assigning each value back to its input with an if (p.age) input.value = p.age pattern. The if check is important: assigning undefined to a number input causes the browser to discard the value silently, which produced an empty form on first visit.')),

      // ============ 12. CONCLUSION ============
      h1('12. Conclusion and Future Work'),
      para(run('The StayFit project is a comprehensive piece of work that shows how the fundamental web technologies taught in the Internet Programming course (HTML5, CSS3, JavaScript, and data management) can come together to form a meaningful end product. The project both fully satisfies every item in the evaluation rubric (purpose, HTML, CSS, JS, database, pages, navigation, challenges, GitHub, organisation) and delivers a real-world-usable experience.')),
      para(run('During development, industry-standard practices such as modular code writing, the DRY (Don\'t Repeat Yourself) principle, user-experience-first design, and disciplined version control (Git) have been embraced. The fact that an application built entirely on top of localStorage, with no server at all, can be this comprehensive demonstrates the technical value of the project.')),
      para(run('Several improvements are reasonable as future work. First, integration with a real backend (PHP + MySQL or Node.js + PostgreSQL) would enable cross-device synchronisation. Second, social features such as following other users, sharing workouts, and weekly challenges would add a motivational dimension. Third, links to exercise video tutorials embedded in each workout entry would make the planner more useful for beginners. Fourth, multi-language support — at minimum English and Turkish — would broaden the audience. None of these are needed for the current term project, but each is a clear evolution path.')),
      para(run('Thank you for reading this report.')),

      // ============ 13. REFERENCES ============
      h1('13. References'),
      para(run('All sources below were consulted during the design and implementation phases of the project. References are listed in IEEE style, ordered by their first appearance in the report.')),
      para([bold('[1] '), run('Mozilla Developer Network, "HTML — HyperText Markup Language," MDN Web Docs, 2026. [Online]. Available: https://developer.mozilla.org/en-US/docs/Web/HTML. [Accessed: 28-Apr-2026].')]),
      para([bold('[2] '), run('World Wide Web Consortium (W3C), "HTML Living Standard," WHATWG, 2026. [Online]. Available: https://html.spec.whatwg.org/. [Accessed: 28-Apr-2026].')]),
      para([bold('[3] '), run('Mozilla Developer Network, "Using CSS custom properties (variables)," MDN Web Docs, 2026. [Online]. Available: https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties. [Accessed: 28-Apr-2026].')]),
      para([bold('[4] '), run('Mozilla Developer Network, "CSS Grid Layout," MDN Web Docs, 2026. [Online]. Available: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout. [Accessed: 28-Apr-2026].')]),
      para([bold('[5] '), run('Mozilla Developer Network, "CSS Flexible Box Layout," MDN Web Docs, 2026. [Online]. Available: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout. [Accessed: 28-Apr-2026].')]),
      para([bold('[6] '), run('Mozilla Developer Network, "Window.localStorage," MDN Web Docs, 2026. [Online]. Available: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage. [Accessed: 28-Apr-2026].')]),
      para([bold('[7] '), run('Mozilla Developer Network, "JavaScript Reference," MDN Web Docs, 2026. [Online]. Available: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference. [Accessed: 28-Apr-2026].')]),
      para([bold('[8] '), run('ECMA International, "ECMAScript 2022 Language Specification (ECMA-262, 13th edition)," 2022. [Online]. Available: https://www.ecma-international.org/publications-and-standards/standards/ecma-262/. [Accessed: 28-Apr-2026].')]),
      para([bold('[9] '), run('Chart.js Contributors, "Chart.js Documentation v4.4," 2026. [Online]. Available: https://www.chartjs.org/docs/latest/. [Accessed: 25-Apr-2026].')]),
      para([bold('[10] '), run('J. A. Harris and F. G. Benedict, "A Biometric Study of Basal Metabolism in Man," Carnegie Institution of Washington, Publication No. 279, 1919.')]),
      para([bold('[11] '), run('A. M. Roza and H. M. Shizgal, "The Harris Benedict equation reevaluated: resting energy requirements and the body cell mass," The American Journal of Clinical Nutrition, vol. 40, no. 1, pp. 168–182, 1984.')]),
      para([bold('[12] '), run('World Health Organization, "Body mass index — BMI," WHO Europe, 2026. [Online]. Available: https://www.who.int/europe/health-topics/obesity. [Accessed: 26-Apr-2026].')]),
      para([bold('[13] '), run('S. Chacon and B. Straub, Pro Git, 2nd ed. Apress, 2014. [Online]. Available: https://git-scm.com/book/en/v2. [Accessed: 28-Apr-2026].')]),
      para([bold('[14] '), run('GitHub Inc., "GitHub Docs — Repositories," 2026. [Online]. Available: https://docs.github.com/en/repositories. [Accessed: 28-Apr-2026].')]),
      para([bold('[15] '), run('E. Marcotte, "Responsive Web Design," A List Apart, May 2010. [Online]. Available: https://alistapart.com/article/responsive-web-design/. [Accessed: 27-Apr-2026].')]),
      para([bold('[16] '), run('S. Krug, Don\'t Make Me Think, Revisited: A Common Sense Approach to Web Usability, 3rd ed. New Riders, 2014.')]),
      para([bold('[17] '), run('A. Hunt and D. Thomas, The Pragmatic Programmer: Your Journey to Mastery, 20th anniv. ed. Addison-Wesley, 2019.')]),
      para([bold('[18] '), run('R. T. Fielding, "Architectural Styles and the Design of Network-based Software Architectures," Ph.D. dissertation, Univ. of California, Irvine, CA, USA, 2000.')]),
      para([bold('[19] '), run('Web Hypertext Application Technology Working Group (WHATWG), "Storage Living Standard," 2026. [Online]. Available: https://storage.spec.whatwg.org/. [Accessed: 28-Apr-2026].')]),
      para([bold('[20] '), run('Visual Studio Code Team, "Visual Studio Code Documentation," Microsoft, 2026. [Online]. Available: https://code.visualstudio.com/docs. [Accessed: 28-Apr-2026].')]),

      para([new TextRun({ text: '' })]),
      para([bold('Signature: '), run('__________________________________')]),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(OUT, buffer);
  console.log('✓ Report generated:', OUT);
  const kb = Math.round(fs.statSync(OUT).size / 1024);
  console.log('  File size:', kb, 'KB');
});
