/**
 * ============================================================
 *  PROJECTS DATA — Add or edit your projects here
 * ============================================================
 *
 *  Each object in the array represents one project.
 *  The `id` must match the href in your index.html cards,
 *  e.g.:  href="project.html?id=project-1"
 *
 *  FIELDS:
 *  -------
 *  id          : unique string identifier (must match card href)
 *  category    : "web-app" | "api" | "ui-ux"
 *  categoryLabel: display label shown on the card and detail page
 *  title       : project name
 *  subtitle    : short one-liner (shown on card and page header)
 *  year        : e.g. "2024"
 *  role        : your role, e.g. "Solo Developer"
 *  tech        : array of technologies used, e.g. ["React","Node.js"]
 *  overview    : full paragraph(s) describing the project
 *  features    : array of feature strings
 *  heroImage   : path to the large banner image
 *                e.g. "assets/projects/project-1-hero.jpg"
 *  gallery     : array of image paths for the documentary section
 *                e.g. ["assets/projects/project-1-a.jpg", ...]
 *  links       : array of { label, url } for live/repo links
 *                e.g. [{ label: "Live Demo", url: "https://..." }]
 * ============================================================
 */

const PROJECTS = [
  {
    id: "project-1",
    category: "web-app",
    categoryLabel: "Web Application",
    title: "College Portal",
    subtitle: "All in One College Portal.",
    year: "2025",
    role: "Creator",
    tech: ["HTML", "CSS", "JS", "SQL", "VS Code"],
    overview: `One of the main problem of enrollments are the long line just for your enrollment papers to be processed. This All in One Online Portal solves that problem by engaging all the process of enrollment through an online website. Students can now enroll through online submission of enrollment request. Professors can now monitor their class schedules and class lists through the dashboards, and the Program Advisers can now accepts and decline students enrollment request through their dashboards. This solves the unneccessary compiling of papers for both students, professor, and adviser just to keep the semester going.`,
    features: [
      "ACCOUNT CREATION/AUTHENTICATION - Students, Professors, and Program Adviser own account redirecting them to their own dashboards.",
      "ONLINE ENROLLMENT REQUEST SUBMISSION - Enrollment request sumbissions can now be sent through online forms.",
      "STUDENT DASHBOARD - In this dashboard, students can see their enrollment status, schedules, prospectus, printable certificate of enrollment, and subject descriptions.",
      "PROFESSOR DASHBOARD - In this dashboard, professors can see their class schedules and class lists",
      "ADVISER DASHBOARD - In this dashboard, program advisers can see all the enrollment requests, can manage the subjects, and the lists of all the students.",
    ],
    heroImage: "assets/projects/CEA Portal/MainPage.png",
    gallery: [
      "assets/projects/CEA Portal/MainPage.png",
      "assets/projects/CEA Portal/AccountCreation.png",
      "assets/projects/CEA Portal/EnrollmentForm.png",
      "assets/projects/CEA Portal/StudentDashboard.png",
      "assets/projects/CEA Portal/ProfessorDashboard.png",
      "assets/projects/CEA Portal/AdviserDashboard.png",
    ],
  },

  {
    id: "project-2",
    category: "web-app",
    categoryLabel: "Web Application",
    title: "Files Inventory",
    subtitle: "Every Files in One Application",
    year: "2024",
    role: "Creator",
    tech: ["HTML", "CSS", "SQL"],
    overview: `All in One Application for File Inventory.`,
    features: [
      "FILES COMPILATION - Compiling every file you have in your computer in a one application.",
      "SECTION/FOLDERS CREATION - Can freely segregate files depending on your choices.",
      "FILE UPLOADING - Easy Segreation in File Uploading by choosing the desire foler/section.",
    ],
    heroImage: "assets/projects/Files Inventory/MainInterface.png",
    gallery: [
      "assets/projects/Files Inventory/MainInterface.png",
      "assets/projects/Files Inventory/FileUpload.png",
    ],
  },

  {
    id: "project-3",
    category: "api",
    categoryLabel: "API",
    title: "Smart Finance Tracker",
    subtitle: "AI Assisted Tracking of your Finance",
    year: "2026",
    role: "Creator",
    tech: ["HTML", "CSS", "AI API"],
    overview: `Smart Tracking of your Finances with the help of AI.`,
    features: [
      "MAIN DASHBOARD - In this you can freely monitor your total balance, monthly expenses, total savings, savings rate, recent expenses, and budget status",
      "EXPENES DASHBOARD - Track your expenses with a specific categories. ",
      "SAVINGS DASHBOARD - Track your savings by setting goals.",
      "BUDGET DASHBOARD - Track your monthly budget with AI Spending Insights.",
      "AI ADVISOR - Ask AI for finance tips and advices."
    ],
    heroImage: "assets/projects/Finance Tracker/Dashboard.png",
    gallery: [
      "assets/projects/Finance Tracker/Dashboard.png",
      "assets/projects/Finance Tracker/Expenses.png",
      "assets/projects/Finance Tracker/Savings.png",
      "assets/projects/Finance Tracker/Budget.png",
      "assets/projects/Finance Tracker/AiAdvisor.png",
    ],
  },

  {
    id: "project-4",
    category: "api",
    categoryLabel: "API",
    title: "Live Trade Chart",
    subtitle: "Monitor the Live Market",
    year: "2026",
    role: "Creator",
    tech: ["HTML", "CSS", "Trade API"],
    overview: `Monitor the Live Market for The Best Successful Trades.`,
    features: [
      "LIVE CHART - Monitor the Live Chart of Many Trading Currencies in Forex, Crypto, and Metals",
      "TRADING CURRENCIES - Many available Trading Currencies to monitor."
    ],
    heroImage: "assets/projects/Live Trade Chart/Interface1.png",
    gallery: [
      "assets/projects/Live Trade Chart/Interface1.png",
      "assets/projects/Live Trade Chart/Interface2.png",
    ],
  },

  {
    id: "project-5",
    category: "web-app",
    categoryLabel: "Web Application",
    title: "Manuscript Inventory",
    subtitle: "View Every Manuscript in Your College",
    year: "2025",
    role: "Creator",
    tech: ["HTML", "CSS", "JS", "SQL"],
    overview: `Easy viewing of every manuscript records in your College for easy reading.`,
    features: [
      "MANUSCRIPT LIBRARY - Lists of every manuscript records in your College.",
      "BORROW REQUEST - Online Request of manuscript borrowing.",
      "MANUSCRIPT VIEWER - Online Viewing of every manuscript records",
    ],
    heroImage: "assets/projects/Manuscript Inventory/MainDashboard.png",
    gallery: [
      "assets/projects/Manuscript Inventory/MainDashboard.png",
      "assets/projects/Manuscript Inventory/List.png",
      "assets/projects/Manuscript Inventory/BorrowForm.png",
      "assets/projects/Manuscript Inventory/View.png",
    ],
  },

  {
    id: "project-6",
    category: "web-app",
    categoryLabel: "Web Application",
    title: "Schedule Planner",
    subtitle: "Handle your Schedule at Ease",
    year: "2026",
    role: "Creator",
    tech: ["HTML", "CSS", "JS", "MongoDB"],
    overview: `Handle your schedules at ease, with personalized schedule planner. Set event/schedules and write notes to remember.`,
    features: [
      "AUTHENTICATION - Own Account, Own Schedules",
      "SCHEDULE MAKER - Set Schedules/Events at your own calendar.",
      "NOTES - Write notes to remember.",
      "MONTHLY/WEEKLY/DAILY CALENDAR - Calendar can be viewed by Monthly, Weekly, or Daily."
    ],
    heroImage: "assets/projects/Schedule Planner/MainInterface.png",
    gallery: [
      "assets/projects/Schedule Planner/MainInterface.png",
      "assets/projects/Schedule Planner/Auth.png",
      "assets/projects/Schedule Planner/NewEvent.png",
      "assets/projects/Schedule Planner/WeeklyView.png",
      "assets/projects/Schedule Planner/DailyView.png",
    ],
  },

  {
    id: "project-7",
    category: "api",
    categoryLabel: "API",
    title: "Live Translator",
    subtitle: "What's Language Barrier?",
    year: "2026",
    role: "Creator",
    tech: ["HTML", "CSS", "JS", "Web Speech API", "Google Translate", "ASL Fingerspelling"],
    overview: `Talk with anyone you want without worrying about language barrier.`,
    features: [
      "LANGUAGES - 20+ Langauges to choose from to translate.",
      "AUTO-DETECTION - Auto-detection of speaking language.",
      "VOICE TRANSLATION - Can input words to translate using voice.",
      "SIGN LANGUAGE - Can also translate everywords you want into sign languages."
    ],
    heroImage: "assets/projects/Translator/MainInterfacee.png",
    gallery: [
      "assets/projects/Translator/MainInterfacee.png",
      "assets/projects/Translator/ListofL.png",
      "assets/projects/Translator/Voice.png",
      "assets/projects/Translator/Sign.png",
    ],
  },
];
