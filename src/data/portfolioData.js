// Dabhi Kashyap Portfolio Data Store
// Aligned strictly with real uploaded app screenshots and official credentials

export const personalInfo = {
  name: "Dabhi Kashyap",
  title: "Full Stack & Mobile Application Developer",
  subtitles: [
    "Flutter & Cross-Platform Engineer",
    "Android Native (Kotlin) Specialist",
    "React Native & React.js Developer",
    "Django REST Backend Architect",
  ],
  email: "kashyapdabhi23@gmail.com",
  phone: "+91 93721 49940",
  location: "Gandhinagar, Gujarat, India",
  github: "https://github.com/Kashyapdabhi23",
  linkedin: "https://linkedin.com",
  summary:
    "Passionate Full Stack & Mobile Engineer with expertise in Flutter, Android (Kotlin), React Native, React.js, and Django REST APIs. MCA Graduate with a top 9.49 CGPA and verified employment experience at Shreeji Fintech Pvt. Ltd. Specialized in architectural design, real-time database sync, Google Play Store app releases, and production maintenance.",
  highlights: [
    { label: "Academic CGPA", value: "9.49 CGPA (MCA)" },
    { label: "Production Apps", value: "4+ Enterprise Apps" },
    { label: "Work Experience", value: "Shreeji Fintech" },
    { label: "Certifications", value: "3 Official (SAP & GL)" },
  ],
};

export const skillsData = {
  mobile: [
    { name: "Flutter & Dart", level: 95, tag: "Primary Framework" },
    { name: "Android Native (Kotlin / Java)", level: 90, tag: "Native Android" },
    { name: "React Native", level: 85, tag: "Cross-Platform" },
    { name: "Jetpack Compose", level: 80, tag: "Modern Android UI" },
  ],
  frontend: [
    { name: "React.js & Redux", level: 90, tag: "Web Frontend" },
    { name: "Tailwind CSS & JavaScript (ES6+)", level: 92, tag: "Modern Web UI" },
    { name: "HTML5 & CSS3 Architecture", level: 95, tag: "Responsive Design" },
    { name: "Figma to Code Workflow", level: 88, tag: "UI/UX Translation" },
  ],
  backend: [
    { name: "Django & Django REST Framework", level: 88, tag: "Python Backend" },
    { name: "Flask", level: 82, tag: "Lightweight APIs" },
    { name: "PostgreSQL & SQL Server", level: 86, tag: "Relational DB" },
    { name: "Firebase (Auth, Firestore, FCM)", level: 92, tag: "Realtime Cloud" },
  ],
  devopsTools: [
    { name: "Google Play Console", desc: "AAB build releases, internal testing tracks, app store listing & production rollouts." },
    { name: "Git & GitHub Version Control", desc: "Feature branching, pull requests, code reviews, and CI/CD workflow integrations." },
    { name: "Postman API Testing", desc: "REST endpoint validation, authorization header testing, payload debugging & documentation." },
    { name: "Server Deployment & Monitoring", desc: "Production server maintenance, bug fixing, crash reporting, and site upkeep." },
  ],
  appFeatures: [
    "Firebase Authentication",
    "Push Notifications (FCM)",
    "Payment Gateway Integration",
    "PDF & CSV File Export Engine",
    "Multilingual App Localization (l10n)",
    "Voice Command & Audio Guide Integration",
    "Smart Receipt Image Attachment",
    "Context API & Redux State Management",
  ],
};

