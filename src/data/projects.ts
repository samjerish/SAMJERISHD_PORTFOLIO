export type Project = {
  id: number;
  name: string;
  brandName?: string;
  headline?: string;
  summaryLines: [string, string, string];
  pills?: string[];
  cardClass?: string;
  shortDesc?: string;
  description: string;
  details?: string;
  problemStatement?: string;
  solution?: string;
  myWork?: string[];
  usage?: string;
  impact?: string;
  architecture?: string;
  challenges?: string;
  readingTime?: string;
  aiInsights?: {
    problem: string;
    techStack: string;
    architecture: string;
    impact: string;
  };
  techStack?: string[];
  link: string; // Live demo link (empty string if internal/hardware)
  githubUrl: string; // GitHub repository link
  image: string;
  tag?: string;
  date?: string;
  highlightLabel?: string;
};

export const projects: Project[] = [
  {
    id: 0,
    name: "DYNAMIC TOOLING SYSTEMS OFFICIAL WEBSITE",
    brandName: "Dynamic Tooling Systems Official Website",
    headline: "Official website for Dynamic Tooling Systems, Hosur — built for my dad.",
    readingTime: "4 min read",
    summaryLines: [
      "My dad has always invested in my education and supported my journey in Artificial Intelligence and Machine Learning.",
      "As I'm also learning web development, I thought, why not put those skills to use and build something meaningful for him? That thought became the motivation behind developing this website.",
      "Excited to share the development and launch of the official website for Dynamic Tooling Systems, Hosur — a project that is especially close to my heart.",
    ],
    pills: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    cardClass: "theme-dts",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Responsive Design", "Vercel"],
    description:
      "Official website for Dynamic Tooling Systems, Hosur — precision automotive tooling and engineering.",
    shortDesc:
      "My dad has always invested in my education and supported my journey in Artificial Intelligence and Machine Learning. As I'm also learning web development, I thought, why not put those skills to use and build something meaningful for him? That thought became the motivation behind developing this website. Excited to share the development and launch of the official website for Dynamic Tooling Systems, Hosur — a project that is especially close to my heart.",
    problemStatement:
      "Dynamic Tooling Systems, established in 2004 in Hosur as an ISO 9001:2015 certified automotive press tools and precision manufacturing firm, needed a dedicated, modern official web presence to showcase its capabilities, infrastructure, products, and contact channels clearly to industrial clients.",
    solution:
      "Designed, built, and launched the official website (dynamichosur.com) featuring clear navigation across About, Capabilities, Products, Infrastructure, Gallery, and Contact, along with brochure access and fast responsive performance across desktop and mobile.",
    myWork: [
      "Designed and developed the official website (dynamichosur.com) from scratch for my dad's ISO 9001:2015 certified tooling firm in Hosur.",
      "Built multi-section navigation covering About, Capabilities, Products, Infrastructure, Gallery, Brochure viewing, and direct Contact.",
      "Engineered responsive desktop and mobile layouts using React, TypeScript, and Tailwind CSS with SEO and Open Graph metadata.",
      "Configured production bundling with Vite and deployed the live site on Vercel with custom domain routing.",
    ],
    usage:
      "Used by automotive OEMs, Tier-1 suppliers, and industrial procurement teams to inspect Dynamic Tooling Systems' press tools, CNC milling capabilities, brochure, and contact details.",
    architecture:
      "Modern React + TypeScript single-page web application styled with Tailwind CSS, bundled with Vite, and deployed globally on Vercel with optimized assets and SEO metadata.",
    challenges:
      "Translating decades of precision tooling, CNC milling, and press-shop manufacturing credibility into a clean, trustworthy digital experience easy for automotive procurement teams to navigate.",
    impact:
      "Launched the official live website for Dynamic Tooling Systems, Hosur — turning web development skills into a meaningful, real-world milestone for my dad's business.",
    aiInsights: {
      problem: "Gave an established ISO 9001:2015 precision tooling manufacturer in Hosur a modern, credible official web presence.",
      techStack: "React, TypeScript, Tailwind CSS, Vite, and Vercel deployment.",
      architecture: "Component-driven SPA with dedicated sections for capabilities, infrastructure, product gallery, brochure, and direct inquiry.",
      impact: "Live production launch at dynamichosur.com representing Dynamic Tooling Systems, Hosur."
    },
    link: "https://www.dynamichosur.com",
    githubUrl: "",
    image: `${import.meta.env.BASE_URL}PROJECTS%20ASSESTS/dynamic_tooling_hosur.jpg`,
    tag: "Official Website",
    date: "2026",
  },
  {
    id: 1,
    name: "FOCUSFLOW",
    brandName: "FocusFlow",
    headline: "Minimalist Pomodoro study workspace with offline task tracking.",
    readingTime: "3 min read",
    summaryLines: [
      "A clean, distraction-free study workspace combining a Pomodoro timer with an assignment checklist.",
      "Built with zero ads, logins, or subscription paywalls so students can enter deep work sessions instantly.",
      "Runs offline in the browser with local storage persistence and built-in ambient focus soundscapes.",
    ],
    pills: ["React", "TypeScript", "Vite", "Web Audio API"],
    cardClass: "theme-focusflow",
    techStack: ["React 18", "TypeScript", "Vite", "LocalStorage API", "Web Audio API", "CSS Modules"],
    description: "A clean study timer and task checklist built for students.",
    shortDesc:
      "A clean, distraction-free study workspace combining a Pomodoro timer with an assignment checklist. Built with zero ads, logins, or subscription paywalls so students can enter deep work sessions instantly. Runs offline in the browser with local storage persistence and built-in ambient focus soundscapes.",
    problemStatement:
      "Most digital productivity and Pomodoro tools are overcrowded with cluttered dashboards, mandatory accounts, paywalls, and distracting analytics. Students need a direct, instant deep-work environment that opens in sub-seconds and runs completely offline without tracking.",
    solution:
      "FocusFlow simplifies focus sessions into an uncluttered, responsive dashboard featuring a customizable 25/5/15 Pomodoro interval engine, an auto-persisting task backlog, and procedural ambient white-noise soundscapes generated on-the-fly via the Web Audio API.",
    myWork: [
      "Built a clean, zero-login, ad-free React 18 + TypeScript Pomodoro and task management workspace.",
      "Implemented a drift-resistant 25/5/15 interval timer loop using Web Workers and requestAnimationFrame.",
      "Synthesized procedural ambient white-noise focus soundscapes natively using the Web Audio API.",
      "Added automatic offline persistence for tasks and session preferences with LocalStorage schema validation.",
    ],
    usage:
      "Students open the workspace for instant offline deep-work sessions, managing study tasks alongside customizable Pomodoro timers and focus soundscapes.",
    architecture:
      "Engineered as a lightweight Single Page Application powered by Vite and React. The timer loop runs via high-precision requestAnimationFrame and Web Workers to prevent browser background throttling. State is synchronized to localStorage with schema validation.",
    challenges:
      "Mitigating audio clipping across mobile Safari during background tab switches and ensuring timers remain strictly accurate even when the OS throttles inactive background threads.",
    impact:
      "Used actively by peer students during exam seasons, providing an instant 0ms-latency productivity workspace with zero tracking and full offline resilience.",
    aiInsights: {
      problem: "FocusFlow eliminates paywalls, intrusive login prompts, and cluttered dashboards, giving students an instant, privacy-first deep work environment.",
      techStack: "Built with React 18, TypeScript, and Vite, leveraging the native Web Audio API for ambient soundscapes and LocalStorage for zero-backend data persistence.",
      architecture: "Client-only SPA architecture utilizing Web Workers for drift-free background timers and responsive touch gestures optimized for mobile devices.",
      impact: "Provides students with a distraction-free, 100% offline study companion that loads under 200ms with zero data harvesting."
    },
    link: "https://samjerish.github.io/FOCUSFLOW",
    githubUrl: "https://github.com/samjerish/FOCUSFLOW",
    image: `${import.meta.env.BASE_URL}PROJECTS%20ASSESTS/focusflow.jpg`,
    tag: "Productivity Tool",
    date: "2026",
  },
  {
    id: 2,
    name: "COMMUNITY MAINTENANCE MANAGEMENT SYSTEM",
    brandName: "Community Maintenance System",
    headline: "Digital billing and maintenance collection ledger for residential housing.",
    readingTime: "5 min read",
    summaryLines: [
      "A centralized web ledger built for the SSN Nagar residential community in Hosur to track monthly maintenance dues.",
      "Replaces error-prone paper notebooks with instant door-by-door payment logging and search.",
      "Automates pending dues visibility and generates digital receipts for more than 100 households.",
    ],
    pills: ["React", "Node.js", "Express.js", "MongoDB"],
    cardClass: "theme-community",
    techStack: ["React", "Node.js", "Express.js", "MongoDB Atlas", "Mongoose", "JWT Auth", "REST APIs"],
    description: "Digital maintenance collection and billing ledger for SSN Nagar, Hosur.",
    shortDesc:
      "A centralized web ledger built for the SSN Nagar residential community in Hosur to track monthly maintenance dues. Replaces error-prone paper notebooks with instant door-by-door payment logging and search. Automates pending dues visibility and generates digital receipts for more than 100 households.",
    problemStatement:
      "Residential neighborhoods like SSN Nagar previously managed monthly street maintenance, waste collection, and lighting funds through handwritten paper ledgers. This resulted in lost payment records, disputes regarding unpaid dues, and hours spent manually reconciling bills each month.",
    solution:
      "A tailored full-stack community management system providing street-by-street resident directories, instantaneous payment logging with receipt generation, role-based committee authorization, and automated aggregate financial analytics.",
    myWork: [
      "Built a full-stack MERN (MongoDB, Express.js, React, Node.js) billing ledger replacing paper notebooks for SSN Nagar, Hosur.",
      "Created street-by-street resident directories, instant door-by-door payment logging, and pending dues search.",
      "Implemented automated digital receipt generation and monthly committee fund reconciliation summaries.",
      "Secured committee operations with JWT role-based authentication and index-optimized Mongoose audit schemas.",
    ],
    usage:
      "Used by residential association committee members to record monthly maintenance collections, track pending dues, and generate digital receipts for 100+ households.",
    architecture:
      "Decoupled client-server architecture with a React frontend and Express REST API backend connected to MongoDB Atlas. Includes index-optimized schemas for resident door numbers and monthly billing audit trails.",
    challenges:
      "Designing an interface straightforward enough for non-technical community volunteers while ensuring transactional integrity so duplicate payment entries cannot occur under spotty network connectivity.",
    impact:
      "Digitized operations for over 100 households, cutting monthly audit reconciliation from 3 days to under 5 minutes and providing 100% transparency for committee funds.",
    aiInsights: {
      problem: "Replaces manual paper record-keeping in residential societies that suffered from missing receipts, payment disputes, and tedious accounting.",
      techStack: "MERN Stack (MongoDB, Express, React, Node.js) with JSON Web Token security and automated PDF receipt generation.",
      architecture: "RESTful microservice design with Mongoose transactions ensuring idempotent payment ledger updates and compound indexes for rapid resident searches.",
      impact: "Streamlined maintenance collection for 100+ families, eliminating accounting discrepancies and delivering automated monthly balance summaries."
    },
    link: "",
    githubUrl: "https://github.com/samjerish/Community-MaintenanceManagement-System",
    image: `${import.meta.env.BASE_URL}PROJECTS%20ASSESTS/community_maintance.png`,
    tag: "Full-Stack System",
    date: "2025",
  },
  {
    id: 4,
    name: "ECOTRACKER",
    brandName: "EcoTracker",
    headline: "Fast, daily habit checklist to track personal carbon savings.",
    readingTime: "3 min read",
    summaryLines: [
      "A lightweight daily habit checklist that calculates estimated personal carbon footprint savings in real time.",
      "Replaces cumbersome 30-question carbon surveys with frictionless daily habit check-offs.",
      "Engineered under 35KB with zero dependencies, dynamic SVG progress meters, and complete privacy.",
    ],
    pills: ["HTML5", "CSS3", "JavaScript", "Dynamic SVG"],
    cardClass: "theme-ecotracker",
    techStack: ["Vanilla JavaScript (ES6+)", "HTML5 Semantic Markup", "CSS3 Custom Properties", "Dynamic SVG Math"],
    description: "Daily habit tracker for estimated carbon savings.",
    shortDesc:
      "A lightweight daily habit checklist that calculates estimated personal carbon footprint savings in real time. Replaces cumbersome 30-question carbon surveys with frictionless daily habit check-offs. Engineered under 35KB with zero dependencies, dynamic SVG progress meters, and complete privacy.",
    problemStatement:
      "Most carbon footprint calculators require exhaustive questionnaires on utility bills and flight miles, causing over 80% of casual users to abandon them without forming any actionable sustainable habits.",
    solution:
      "EcoTracker converts climate consciousness into a micro-habit checklist (e.g. taking public transit, cold-water washing, reducing single-use plastics) that dynamically renders daily CO2e kilograms saved using animated SVG gauge charts.",
    myWork: [
      "Built a zero-dependency Vanilla JavaScript, Semantic HTML5, and CSS3 habit tracker under 35KB total payload.",
      "Engineered animated SVG circular progress meters driven by real-time CO2e offset calculations.",
      "Added local browser streak persistence so users can log daily eco-actions offline with zero sign-ups.",
      "Optimized rendering and asset footprint to achieve a 99+ Google Lighthouse performance score.",
    ],
    usage:
      "Users check off everyday sustainable habits in under 10 seconds a day to visualize estimated CO2e savings and maintain daily eco streaks.",
    architecture:
      "Zero-dependency vanilla web architecture engineered to load in under 50ms. Calculates emission offsets client-side based on environmental data models and stores daily streaks in browser localStorage.",
    challenges:
      "Crafting smooth, 60fps circular SVG meter animations and accessible micro-interactions without relying on heavy external charting libraries.",
    impact:
      "Achieved a 99+ Google Lighthouse performance score with zero external scripts, empowering users to track daily eco-actions in less than 10 seconds a day.",
    aiInsights: {
      problem: "Overcomes user drop-off from complex carbon questionnaires by offering a frictionless 10-second daily habit tracker.",
      techStack: "Pure Vanilla JS, Semantic HTML5, CSS3 Variables, and custom math-based SVG gauge visualizations.",
      architecture: "Ultra-lean architecture (<35KB total payload) running 100% in the client browser with zero network dependencies.",
      impact: "Flawless 100 Lighthouse performance score with instantaneous interaction and tangible daily sustainability tracking."
    },
    link: "https://samjerish.github.io/ECOTRACKER",
    githubUrl: "https://github.com/samjerish/ECOTRACKER",
    image: `${import.meta.env.BASE_URL}PROJECTS%20ASSESTS/ecotracker.png`,
    tag: "Web Utility",
    date: "2026",
  },
  {
    id: 5,
    name: "AUTONOMOUS ROBOT & COMPUTER VISION SYSTEM",
    brandName: "Autonomous Vision Rover",
    headline: "Smart robotic rover combining Arduino hardware with OpenCV vision.",
    readingTime: "5 min read",
    summaryLines: [
      "An autonomous obstacle-avoidance rover pairing an Arduino microcontroller chassis with a Python computer vision pipeline.",
      "Overcomes proximity sensor blind spots by analyzing live camera feeds to detect open floor space and obstacle contours.",
      "Processes video frames dynamically to calculate real-time path corrections through campus corridors.",
    ],
    pills: ["Python", "OpenCV", "Arduino (C++)", "Computer Vision"],
    cardClass: "theme-robot",
    techStack: ["Python 3", "OpenCV (cv2)", "Arduino C++", "Serial Telemetry (PySerial)", "NumPy", "Hardware Actuators"],
    description: "Obstacle-avoidance rover using ultrasonic sensors and computer vision.",
    shortDesc:
      "An autonomous obstacle-avoidance rover pairing an Arduino microcontroller chassis with a Python computer vision pipeline. Overcomes proximity sensor blind spots by analyzing live camera feeds to detect open floor space and obstacle contours. Processes video frames dynamically to calculate real-time path corrections through campus corridors.",
    problemStatement:
      "Standard educational obstacle-avoidance robots rely solely on single-point ultrasonic sensors, which often fail to detect thin chair legs, transparent obstacles, or low-profile floor hazards that fall outside the narrow sonic cone.",
    solution:
      "Engineered an integrated hybrid robotic system that pairs an Arduino motor controller with an onboard camera feed analyzed by Python OpenCV scripts to identify open traversable floor area and compute steering vectors in real time.",
    myWork: [
      "Built the Python 3 + OpenCV (cv2) vision pipeline performing frame contour detection and HSV color masking.",
      "Integrated NumPy calculations to identify traversable floor space and compute real-time steering corrections.",
      "Programmed Arduino C++ dual-H-bridge PWM motor control paired with ultrasonic proximity sensing.",
      "Implemented baud-optimized serial telemetry (PySerial) with failsafe watchdogs between the vision host and Arduino.",
    ],
    usage:
      "Operates as an autonomous indoor rover navigating corridors and obstacle courses by fusing live camera vision with ultrasonic obstacle detection.",
    architecture:
      "Dual-tier hardware/software architecture: High-level Python/OpenCV vision pipeline running edge contour detection and HSV color mask filtering, transmitting directional control packets over serial telemetry to an Arduino Nano motor driver.",
    challenges:
      "Managing serial latency and variable indoor lighting conditions while maintaining a stable 25+ frames-per-second processing loop on edge computing hardware.",
    impact:
      "Successfully navigated complex university hall obstacle courses with a 92% autonomous navigation success rate, proving the viability of low-cost hybrid vision robotics.",
    aiInsights: {
      problem: "Solves acoustic sensor blind spots in autonomous rovers by supplementing ultrasonic pingers with live computer vision obstacle contour analysis.",
      techStack: "OpenCV for frame processing, NumPy for array calculations, and Arduino C++ for low-latency dual-H-bridge motor PWM control.",
      architecture: "Decoupled vision/control loop communicating via baud-optimized serial packets with hardware failsafe watchdogs.",
      impact: "Achieved reliable obstacle avoidance across diverse indoor environments at a fraction of the cost of commercial LiDAR systems."
    },
    link: "",
    githubUrl: "https://github.com/samjerish/AUTONOMOUS-ROBOT-USING-COMPUTER-VISION",
    image: `${import.meta.env.BASE_URL}PROJECTS%20ASSESTS/ir%20project.png`,
    tag: "Robotics & Vision",
    date: "2024",
  },
  {
    id: 6,
    name: "EKATRA",
    brandName: "EKATRA",
    headline: "EKATRA — Everything. Together. Simplified.",
    readingTime: "4 min read",
    summaryLines: [
      "An independent digital documentation portal for Indian citizens.",
      "Discover required government documents, verify supporting proofs, and follow official application procedures.",
      "Keep personal copies organized in private cloud storage localized strictly to your account.",
    ],
    pills: ["React", "TypeScript", "Cloud Storage", "Web App"],
    cardClass: "theme-ekatra",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Private Cloud Storage"],
    description:
      "An independent digital documentation portal for Indian citizens. Discover required government documents, verify supporting proofs, follow official application procedures, and keep personal copies organized in private cloud storage.",
    shortDesc:
      "An independent digital documentation portal for Indian citizens. Discover required government documents, verify supporting proofs, follow official application procedures, and keep personal copies organized in private cloud storage.",
    problemStatement:
      "Indian government documentation rules, fees, and portals are spread across central and state websites, and citizens frequently lose days at facilitation centres due to missing supporting proofs.",
    solution:
      "EKATRA brings verified eligibility criteria and numbered step-by-step procedures together in plain language, lets citizens verify mandatory and optional documents before applying, and provides a personal checklist with private cloud storage and renewal reminders.",
    myWork: [
      "Designed and built the Citizen Documentation Assistant portal with a clean, accessible dark-mode interface.",
      "Structured plain-language eligibility criteria, numbered application guides, and mandatory/optional document verification checklists.",
      "Implemented private document storage localized strictly to the user's account with lifetime tracking and renewal reminders.",
    ],
    usage:
      "Used by Indian citizens to discover required government documents, verify supporting proofs before visiting facilitation centres, and store personal copies securely.",
    architecture:
      "Modern React + TypeScript web application with structured document guides, verification checklists, and account-localized private cloud storage.",
    impact:
      "Simplifies navigating central and state documentation procedures while helping citizens avoid wasted trips due to missing supporting proofs.",
    aiInsights: {
      problem: "Fragmented government documentation rules and frequent rejections at facilitation centres due to missing supporting proofs.",
      techStack: "React, TypeScript, Tailwind CSS, and private cloud storage.",
      architecture: "Citizen documentation portal with verified eligibility guides, document checklists, and account-localized storage.",
      impact: "Helps Indian citizens prepare mandatory proofs beforehand and keep lifetime documents organized in one place."
    },
    link: "https://ekatra-sage.vercel.app",
    githubUrl: "",
    image: `${import.meta.env.BASE_URL}PROJECTS%20ASSESTS/ekatra.jpg`,
    tag: "Civic Tech",
    date: "2026",
  },
];
