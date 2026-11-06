// ============================================================
//  EDIT THIS FILE to update the content of the site.
//  Images go in /public/images and are referenced as "/images/..."
//  Leave a URL as "" to hide its button.
// ============================================================

const icon = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${name}/${name}-original.svg`;

export const profile = {
  firstName: "LORENZ",
  lastName: "CARCELER",
  fullName: "Lorenz Nicor Carceler",
  location: "NAVOTAS CITY, PHILIPPINES",
  education: "BSIT, 4TH YEAR AT STI CALOOCAN",
  focus: "FULL-STACK, BACKEND AND DATABASES",
  tagline: "I build web systems that serve people, in code and in my community.",
  photo: "/images/me.jpg", // main portrait
  photoAlt: "/images/me-alt.jpg", // shown on hover (or when "Switch portrait" is tapped)
  // Put your resume PDF in /public (e.g. public/Lorenz-Carceler-Resume.pdf) and set the path here.
  // While it's "", the Download Resume buttons stay hidden.
  resumeUrl: "",
  currently: { title: "4TH YEAR BSIT", sub: "STI COLLEGE CALOOCAN" },
  latestProject: { title: "BARANGAY QUEUE", sub: "NODE.JS · SOCKET.IO" },
  glance: [
    { label: "PROJECTS", value: 6 },
    { label: "SKILLS", value: 3 },
    { label: "CERTS", value: 12 },
  ],
};

export const about = {
  lead: "I'm a 4th-year BS Information Technology student at STI College Caloocan. I build full-stack web apps, with a focus on backend engineering: Node.js, Express.js, REST APIs and MySQL.",
  sub: "Outside of code, I serve my community as an elected SK Kagawad of Barangay NBBS Dagat-Dagatan, Navotas City, where I've built my leadership, public speaking and communication skills. I'm looking for a 480-hour OJT / Software Engineering Internship where I can help build scalable web applications and data-driven solutions.",
  facts: [
    { label: "STUDYING", value: "BS Information Technology, 4th year, STI College Caloocan" },
    { label: "BASED IN", value: "Navotas City, Metro Manila" },
    { label: "LOOKING FOR", value: "480-hour OJT / Software Engineering Internship" },
    { label: "WORKS ACROSS", value: "Backend, frontend, databases and AI workflows" },
  ],
};

export const achievementsHead = { note: "TRAINING", sub: "CERTIFICATIONS" };
export const achievements = [
  {
    kicker: "PROFESSIONAL CERTIFICATE",
    badge: "✦ CERTIFIED",
    title: "GOOGLE AI",
    subtitle: "PROFESSIONAL CERTIFICATE",
    description:
      "Completed all 7 courses of the Google AI Professional Certificate on Coursera: applying AI to brainstorming, research, communication, content creation, data analysis and app building. Built a portfolio of 20+ AI-assisted artifacts and vibe coded a custom AI solution.",
    meta: [
      { label: "ISSUER", value: "Google · Coursera" },
      { label: "DATE", value: "18 Jul 2026" },
      { label: "COURSES", value: "7 of 7" },
    ],
    tags: ["PROMPTING", "DATA ANALYSIS", "APP BUILDING"],
    photos: ["/images/cert-google-ai-professional.jpg", "/images/cert-google-ai-badge.jpg"],
    primaryUrl: "https://coursera.org/verify/professional-cert/J857CINQ40LW",
    primaryLabel: "VERIFY CERTIFICATE",
    secondaryUrl: "https://www.credly.com/go/Da405Nqb",
    secondaryLabel: "CREDLY BADGE",
  },
  {
    kicker: "AWS TRAINING & CERTIFICATION",
    badge: "✦ AWS",
    title: "AWS CLOUD",
    subtitle: "AMAZON EC2 & AMAZON VPC",
    description:
      "Completed two AWS Training & Certification courses on core cloud infrastructure: launching and managing virtual servers with Amazon EC2, and designing isolated, secure networks with Amazon Virtual Private Cloud (VPC).",
    meta: [
      { label: "ISSUER", value: "Amazon Web Services" },
      { label: "DATE", value: "05 Nov 2026" },
      { label: "COURSES", value: "2" },
    ],
    tags: ["CLOUD", "EC2", "VPC", "NETWORKING"],
    photos: ["/images/cert-aws-ec2.jpg", "/images/cert-aws-vpc.jpg"],
    primaryUrl: "/images/cert-aws-ec2.jpg",
    primaryLabel: "VIEW EC2 CERTIFICATE",
    secondaryUrl: "/images/cert-aws-vpc.jpg",
    secondaryLabel: "VIEW VPC CERTIFICATE",
  },
  {
    kicker: "CERTIFICATE OF COMPLETION",
    badge: "✦ TESDA",
    title: "INTRO TO CSS",
    subtitle: "TESDA ONLINE PROGRAM",
    description:
      "Completed the Introduction to CSS course from the Technical Education and Skills Development Authority (TESDA) through the National Institute for Technical Education and Skills Development.",
    meta: [
      { label: "ISSUER", value: "TESDA (NITESD)" },
      { label: "DATE", value: "27 May 2026" },
      { label: "CERT ID", value: "62tOkNbNIO" },
    ],
    tags: ["CSS", "WEB DESIGN", "FRONTEND"],
    photos: ["/images/cert-tesda-css.jpg"],
    primaryUrl: "/certificates/tesda-introduction-to-css.pdf",
    primaryLabel: "VIEW CERTIFICATE",
  },
  {
    kicker: "TRAINING",
    badge: "✦ LEVEL III",
    title: "COBOT LEVEL III",
    subtitle: "COLLABORATIVE ROBOT PROGRAMMING",
    description:
      "Completed Level III training in Collaborative Robot Programming at College of Saint Amatiel Inc., programming robots designed to work safely alongside people.",
    meta: [
      { label: "ISSUER", value: "College of Saint Amatiel Inc." },
      { label: "YEAR", value: "2026" },
      { label: "LEVEL", value: "III" },
    ],
    tags: ["ROBOTICS", "PROGRAMMING", "AUTOMATION"],
    photos: [], // add e.g. "/images/cert-cobot.jpg" to show a picture
    primaryUrl: "",
    primaryLabel: "VIEW CERTIFICATE",
  },
];

// The 7 individual courses inside the Google AI Professional Certificate
export const courseCerts = {
  kicker: "GOOGLE AI · COURSERA",
  title: "COURSE CERTIFICATES",
  small: "All 7 courses, each verifiable",
  items: [
    { title: "AI Fundamentals", date: "08 JUL 2026", image: "/images/cert-ai-fundamentals.jpg", verifyUrl: "https://coursera.org/verify/GAASTRY7XT2N" },
    { title: "AI for Brainstorming and Planning", date: "14 JUL 2026", image: "/images/cert-ai-brainstorming.jpg", verifyUrl: "https://coursera.org/verify/B3PSSZGKJRLM" },
    { title: "AI for Research and Insights", date: "15 JUL 2026", image: "/images/cert-ai-research.jpg", verifyUrl: "https://coursera.org/verify/Y50IDXYB9180" },
    { title: "AI for Writing and Communicating", date: "18 JUL 2026", image: "/images/cert-ai-writing.jpg", verifyUrl: "https://coursera.org/verify/ZKIT98P17BBX" },
    { title: "AI for Content Creation", date: "18 JUL 2026", image: "/images/cert-ai-content.jpg", verifyUrl: "https://coursera.org/verify/DJBK5VA4L2CI" },
    { title: "AI for Data Analysis", date: "18 JUL 2026", image: "/images/cert-ai-data.jpg", verifyUrl: "https://coursera.org/verify/7PY14PWEBD37" },
    { title: "AI for App Building", date: "18 JUL 2026", image: "/images/cert-ai-app-building.jpg", verifyUrl: "https://coursera.org/verify/3OF0YWXR8UYP" },
  ],
};

// Public service: Sangguniang Kabataan (SK) role
export const leadership = {
  kicker: "ELECTED YOUTH OFFICIAL",
  badge: "✦ PUBLIC SERVICE",
  title: "SK KAGAWAD",
  subtitle: "SANGGUNIANG KABATAAN · BRGY. NBBS DAGAT-DAGATAN",
  description:
    "Alongside my IT studies, I serve as an elected SK Kagawad (youth councilor) of Barangay NBBS Dagat-Dagatan, Navotas City. I help plan and run programs for the barangay's youth, take part in council sessions, and work with residents, barangay officials and partner groups to turn ideas into projects people actually show up for.",
  meta: [
    { label: "POSITION", value: "SK Kagawad" },
    { label: "BARANGAY", value: "NBBS Dagat-Dagatan" },
    { label: "CITY", value: "Navotas City" },
  ],
  tags: ["LEADERSHIP", "PUBLIC SERVICE", "YOUTH DEVELOPMENT"],
  photos: ["/images/sk-council.jpg", "/images/sk-agri-aralan.jpg"],
  pageUrl: "https://www.facebook.com/SKDagatDagatan",
  pageLabel: "SK FACEBOOK PAGE",
  // What the role involves
  duties: [
    {
      kicker: "01 · PROGRAMS",
      title: "Youth programs & events",
      text: "Plan and run activities for the youth: seminars, sports, livelihood and environmental programs like Agri-Aralan, a community session on growing fruits and vegetables.",
    },
    {
      kicker: "02 · LEGISLATION",
      title: "Council sessions & resolutions",
      text: "Sit in SK council sessions, deliberate on proposals and help draft and pass resolutions that shape youth projects in the barangay.",
    },
    {
      kicker: "03 · PLANNING",
      title: "Planning & budgeting",
      text: "Help prepare the youth development and investment plans, deciding which projects to fund and keeping spending accountable to the community.",
    },
    {
      kicker: "04 · OUTREACH",
      title: "Community & communication",
      text: "Speak in front of residents, host programs, coordinate with barangay officials and partners, and keep the youth informed through the SK's public page.",
    },
  ],
  // Soft skills the role built
  skills: [
    "Public Speaking", "Communication", "Leadership", "Teamwork", "Event Planning",
    "Project Management", "Budgeting", "Stakeholder Coordination", "Community Engagement",
    "Problem Solving", "Accountability",
  ],
};

export const skills = [
  {
    kicker: "INTERFACE",
    title: "FRONTEND",
    description: "Responsive web interfaces built with HTML, CSS, JavaScript and React (this portfolio is React + Vite), with attention to UI/UX.",
    items: [
      ["HTML5", icon("html5")], ["CSS3", icon("css3")], ["JavaScript", icon("javascript")],
      ["React", icon("react")], ["JSX", null], ["Vite", icon("vitejs")],
      ["Responsive Design", null], ["UI/UX Implementation", null],
    ],
  },
  {
    kicker: "BUILD",
    title: "BACKEND & DATABASE",
    featured: true,
    description: "RESTful APIs and relational databases: schema design, optimized SQL queries and data modeling.",
    items: [
      ["Node.js", icon("nodejs")], ["Express.js", icon("express")], ["REST APIs", null],
      ["JavaScript (ES6+)", icon("javascript")], ["Python", icon("python")], ["C#", icon("csharp")],
      ["Java", icon("java")], ["MySQL", icon("mysql")], ["SQL & Data Modeling", null],
    ],
  },
  {
    kicker: "SHIP",
    title: "AI & TOOLS",
    description: "The tooling behind shipped projects, plus AI-assisted workflows to build and debug faster.",
    items: [
      ["Git", icon("git")], ["GitHub", icon("github")], ["VS Code", icon("vscode")],
      ["Claude", "https://cdn.simpleicons.org/claude/D97757"],
      ["ChatGPT", "https://cdn.jsdelivr.net/npm/simple-icons@9.0.0/icons/openai.svg"],
      ["Gemini", "https://cdn.simpleicons.org/googlegemini/8E75B2"],
      ["Postman", icon("postman")], ["Render", null], ["AWS (EC2, VPC)", icon("amazonwebservices")], ["Prompt Engineering", null],
      ["Generative AI", null], ["LLM Workflows", null],
    ],
  },
];

export const projects = [
  {
    title: "TRAISKI LMS",
    meta: "NODE.JS · EXPRESS · MYSQL · 2026",
    image: "/images/project-traiski.jpg",
    colors: ["#8a1010", "#3a0808"],
    description:
      "The official learning management system of San Rafael Technological and Vocational High School (SRTVHS). Students, teachers and administrators manage training and learn together, with peer learning built in.",
    sourceUrl: "",
    liveUrl: "https://srtvhs-elms.website/",
    details: "traiski", // opens the case study in projectDetails below
  },
  {
    title: "BARANGAY QUEUE",
    meta: "NODE.JS · SOCKET.IO · MYSQL · REACT · 2026",
    image: "/images/project-barangay-queue.jpg",
    colors: ["#0f2a5c", "#08142e"],
    description:
      "A real-time queue system for a barangay hall. Residents get a number on their phone, a TV shows who is being served at each window, and their phone rings when it's their turn.",
    sourceUrl: "",
    liveUrl: "",
    details: "barangay-queue",
  },
  {
    title: "OJT HOURS TRACKER",
    meta: "NODE.JS · EXPRESS · MYSQL · REACT · 2026",
    image: "/images/project-ojt-tracker.jpg",
    colors: ["#0a66b2", "#0b1b2e"],
    description:
      "Clock in and out of your OJT, see how close you are to your required hours with an estimated finish date, and print a monthly Daily Time Record for your supervisor to sign.",
    sourceUrl: "",
    liveUrl: "",
    details: "ojt-tracker",
  },
  {
    title: "1 HASI SOLUTION",
    meta: "HTML · CSS · JAVASCRIPT · 2026",
    image: "/images/project-1hasi.jpg",
    colors: ["#1f7a1f", "#070807"],
    description:
      "A business website for 1 HASI Solution, an industrial hardware supplier and fabricator in Calamba, Laguna. It shows their products and past work, and customers can send a quote request by SMS, email or Facebook.",
    sourceUrl: "",
    liveUrl: "",
    details: "1hasi",
  },
  {
    title: "STUDENT INFO SYSTEM",
    meta: "MYSQL · DATABASE DESIGN · 2022–2023",
    image: "/images/project-sims.jpg",
    colors: ["#183454", "#0b1b2e"],
    description:
      "A database-driven app that streamlines student record administration and academic data tracking, with optimized MySQL queries.",
    sourceUrl: "",
    liveUrl: "",
  },
  {
    title: "DEVELOPER PORTFOLIO",
    meta: "REACT · VITE · 2026",
    image: "/images/project-portfolio.jpg",
    colors: ["#b8862b", "#4a2a12"],
    description:
      "This site: a responsive portfolio showcasing my projects and skills, built with AI-assisted workflows to speed up layout and debugging.",
    sourceUrl: "",
    liveUrl: "",
  },
];

export const featuredHead = { note: "CAPSTONE", sub: "FEATURED BUILD", kicker: "SOFTWARE", title: "FULL-STACK SYSTEM", small: "Designed, built and deployed by me" };
export const featured = [
  {
    badge: "DEPLOYED",
    kicker: "FOR SRTVHS · STI COLLEGE CALOOCAN · 2026",
    title: "TRAISKI",
    tagline: "Official learning platform of SRTVHS",
    description:
      "TraiSki is the learning management and training monitoring system of San Rafael Technological and Vocational High School. Students, teachers and administrators sign in with their school accounts to learn, collaborate and track progress in one connected experience. I architected the full stack: RESTful APIs in Node.js and Express.js, MySQL for persistence, a responsive JavaScript front end, and cloud deployment on Render.",
    features: [
      "Role-based login for students, teachers and administrators",
      "Training monitoring with integrated peer learning",
      "RESTful Node.js + Express.js API on a MySQL database",
      "Responsive front end, deployed on Render",
    ],
    tags: ["NODE.JS", "EXPRESS", "MYSQL", "RENDER"],
    image: "/images/project-traiski.jpg",
    colors: ["#d6e2ee", "#0a66b2"],
    details: "traiski",
    siteUrl: "https://srtvhs-elms.website/",
  },
];

// ------------------------------------------------------------
//  Project case studies (opened by the DETAILS buttons)
//  NOTE: keep security internals (hidden logins, password formats,
//  setup commands) OUT of this — the portfolio is public.
// ------------------------------------------------------------
export const projectDetails = {
  traiski: {
    kicker: "CAPSTONE PROJECT · STI COLLEGE CALOOCAN · 2026",
    title: "TRAISKI LMS",
    tagline: "The learning management system of San Rafael Technological and Vocational High School",
    image: "/images/project-traiski.jpg",
    liveUrl: "https://srtvhs-elms.website/",
    sourceUrl: "",
    stats: [
      { value: "4", label: "Portals" },
      { value: "44", label: "Database tables" },
      { value: "77", label: "Migrations" },
      { value: "120", label: "Automated tests" },
      { value: "163", label: "Commits" },
    ],
    overview: [
      "TraiSki is the LMS of San Rafael Technological and Vocational High School (SRTVHS). It gives students, teachers and administrators their own portals, so classes can continue online even when in-person classes are suspended, for example on very hot days.",
      "It was defended as our Capstone 2 project on October 31, 2026, and is live at srtvhs-elms.website.",
    ],
    role: [
      "Architected the full stack: REST API, MySQL schema and React front end",
      "Built the Express.js API (15 route modules) and 77 database migrations",
      "Designed the sign-in and security flow: authenticator app, lockout, sessions and audit logs",
      "Wrote automated tests (69 backend + 51 browser tests) and deployed the system",
    ],
    portals: [
      {
        name: "Student",
        points: [
          "Subjects, modules and lessons by grading period, with handouts and materials",
          "Timed quizzes (timer kept on the server), attempt limits and instant scores",
          "Assignments with file or written answers, drafts, deadlines and late work",
          "Progress, mastery per competency, calendar of deadlines and notifications",
          "Messages and moderated Peer Learning questions and answers",
        ],
      },
      {
        name: "Teacher",
        points: [
          "Classes with modules, lessons, handouts and materials per grading period",
          "Assignments and quizzes tagged with a learning competency",
          "Grading with feedback, a gradebook and a to-do list of work to grade",
          "Mastery per competency and per student; class record export to Excel",
          "Printable attendance sheets, class announcements and messages",
        ],
      },
      {
        name: "Admin",
        points: [
          "Accounts: create one by one or import from Excel, archive, reset and unlock",
          "Subjects, classes, enrollment, schedules and grading periods",
          "Content monitoring, Peer Learning moderation and a blocked-words list",
          "Dashboard, reports (enrollment, usage, teaching activity) and support requests",
          "Audit logs and archives: nothing is deleted, everything can be restored",
        ],
      },
      {
        name: "Super Admin",
        points: [
          "Everything an admin can do, plus administrator accounts",
          "System Settings locked behind password + authenticator code",
          "Login Activity: every sign-in attempt, with filters and CSV export",
          "Active sessions with a per-session log out",
        ],
      },
    ],
    security: [
      { title: "Two-factor sign-in", text: "Authenticator app (Google or Microsoft) with 8 one-time backup codes." },
      { title: "Strong passwords", text: "bcrypt hashing, complexity rules, and a forced change at first login." },
      { title: "Account lockout", text: "Repeated wrong passwords lock the account; admins can unlock it." },
      { title: "One session per account", text: "Logging in elsewhere ends the old session; idle sessions sign out." },
      { title: "Safe uploads", text: "Allowed types only, 10 MB limit, file signatures checked, stored outside the web root." },
      { title: "Privacy & audit", text: "Privacy Notice consent with version tracking, and a full activity log." },
      { title: "Content filter", text: "English and Filipino profanity filter that catches look-alike spellings." },
      { title: "Hardened API", text: "Rate limits per user and IP, httpOnly cookie tokens and request header checks." },
    ],
    stack: [
      { group: "Frontend", items: ["React 19", "Vite", "Tailwind CSS", "Axios", "Lucide icons"] },
      { group: "Backend", items: ["Node.js", "Express 5", "JWT (httpOnly cookie)", "bcrypt", "Nodemailer", "Sharp"] },
      { group: "Database", items: ["MySQL", "mysql2", "77 migrations"] },
      { group: "Testing & ops", items: ["Node test runner", "Playwright", "ESLint", "Git & GitHub", "Render"] },
    ],
  },
  "barangay-queue": {
    kicker: "PERSONAL PROJECT · 2026",
    title: "BARANGAY QUEUE",
    tagline: "A real-time queue system for the barangay hall: no more crowding at the counter",
    image: "/images/project-barangay-queue.jpg",
    liveUrl: "",
    sourceUrl: "",
    featuresTitle: "4 SCREENS, ONE LIVE QUEUE",
    securityTitle: "SAFE FOR A PUBLIC HALL",
    stats: [
      { value: "4", label: "Screens" },
      { value: "~1s", label: "Live updates" },
      { value: "0", label: "Duplicate numbers" },
      { value: "6", label: "Services" },
    ],
    overview: [
      "Residents usually wait in a crowded line at the barangay hall without knowing how long it will take. Barangay Queue lets them get a number by scanning a QR code, see how many people are ahead, and wait anywhere: their phone chimes and vibrates when it's their turn.",
      "A TV in the hall shows who is being served at each window and announces each call out loud. Staff run their window from a simple console, and the admin gets a daily report.",
    ],
    role: [
      "Built the whole system on my own: Express API, MySQL schema, Socket.io real-time layer and React front end",
      "Made numbers impossible to repeat, even when many people take one at the same time, using an atomic counter in MySQL",
      "Made sure two windows can never call the same person, using SELECT … FOR UPDATE SKIP LOCKED",
      "Wrote unit tests and tested the full flow on the API and the live Socket.io events",
    ],
    portals: [
      {
        name: "Resident",
        points: [
          "Pick a service (Clearance, Indigency, Residency, Cedula and more) and get a number like C-004",
          "Live ticket page: how many are ahead and the estimated wait",
          "Chime and vibration when your number is called",
          "Priority lane for senior citizens, PWDs and pregnant women",
          "Kiosk mode for a shared tablet at the entrance; the interface is in Filipino",
        ],
      },
      {
        name: "TV Display",
        points: [
          "\"Now serving\" for every window, plus the next numbers per service",
          "Full-screen spotlight, chime and voice announcement when a number is called",
          "QR code residents can scan to get a number",
          "Recovers on its own after a dropped connection",
        ],
      },
      {
        name: "Staff",
        points: [
          "Choose a window, then Call next, Recall, Done or No-show",
          "Keyboard shortcuts (N, R, D, S) for fast work at the counter",
          "Each window only calls numbers for the services it handles; priority numbers go first",
          "Put a no-show back in line when they return",
        ],
      },
      {
        name: "Admin",
        points: [
          "Daily report: numbers issued and served, no-shows, average wait and service time",
          "Busiest hours of the day and numbers served per staff member",
          "Manage services, windows, staff accounts and the barangay name",
        ],
      },
    ],
    security: [
      { title: "No double calls", text: "Row locking with SKIP LOCKED: two windows never get the same resident." },
      { title: "Unique numbers", text: "An atomic daily counter in MySQL, so numbers never repeat under load." },
      { title: "Private by default", text: "Residents' names are visible to staff only; public screens show numbers only." },
      { title: "Unguessable tickets", text: "Each ticket link is random, so no one can cancel someone else's number." },
      { title: "Staff accounts", text: "bcrypt passwords, rate-limited login, httpOnly cookies, instant lockout of deactivated accounts." },
      { title: "Hardened API", text: "CSRF header check, per-IP rate limits and parameterized queries." },
    ],
    stack: [
      { group: "Frontend", items: ["React 18", "Vite", "React Router", "Socket.io client", "Web Audio & Speech APIs"] },
      { group: "Backend", items: ["Node.js", "Express 5", "Socket.io", "JWT (httpOnly cookie)", "bcrypt"] },
      { group: "Database", items: ["MySQL 8", "mysql2", "Transactions & row locking"] },
      { group: "Testing & ops", items: ["Node test runner", "Git & GitHub"] },
    ],
  },
  "ojt-tracker": {
    kicker: "PERSONAL PROJECT · 2026",
    title: "OJT HOURS TRACKER",
    tagline: "Track your OJT hours, know when you'll finish, and print your DTR",
    image: "/images/project-ojt-tracker.jpg",
    liveUrl: "",
    sourceUrl: "",
    featuresTitle: "4 PAGES, ONE TRACKER",
    securityTitle: "EACH STUDENT'S DATA STAYS THEIR OWN",
    stats: [
      { value: "4", label: "Pages" },
      { value: "1-click", label: "Clock in / out" },
      { value: "DTR", label: "Print or PDF" },
      { value: "10", label: "Unit tests" },
    ],
    overview: [
      "OJT students have to log their hours every day and reach a required total, often 480 hours. Keeping that in a notebook or spreadsheet makes it easy to lose track and hard to know when you'll actually finish.",
      "OJT Hours Tracker lets you clock in and out with one tap, shows your progress and an estimated finish date based on your own work days, and turns your logs into a monthly Daily Time Record ready for your supervisor's signature.",
    ],
    role: [
      "Built the whole app on my own: Express API, MySQL schema and React front end",
      "Wrote the hour rules: lunch break subtracted for long shifts, Philippine time throughout, no overlapping or future entries",
      "Calculated the finish date from the student's own schedule (hours per day and work days)",
      "Designed a printable DTR with signature lines, plus CSV export",
    ],
    portals: [
      {
        name: "Dashboard",
        points: [
          "Clock in / clock out with a live timer",
          "Progress ring with hours done, hours left and the estimated finish date",
          "This week's hours as a bar chart, days worked and average per day",
          "Recent logs at a glance",
        ],
      },
      {
        name: "Time Logs",
        points: [
          "Add a day you forgot to clock, or edit and delete entries",
          "Overlapping entries and future times are rejected",
          "Notes on what you worked on each day",
          "CSV export per month",
        ],
      },
      {
        name: "DTR",
        points: [
          "Monthly Daily Time Record, ready to print or save as PDF",
          "Student and supervisor signature lines",
          "Monthly total of hours",
        ],
      },
      {
        name: "Settings",
        points: [
          "Name, school, course, company and supervisor",
          "Required hours, hours per day, default break and work days",
          "Light and dark mode; works on phones",
        ],
      },
    ],
    security: [
      { title: "Hashed passwords", text: "bcrypt hashing and a rate-limited login." },
      { title: "Secure sessions", text: "JWT in an httpOnly, SameSite=Lax cookie." },
      { title: "CSRF guard", text: "Every write must carry the app's own request header." },
      { title: "Scoped queries", text: "Parameterized SQL, always limited to the logged-in user." },
      { title: "Safe CSV export", text: "Spreadsheet formulas are escaped so an export can't run code in Excel." },
    ],
    stack: [
      { group: "Frontend", items: ["React 18", "Vite", "React Router"] },
      { group: "Backend", items: ["Node.js", "Express", "JWT (httpOnly cookie)", "bcrypt"] },
      { group: "Database", items: ["MySQL 8", "mysql2"] },
      { group: "Testing & ops", items: ["Node test runner", "Git & GitHub"] },
    ],
  },
  "1hasi": {
    kicker: "BUSINESS WEBSITE · CALAMBA, LAGUNA · 2026",
    title: "1 HASI SOLUTION",
    tagline: "A website for an industrial hardware supplier: show the products, get the quote requests",
    image: "/images/project-1hasi.jpg",
    liveUrl: "",
    sourceUrl: "",
    featuresTitle: "ONE PAGE, FROM BROWSING TO QUOTE",
    securityTitle: "BUILT TO BE FAST AND EASY TO RUN",
    stats: [
      { value: "1", label: "Page" },
      { value: "9", label: "Product categories" },
      { value: "3", label: "Ways to send a quote" },
      { value: "0", label: "Servers needed" },
    ],
    overview: [
      "1 HASI Solution is a hardware supplier in Calamba, Laguna that sources and fabricates almost anything for factories and businesses: heavy-duty casters, custom gears, cooling tower fills, stainless materials, forklifts and more. Before this, all they had online was a Facebook page.",
      "The website explains what they supply in one look, shows real photos of past orders, and turns a customer's request into a ready-to-send quote message, so the business gets complete details on the first message.",
    ],
    role: [
      "Designed and built the whole site: layout, brand colors taken from their logo, copy in English and Filipino",
      "Organized their products into 9 categories based on their actual orders and Facebook posts",
      "Built the quote form that formats a request and sends it by SMS, email or Facebook Messenger",
      "Made it responsive for phones, with a mobile menu, photo lightbox and scroll animations",
    ],
    portals: [
      {
        name: "Products",
        points: [
          "9 categories: casters, custom fabrication, cooling tower fills, material handling, stainless & steel and more",
          "An \"Anything Else\" card for hard-to-find items they can source",
          "Scrolling banner of everything they supply",
        ],
      },
      {
        name: "Our Work",
        points: [
          "Gallery of real orders: casters, nylon and steel gears, bronze bushings, a stainless hopper",
          "Tap a photo to view it full screen",
          "Link to more photos on their Facebook page",
        ],
      },
      {
        name: "Quote",
        points: [
          "Form for name, company, contact number, category, items and delivery location",
          "Send via SMS (works on Android and iPhone), email, or copy and open Facebook",
          "Checks for missing fields before sending",
        ],
      },
      {
        name: "Contact",
        points: [
          "Tap-to-call phone number and email link",
          "Floating quote button that appears while scrolling",
          "Business details in the footer: location and hours",
        ],
      },
    ],
    security: [
      { title: "No backend to maintain", text: "Quotes go straight to the owner's phone, email or Messenger. Nothing to host or pay for." },
      { title: "No stored customer data", text: "The site doesn't save anything, so there's no personal data to protect." },
      { title: "Lightweight", text: "Plain HTML, CSS and JavaScript with no framework, so it loads fast on mobile data." },
      { title: "Accessible", text: "Labeled form fields, keyboard support and reduced motion for users who need it." },
    ],
    stack: [
      { group: "Frontend", items: ["HTML5", "CSS3 (Grid, Flexbox)", "Vanilla JavaScript"] },
      { group: "Features", items: ["IntersectionObserver", "Clipboard API", "sms: & mailto: links"] },
      { group: "Design", items: ["Responsive design", "Google Fonts", "Inline SVG icons"] },
      { group: "Tools", items: ["Git & GitHub", "VS Code", "Claude"] },
    ],
  },
};

export const contactText = "I'm looking for a 480-hour OJT / Software Engineering Internship. Let's talk.";
export const contacts = [
  { label: "EMAIL", value: "carcelerlorenznicor@gmail.com", href: "mailto:carcelerlorenznicor@gmail.com" },
  { label: "LINKEDIN", value: "linkedin.com/in/lorenz-carceler-060156428", href: "https://www.linkedin.com/in/lorenz-carceler-060156428" },
  { label: "GITHUB", value: "github.com/carcelerlorenz", href: "https://github.com/carcelerlorenz" },
];