export const projectsData = [
  {
    id: "gyansetu",
    title: "Shreeji GyanSetu",
    tagline: "Enterprise E-Learning & Instructor Management Platform",
    badge: "FULL STACK & FLUTTER",
    category: "Full Stack & Mobile",
    mockupType: "gyansetu",
    tech: ["Flutter", "Dart", "Django REST", "PostgreSQL", "Firebase", "PDF Generator"],
    fullDesc:
      "Shreeji GyanSetu is a comprehensive cross-platform educational ecosystem engineered for students, instructors, and system administrators. Features interactive course enrolment, video lesson streaming, downloadable PDF lecture notes, instructor performance dashboards, real-time student Q&A forums, and automated official course completion certificate generation.",
    features: [
      "Enrolled Courses Grid & Live Progress Tracker",
      "Course Directory with Category Filters (Organic Farming, Dairy Mgmt, Soil Health)",
      "Instructor Dashboard for Lesson Uploads & Student Analytics",
      "Video Lesson Streaming with Downloadable PDF Notes",
      "Automated Certificate Generation & Verification System",
      "Student Discussion Forums & Live Instructor Q&A",
    ],
    screenshots: [
      {
        url: "./screenshots/gyansetu/gyansetu_1.jpg",
        caption: "Shreeji GyanSetu — Home Screen & Enrolled Courses Progress",
      },
      {
        url: "./screenshots/gyansetu/gyansetu_2.jpg",
        caption: "Shreeji GyanSetu — All Courses Directory & Category Filter",
      },
      {
        url: "./screenshots/gyansetu/gyansetu_3.jpg",
        caption: "Shreeji GyanSetu — Video Lesson Player & Lecture Notes Download",
      },
      {
        url: "./screenshots/gyansetu/gyansetu_4.jpg",
        caption: "Shreeji GyanSetu — Instructor Dashboard & Student Enrolment Analytics",
      },
      {
        url: "./screenshots/gyansetu/gyansetu_5.jpg",
        caption: "Shreeji GyanSetu — User Profile & Official Completion Certificates",
      },
    ],
  },
  {
    id: "spendfix",
    title: "SpendFix",
    tagline: "Financial Expense Tracking & PDF Reporting Mobile App",
    badge: "FLUTTER & PYTHON BACKEND",
    category: "Python & Mobile",
    mockupType: "spendfix",
    tech: ["Flutter", "Dart", "Python REST API", "SQL Server", "CSV/PDF Export", "Smart Receipt Scan"],
    fullDesc:
      "SpendFix is a powerful mobile financial management software designed to give users complete control over personal and business cashflows. Built with real-time wallet tracking, categorised expense logs, interactive donut expense breakdown charts, daily financial limit gauges, custom expense category managers, and 1-click PDF/CSV invoice export for accounting.",
    features: [
      "Real-Time Wallet Balance & Income vs Expense Logs",
      "Quick Add Transaction Sheet with Category & Payment Mode Toggle",
      "Financial Analytics Donut Chart & Monthly Trend Bar Graphs",
      "Daily Spending Limit Gauge & Smart Spike Expense Alerts",
      "Professional PDF Invoice & CSV Transaction Export Generator",
      "Custom Category Manager with Color Badges & Monthly Limits",
      "Advanced Date Range & Min/Max Amount Transaction Filter",
      "User Profile with Multi-Currency Settings (₹ INR Default) & Cloud Backup",
    ],
    screenshots: [
      {
        url: "./screenshots/spendfix/spendfix_1.jpg",
        caption: "SpendFix — Home Records & Wallet Balance Tracker",
      },
      {
        url: "./screenshots/spendfix/spendfix_2.jpg",
        caption: "SpendFix — Add Transaction Sheet & Category Selector",
      },
      {
        url: "./screenshots/spendfix/spendfix_3.jpg",
        caption: "SpendFix — Financial Analytics Donut Chart & Breakdown",
      },
      {
        url: "./screenshots/spendfix/spendfix_4.jpg",
        caption: "SpendFix — Daily Expense Report & Limit Gauge Alert",
      },
      {
        url: "./screenshots/spendfix/spendfix_5.jpg",
        caption: "SpendFix — Invoice Export Preview & PDF/CSV Download",
      },
      {
        url: "./screenshots/spendfix/spendfix_6.jpg",
        caption: "SpendFix — Advanced Transaction Filter & Search",
      },
      {
        url: "./screenshots/spendfix/spendfix_7.jpg",
        caption: "SpendFix — Category Manager & Custom Budget Limits",
      },
      {
        url: "./screenshots/spendfix/spendfix_8.jpg",
        caption: "SpendFix — Profile Settings & Cloud Sync Status",
      },
    ],
  },
  {
    id: "swasthaflex",
    title: "SwasthaFlex",
    tagline: "AI Voice-Guided Stretch & Mobility Recovery Mobile App",
    badge: "FLUTTER & AI MOBILITY",
    category: "Mobile & AI",
    mockupType: "swasthaflex",
    tech: ["Flutter", "Dart", "AI Voice Engine", "SQLite / Local Storage", "Lottie Animations"],
    fullDesc:
      "SwasthaFlex is an intelligent mobile health and posture recovery assistant. Engineered to prevent musculoskeletal strain for desk workers and athletes, it provides daily voice-guided stretch routines, 7-day posture rehab challenges, 3D animated pose countdown timers, workout calorie burn metrics, and personalized progress graphs.",
    features: [
      "Stretch Coach Home Dashboard & Daily Mobility Score",
      "Targeted Exercise Categories (Neck Relief, Spine Rehab, Posture Correction)",
      "7-Day & 14-Day Posture Rehabilitation Challenges with Checklist",
      "Mobility Journey Analytics (371+ Workout Mins, Session Counters)",
      "Active Workout Screen with 3D Pose Animation & Countdown Timer",
      "AI Voice Guidance & Hands-Free Audio Commands",
    ],
    screenshots: [
      {
        url: "./screenshots/swasthaflex/swasthaflex_1.jpg",
        caption: "SwasthaFlex — Stretch Coach Home & Daily Score",
      },
      {
        url: "./screenshots/swasthaflex/swasthaflex_2.jpg",
        caption: "SwasthaFlex — Targeted Exercise Categories",
      },
      {
        url: "./screenshots/swasthaflex/swasthaflex_3.jpg",
        caption: "SwasthaFlex — 7-Day Rehab Challenges & Checklists",
      },
      {
        url: "./screenshots/swasthaflex/swasthaflex_4.jpg",
        caption: "SwasthaFlex — Mobility Journey Progress & 371 Mins Stats",
      },
      {
        url: "./screenshots/swasthaflex/swasthaflex_5.jpg",
        caption: "SwasthaFlex — Active Workout Routine & AI Voice Guide",
      },
      {
        url: "./screenshots/swasthaflex/swasthaflex_6.jpg",
        caption: "SwasthaFlex — User Profile & Personal Fitness Goals",
      },
    ],
  },
  {
    id: "vastrafix",
    title: "Vastrafix ERP",
    tagline: "Textile & Garment Inventory ERP Management System",
    badge: "ENTERPRISE ERP",
    category: "Full Stack & Mobile",
    mockupType: "vastrafix",
    tech: ["React.js", "Django REST", "PostgreSQL", "Tailwind CSS"],
    fullDesc:
      "Vastrafix is an upcoming enterprise Resource Planning (ERP) platform designed specifically for garment manufacturers and textile suppliers. Streamlines raw fabric inventory tracking, order processing, weaver allocation, and invoice reconciliation.",
    features: [
      "Fabric Stock & Raw Material Inventory Management",
      "Order Lifecycle & Dispatch Status Tracking",
      "Weaver & Vendor Payment Ledger System",
      "GST Compliant Billing & Automated Invoice Generation",
    ],
    screenshots: [],
  },
];

