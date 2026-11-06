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
  education: "BS INFORMATION TECHNOLOGY, 4TH YEAR AT STI",
  focus: "FULL-STACK, BACKEND AND DATABASES",
  photo: "/images/me.jpg", // main portrait
  photoAlt: "/images/me-alt.jpg", // shown on hover (or when "Switch portrait" is tapped)
  currently: { title: "BSIT STUDENT, 4TH YEAR", sub: "STI COLLEGE CALOOCAN" },
  latestProject: { title: "TRAISKI LMS", sub: "NODE.JS + MYSQL, 2026" },
  glance: [
    { label: "PROJECTS", value: 3 },
    { label: "SKILL SETS", value: 3 },
    { label: "CERTS", value: 12 },
  ],
};

export const about = {
  lead: "I'm a 4th-year BS Information Technology student at STI College Caloocan. I build full-stack web apps, with a focus on backend engineering: Node.js, Express.js, REST APIs and MySQL.",
  sub: "I'm looking for a 480-hour OJT / Software Engineering Internship where I can help build scalable web applications and data-driven solutions.",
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

export const skills = [
  {
    kicker: "INTERFACE",
    title: "FRONTEND",
    description: "Responsive web interfaces built from clean HTML, CSS and JavaScript, with attention to UI/UX.",
    items: [
      ["HTML5", icon("html5")], ["CSS3", icon("css3")], ["JavaScript", icon("javascript")],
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
    title: "STUDENT INFO SYSTEM",
    meta: "MYSQL · DATABASE DESIGN · 2022–2023",
    image: "/images/project-sims.jpg",
    colors: ["#3b2a8a", "#120c2b"],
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
    colors: ["#d7efe9", "#157a8c"],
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
};

export const contactText = "I'm looking for a 480-hour OJT / Software Engineering Internship. Let's talk.";
export const contacts = [
  { label: "EMAIL", value: "carcelerlorenznicor@gmail.com", href: "mailto:carcelerlorenznicor@gmail.com" },
  { label: "LINKEDIN", value: "linkedin.com/in/lorenz-carceler-060156428", href: "https://www.linkedin.com/in/lorenz-carceler-060156428" },
  { label: "GITHUB", value: "github.com/carcelerlorenz", href: "https://github.com/carcelerlorenz" },
];
