export const profile = {
  first: "Bima",
  full: "Bima Afrizal Malna",
  email: "afrizalmalnabima@gmail.com",
  github: "https://github.com/bimaafrizal",
  linkedin: "https://www.linkedin.com/in/bima-afrizal-malna",
  instagram: "https://www.instagram.com/bimaafrizal_",
  status: "IT Officer · Ministry of Industry",
  location: "Indonesia · WIB",
  motto: "Jika ingin berkembang, tantang dirimu sendiri!",
  greetings: [
    { text: "Halo", gloss: "indonesian: hello" },
    { text: "Sugeng rawuh", gloss: "javanese: welcome" },
    { text: "Hai", gloss: "indonesian: hi" },
    { text: "Hello", gloss: "english, just in case" },
  ],
  tags: ["Backend", "Web apps", "Mobile apps", "REST APIs"],
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
];

export const does = [
  { label: "Backend", t: "var(--color-sun)" },
  { label: "Web apps", t: "var(--color-pink)" },
  { label: "Mobile apps", t: "var(--color-mint)" },
  { label: "REST APIs", t: "var(--color-sky)" },
  { label: "Message queues", t: "var(--color-lilac)" },
  { label: "Teaching", t: "var(--color-sun)" },
];

export const stats = [
  { big: "4+", small: "years shipping web, mobile and backend systems", t: "var(--color-sun)" },
  { big: "11", small: "projects built, from school sites to nationwide data platforms", t: "var(--color-pink)" },
  { big: "3.68 GPA", small: "Bachelor's in Computer Science", t: "var(--color-mint)" },
];

export const education = [
  {
    school: "Bina Nusantara University",
    degree: "Bachelor's in Computer Science",
    when: "May 2024 – Jul 2026",
    gpa: "3.68",
    t: "var(--color-sky)",
  },
  {
    school: "Sebelas Maret University",
    degree: "Associate in Computer Science",
    when: "Jul 2020 – Jul 2023",
    gpa: "3.9",
    t: "var(--color-pink)",
  },
  {
    school: "SMAN 1 Purworejo",
    degree: "Science & Mathematics",
    when: "Jul 2017 – May 2020",
    t: "var(--color-mint)",
  },
];

export const projects = [
  {
    slug: "manajemen-kontraktor",
    name: "Manajemen Kontraktor",
    kind: "Web app · finance & accounting",
    c: "#9BE3BF",
    img: "porto/karya-cipta-sinergy.png",
    url: "https://manajmen-kontraktor.vercel.app/login",
    blurb: "A central, role-based web system for contractors that brings incoming contracts, vendor purchasing, petty cash, project budgets and double-entry accounting into one app, replacing finances scattered across many spreadsheets.",
    stack: "Laravel, React, Inertia, PostgreSQL",
  },
  {
    slug: "surya-artajaya",
    name: "Surya Artajaya",
    kind: "Company profile",
    c: "#FFC21A",
    img: "porto/surya-artajaya.png",
    url: "https://company-profile-tms.vercel.app/id",
    blurb: "A company profile for immigration, expatriate work permits, company setup and document services in Indonesia.",
    stack: "Next.js",
  },
  {
    slug: "digdaya",
    name: "Digdaya Pesantren",
    kind: "Backend · data platform",
    c: "#9BE3BF",
    img: "porto/digdaya.png",
    url: "https://digdaya.nu.id/pesantren",
    blurb: "A one-stop platform for Nahdlatul Ulama pesantren data and services: data management, verification, monitoring and program distribution.",
    stack: "Go, PostgreSQL",
  },
  {
    slug: "pesantren-nu",
    name: "Pesantren NU",
    kind: "Backend · public portal",
    c: "#8FC8FF",
    img: "porto/pesantrennu.png",
    url: "https://pesantren.nu.id",
    blurb: "A public directory to search for and discover Nahdlatul Ulama pesantren, backed by the Digdaya Pesantren data platform.",
    stack: "Go, PostgreSQL",
  },
  {
    slug: "digdaya-kader",
    name: "Digdaya Kader",
    kind: "Backend · cadre system",
    c: "#C9B6FF",
    img: "porto/digdaya-kader.png",
    url: "https://digdaya.nu.id/kader",
    blurb: "An integrated system for structured, transparent and continuous coaching, data collection and development of NU cadres.",
    stack: "Go, PostgreSQL",
  },
  {
    slug: "spectrum",
    name: "SPEctrum",
    kind: "Backend · internal tool",
    c: "#FF6F3C",
    img: "porto/workspace2.jpg",
    blurb: "Employee and project management for companies to keep track of their people and ongoing projects.",
    stack: "Lumen, MongoDB, Echo, RabbitMQ",
  },
  {
    slug: "sangtayu",
    name: "Sangtayu",
    kind: "Company website",
    c: "#FFB4C8",
    img: "porto/sangtayu.jpg",
    blurb: "A website that introduces the company and its products, with contact details for potential customers.",
    stack: "Laravel, MySQL, Bootstrap, JS",
  },
  {
    slug: "gestio",
    name: "Gestio",
    kind: "Mobile app",
    c: "#9BE3BF",
    img: "porto/gestio.png",
    blurb: "A mobile app for attendance and daily work reporting.",
    stack: "Dart, Flutter",
  },
  {
    slug: "awas-bencana",
    name: "Awas Bencana",
    kind: "Information system",
    c: "#FFC21A",
    img: "porto/awasbencana.png",
    blurb: "An information system that sends out notifications when a disaster happens.",
    stack: "Laravel, MySQL, Bootstrap",
  },
  {
    slug: "go-wisata",
    name: "Go Wisata",
    kind: "Budgeting module",
    c: "#8FC8FF",
    img: "porto/go-wisata.png",
    blurb: "A site promoting the tourist villages of Madiun Regency, East Java. I built the budgeting module.",
    stack: "Laravel, MySQL, Bootstrap, JS",
  },
  {
    slug: "e-lawyer",
    name: "E-Lawyer",
    kind: "Web app",
    c: "#C9B6FF",
    img: "porto/lawyer.png",
    blurb: "Book consultations with a lawyer directly and keep an eye on your case agenda.",
    stack: "Laravel, MySQL, Bootstrap, JS",
  },
  {
    slug: "smp2",
    name: "SMP N 2 Wadaslintang",
    kind: "School website",
    c: "#FFB4C8",
    img: "porto/smp2.png",
    blurb: "An information website for a junior high school.",
    stack: "CodeIgniter, MySQL, Bootstrap, JS",
  },
];

