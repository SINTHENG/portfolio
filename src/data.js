export const profile = {
  name: "Sim Sintheng",
  role: "Full-Stack Developer",
  avatar: "/images/profile.jpg",
  location: "Phnom Penh, Cambodia",
  address: "Khan Toul Kork, Phnom Penh, Cambodia",
  bio: "Full-Stack Developer & 4th-year IT Engineering student at RUPP building secure RESTful APIs, relational databases, and responsive web applications.",
  typed: [
    "Full-Stack Developer",
    "Java Spring Boot & RESTful APIs",
    "Next.js, TypeScript & React",
    "PostgreSQL, MySQL & Supabase",
  ],
  status: "Full-Stack Developer · Available for Opportunities",
  about:
    "I am a Full-Stack Developer and fourth-year Information Technology Engineering student at the Royal University of Phnom Penh (GPA 3.5 / 4.0). I have practical experience developing end-to-end web applications, building RESTful CRUD APIs, designing relational databases, and implementing JWT authentication and role-based access control.",
  school: "Royal University of Phnom Penh (RUPP)",
  program: "Bachelor of Information Technology Engineering",
  highlights: [
    { label: "Role", value: "Full-Stack Developer" },
    { label: "University", value: "RUPP · GPA 3.5 / 4.0" },
    { label: "Core Stack", value: "Spring Boot & Next.js" },
    { label: "Location", value: "Phnom Penh, KH" },
  ],
  education: [
    {
      institution: "Royal University of Phnom Penh (RUPP)",
      degree: "Bachelor of Information Technology Engineering",
      period: "2024 – Present",
      detail: "GPA: 3.5 / 4.0 · Focus on software engineering, databases, and web systems",
    },
    {
      institution: "Spring Education Center",
      degree: "Continuing Technical & Language Studies",
      period: "2025 – Present",
      detail: "Strengthening practical engineering and professional communication skills",
    },
  ],
  languages: [
    { name: "Khmer", level: "Native", flag: "kh" },
    { name: "English", level: "Professional Working", flag: "en" },
  ],
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Terminal", href: "#terminal" },
  { label: "Contact", href: "#contact" },
];