export const experienceData = [
  {
    company: "Shreeji Fintech Pvt. Ltd.",
    role: "Full Stack Developer / Flutter Engineer",
    type: "Official Employment",
    period: "Nov 01, 2025 – July 31, 2026",
    location: "Gujarat, India",
    highlights: [
      "Architected enterprise-grade cross-platform mobile applications using Flutter & Dart utilizing BLoC / Provider clean architecture.",
      "Engineered high-throughput REST APIs using Django & Django REST Framework with optimized SQL queries and PostgreSQL database indexing.",
      "Successfully built, tested, and published Android Application Bundles (AAB) to Google Play Console across Internal, Beta, and Production tracks.",
      "Integrated real-time Cloud Firestore, Firebase Authentication, and FCM Push Notifications for automated user engagement.",
      "Managed production server infrastructure, monitored uptime, executed hotfixes, and developed custom automated PDF/CSV reporting engines.",
      "Integrated secure UPI and digital payment gateways with custom receipt attachment processing.",
    ],
  },
];

export const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Swarrnim Startup & Innovation University",
    year: "2024 – 2026",
    score: "CGPA 9.49 (Top Distinction)",
    badge: "MASTER DEGREE",
    details: "Specialized in advanced software engineering, distributed systems, cross-platform mobile architecture, cloud computing, database optimization, and machine learning models.",
  },
  {
    degree: "Bachelor of Science in Information Technology (B.Sc. IT)",
    institution: "SSSDIIT",
    year: "2021 – 2024",
    score: "CGPA 8.02 (First Class)",
    badge: "BACHELOR DEGREE",
    details: "Core programming fundamentals, object-oriented design, web application development, relational SQL databases, data structures, and computer networking.",
  },
];

export const certificationsData = [
  {
    title: "Advance Course in Emerging Technologies (AI/ML & SAP BTP)",
    issuer: "SAP & Edunet Foundation (Code Unnati Program)",
    year: "2025 – 2026",
    certId: "CU26_27453",
    description: "Advanced specialization in Artificial Intelligence algorithms, Deep Learning neural networks, Edge Computing, Computer Vision, and SAP ABAP development on SAP Business Technology Platform (BTP). Certified by SAP & Edunet Foundation.",
  },
  {
    title: "Foundation Course in Python, Data Analysis & Conversational AI",
    issuer: "SAP & Edunet Foundation (Code Unnati Program)",
    year: "2024 – 2025",
    certId: "CU26_27453",
    description: "Comprehensive certification covering Python programming, Data Science libraries (Pandas, NumPy, Matplotlib), Artificial Intelligence fundamentals, and building intelligent Chatbots using SAP Conversational AI.",
  },
  {
    title: "React JS Certification",
    issuer: "Great Learning",
    year: "2024",
    certId: "GL_REACT_2024",
    description: "Industry-recognized certification in React.js modern web development, covers Component Lifecycle, Functional Components, Custom Hooks, State Management (Context API & Redux Toolkit), and REST API integration.",
  },
];

export const languagesData = [
  { name: "English", level: "Professional Working Proficiency" },
  { name: "Gujarati", level: "Native / Mother Tongue" },
  { name: "Hindi", level: "Full Professional Proficiency" },
  { name: "Marathi", level: "Working Proficiency" },
];