export const experience = [
  {
    when: "Jun 2025 – now",
    role: "IT Officer · full-time",
    place: "Ministry of Industry",
    line: "Developing information systems and evaluating the ones already running.",
  },
  {
    when: "Jul 2025 – Aug 2026",
    role: "Backend engineer · freelance",
    place: "Kedata",
    line: "Backend services for a nationwide data platform serving thousands of institutions across Indonesia.",
  },
  {
    when: "Oct 2023 – May 2025",
    role: "Software engineer · contract",
    place: "PT Solusi Pembayaran Elektronik",
    line: "Built and shipped designed systems, and fixed bugs in internal company systems.",
  },
  {
    when: "Jan 2024 – May 2024",
    role: "Mobile developer · freelance",
    place: "PT Infinity Blessing Indonesia",
    line: "Turned UI/UX designs into an app, designed the system and integrated it through APIs.",
  },
  {
    when: "Nov 2022 – Feb 2023",
    role: "Laravel developer · intern",
    place: "LOKPRO",
    line: "Helped develop a web-based information system.",
  },
  {
    when: "Aug 2022 – Jan 2023",
    role: "Backend teaching assistant",
    place: "Sebelas Maret University",
    line: "Assisted with teaching material and wrote learning modules.",
  },
  {
    when: "Aug 2022 – Jan 2023",
    role: "Web developer · intern",
    place: "Youth & Sports Dept, Madiun Regency",
    line: "Integrated, debugged and extended the go-wisata.id web system.",
  },
  {
    when: "Mar 2022 – Jul 2022",
    role: "OOP teaching assistant",
    place: "Sebelas Maret University",
    line: "Taught basic OOP concepts and graded assignments, midterms, finals and projects.",
  },
  {
    when: "Mar 2022 – Jul 2022",
    role: "Web developer · intern",
    place: "CV. Pratama Cipta Solusindo",
    line: "Helped build a system for consultation agreements and monitoring case agendas.",
  },
];

const devicon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

const stackGroups = [
  {
    title: "Languages",
    t: "var(--color-sun)",
    items: [
      ["Go", devicon("go/go-original-wordmark.svg")],
      ["PHP", devicon("php/php-original.svg")],
      ["JavaScript", devicon("javascript/javascript-original.svg")],
      ["TypeScript", devicon("typescript/typescript-original.svg")],
      ["Java", devicon("java/java-original.svg")],
      ["Python", devicon("python/python-original.svg")],
      ["Dart", devicon("dart/dart-original.svg")],
    ],
  },
  {
    title: "Backend",
    t: "var(--color-mint)",
    items: [
      ["Laravel", devicon("laravel/laravel-original.svg")],
      ["Lumen", devicon("lumen/lumen-original.svg")],
      ["CodeIgniter", devicon("codeigniter/codeigniter-plain.svg")],
      ["Echo", devicon("go/go-original.svg")],
      ["FastAPI", devicon("fastapi/fastapi-original.svg")],
      ["Node.js", devicon("nodejs/nodejs-original.svg")],
    ],
  },
  {
    title: "Frontend",
    t: "var(--color-sky)",
    items: [
      ["HTML", devicon("html5/html5-original.svg")],
      ["CSS", devicon("css3/css3-original.svg")],
      ["Tailwind", devicon("tailwindcss/tailwindcss-original.svg")],
      ["Bootstrap", devicon("bootstrap/bootstrap-original.svg")],
    ],
  },
  {
    title: "Mobile",
    t: "var(--color-pink)",
    items: [
      ["Flutter", devicon("flutter/flutter-original.svg")],
      ["Dart", devicon("dart/dart-original.svg")],
    ],
  },
];

const toolGroups = [
  {
    title: "Tools, Data & messaging",
    t: "var(--color-lilac)",
    items: [
      ["MySQL", devicon("mysql/mysql-original.svg")],
      ["PostgreSQL", devicon("postgresql/postgresql-original.svg")],
      ["MongoDB", devicon("mongodb/mongodb-original.svg")],
      ["RabbitMQ", devicon("rabbitmq/rabbitmq-original.svg")],
      ["Git", devicon("git/git-original.svg")],
      ["Vercel", devicon("vercel/vercel-original.svg")],
      ["Claude", devicon("claude/claude-original.svg")],
    ],
  },
  {
    title: "Learning now",
    t: "var(--color-white)",
    items: [
      ["Docker", devicon("docker/docker-original.svg")],
      ["Next.js", devicon("nextjs/nextjs-original.svg")],
    ],
  },
];

export const toolSections = [
  { label: "The stack", groups: stackGroups },
  { label: "Around the code", groups: toolGroups },
];