export const projects = [
  {
    name: "Banking Application: REST API",
    category: "Backend API",
    image: "/images/project-bank.jpg",
    url: "api.banking.local/v1",
    summary:
      "Secure core-banking REST API with JWT authentication, revocable refresh tokens, and strict role-based access control for Admin, Teller, and Customer accounts.",
    highlights: [
      "Account opening, deposit, withdraw, and transfer workflows with BigDecimal & @Transactional",
      "Pessimistic locking to prevent race conditions and deadlocks",
      "Server-side ownership checks blocking IDOR attacks + auditable transaction ledger",
    ],
    stack: ["Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "JPA/Hibernate", "Maven"],
    demo: "",
    repo: "",
  },
  {
    name: "Royal Elegance — Hotel Booking",
    category: "Full-Stack Web",
    image: "/images/project-hotel.jpg",
    url: "royal-elegance.app",
    summary:
      "Full-stack hotel booking platform for managing rooms, room types, floors, hotel services, and guest reservations with end-to-end status workflows.",
    highlights: [
      "Relational PostgreSQL schema via Supabase for rooms, services, and bookings",
      "Responsive, reusable UI components built with Next.js and TypeScript",
      "Complete reservation creation and booking status management workflows",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "REST APIs"],
    demo: "",
    repo: "",
  },
  {
    name: "Plant Lab — Lab Management",
    category: "Full-Stack Web",
    image: "/images/project-lab.svg",
    url: "plant-lab.app",
    summary:
      "Laboratory management system streamlining daily administrative operations and laboratory record tracking with a Laravel API and Next.js client.",
    highlights: [
      "RESTful CRUD APIs built with PHP and Laravel backed by PostgreSQL",
      "Responsive Next.js frontend for organizing, viewing, and updating lab records",
      "Clean separation between frontend UI, API layer, and relational data model",
    ],
    stack: ["Next.js", "PHP", "Laravel", "PostgreSQL", "REST APIs", "Git"],
    demo: "",
    repo: "",
  },
  {
    name: "POS System — Point of Sale",
    category: "Full-Stack Web",
    image: "/images/project-pos.jpg",
    url: "pos-system.app",
    summary:
      "Point-of-sale web application with a Spring Boot backend and React / Next.js frontend, architected API-first for fast checkout, product catalog, and order tracking.",
    highlights: [
      "API-first Spring Boot backend for products, inventory, and sales orders",
      "Interactive cart and rapid checkout interface built with React and Next.js",
      "Role-ready architecture supporting cashier and store management workflows",
    ],
    stack: ["Java", "Spring Boot", "React", "Next.js", "PostgreSQL", "REST APIs"],
    demo: "",
    repo: "",
  },
];

// icon names map to lucide-react icons in Stack.jsx
export const stack = [
  {
    group: "Languages",
    items: [
      { name: "Java", icon: "Coffee", tip: "Java 21 & object-oriented design" },
      { name: "TypeScript", icon: "FileCode2", tip: "Type-safe full-stack development" },
      { name: "JavaScript", icon: "Braces", tip: "ES6+ for web & APIs" },
      { name: "PHP", icon: "Server", tip: "Backend web apps with Laravel" },
      { name: "Python", icon: "Terminal", tip: "Scripting & problem solving" },
      { name: "SQL", icon: "Database", tip: "Queries, joins & schema design" },
      { name: "HTML & CSS", icon: "Layout", tip: "Semantic markup & modern layouts" },
      { name: "Dart", icon: "Smartphone", tip: "Cross-platform app fundamentals" },
      { name: "C / C++", icon: "Cpu", tip: "Algorithms & systems programming" },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React.js", icon: "Atom", tip: "Component-based UIs" },
      { name: "Next.js", icon: "Globe", tip: "Full-stack React & App Router" },
      { name: "Vue.js", icon: "Layers", tip: "Reactive web interfaces" },
      { name: "Tailwind CSS", icon: "Palette", tip: "Utility-first responsive styling" },
      { name: "shadcn/ui", icon: "Sparkles", tip: "Accessible UI primitives" },
      { name: "Axios", icon: "ArrowLeftRight", tip: "REST API client & integration" },
      { name: "UX/UI & Responsive", icon: "MonitorSmartphone", tip: "Mobile-first, clean interfaces" },
    ],
  },
  {
    group: "Backend & APIs",
    items: [
      { name: "Spring Boot", icon: "Leaf", tip: "Production REST APIs & services" },
      { name: "Spring Security", icon: "Lock", tip: "Filter chains & endpoint protection" },
      { name: "JWT & RBAC", icon: "KeyRound", tip: "Revocable refresh tokens & roles" },
      { name: "Laravel", icon: "Boxes", tip: "MVC architecture & CRUD APIs" },
      { name: "RESTful APIs", icon: "Network", tip: "Clean endpoints & status codes" },
      { name: "Swagger / OpenAPI", icon: "BookOpen", tip: "Interactive API documentation" },
    ],
  },
  {
    group: "Databases & Tools",
    items: [
      { name: "PostgreSQL", icon: "Database", tip: "Transactions, locking & schemas" },
      { name: "MySQL", icon: "Table2", tip: "Relational data modeling" },
      { name: "Supabase", icon: "Zap", tip: "Postgres, auth & storage" },
      { name: "JPA / Hibernate", icon: "Workflow", tip: "ORM entities & repositories" },
      { name: "Docker", icon: "Container", tip: "Containerized local environments" },
      { name: "Postman", icon: "Send", tip: "API testing & collections" },
      { name: "Git & GitHub", icon: "GitBranch", tip: "Version control & collaboration" },
    ],
  },
];

export const contact = {
  email: "sintheng.sim@gmail.com",
  phone: "+855 96 358 1741",
  github: "https://github.com/SINTHENG",
  githubHandle: "github.com/SINTHENG",
  linkedin: "https://www.linkedin.com/in/sim-sintheng-2b44403b5",
  linkedinHandle: "linkedin.com/in/sim-sintheng",
  // Create a free form at formspree.io and paste its URL here, e.g.
  // "https://formspree.io/f/xxxxxxx". If left empty, the form opens
  // the visitor's email app instead.
  formEndpoint: "",
};
