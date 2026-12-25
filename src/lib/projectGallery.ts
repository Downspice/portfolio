export const categories = ["Industry", "Ventos Suite", "Personal", "UI Mockups"] as const;

export interface GalleryProject {
  title: string;
  category: (typeof categories)[number];
  subtitle: string;
  summary: string;
  details?: string;
  stack: string[];
  cover: string;
  // Screenshots sit on a colored mat; illustration covers fill the frame.
  mat?: string;
  format?: "logo" | "phone";
  logo?: { src: string; alt: string };
  links?: { label: string; href: string; type: "site" | "github" | "figma"; previewOnly?: boolean }[];
}

export const projects: GalleryProject[] = [
  {
    title: "TBMS",
    category: "Industry",
    subtitle: "Tyre & Battery Management System",
    summary: "Tyre and battery tracking for Amandi’s nationwide fleet of vehicles and equipment.",
    details: "Workshop managers use the system at plant stations across Ghana.",
    stack: ["React", "shadcn", "Figma"],
    cover: "/projects/tyre.svg",
    logo: { src: "/tbms.png", alt: "Amandi" },
  },
  {
    title: "NHIA Credentialing",
    category: "Industry",
    subtitle: "Healthcare Facility Automation",
    summary: "A digital workflow for reviewing health facility credentials in Ghana.",
    details: "Built for the National Health Insurance Authority to replace manual steps in the credentialing cycle.",
    stack: ["Java", "Spring Boot", "Thymeleaf"],
    cover: "/projects/credential.svg",
    logo: { src: "/nhia.jpg", alt: "NHIS" },
  },
  {
    title: "Awer Ticketing",
    category: "Personal",
    subtitle: "Issue Tracking System",
    summary: "A shared board for logging issues and moving tickets between stages with drag and drop.",
    stack: ["Next.js", "React", "PostgreSQL"],
    cover: "/awer-ticketing.png",
    mat: "#879bff",
    links: [
      { label: "Live site", href: "https://awer-ticketing.vercel.app/", type: "site" },
      { label: "GitHub", href: "https://github.com/Downspice/awer-ticketing", type: "github" },
    ],
  },
  {
    title: "Trip",
    category: "Personal",
    subtitle: "Travel Management System",
    summary: "Trip bookings for senior high school students and visit scheduling for parents.",
    details: "Contact me for access to the admin dashboard.",
    stack: ["Next.js", "NestJS", "React", "PostgreSQL", "Prisma"],
    cover: "/trip-management.png",
    mat: "#8ed0dc",
    links: [
      { label: "Live site", href: "https://trip-web-indol-nu.vercel.app/", type: "site" },
      { label: "GitHub", href: "https://github.com/Downspice/trip-web", type: "github" },
      { label: "Admin", href: "https://trip-web-indol-nu.vercel.app/admin", type: "site", previewOnly: true },
    ],
  },
  {
    title: "Ventos POS",
    category: "Ventos Suite",
    subtitle: "Local-First Desktop Register",
    summary: "An offline desktop register for retail teams on macOS, Windows, and Linux.",
    details: "Cashiers can scan barcodes, split payments, switch staff accounts by PIN, trigger the cash drawer and print ESC/POS receipts. Transactions are stored in SQLite and synced over GraphQL.",
    stack: ["Flutter", "Dart", "GraphQL", "SQLite"],
    cover: "/ventos-pos.png",
    mat: "#ff943d",
    links: [
      { label: "GitHub", href: "https://github.com/Downspice/ventos-platform", type: "github" },
    ],
  },
  {
    title: "Protifai",
    category: "UI Mockups",
    subtitle: "Livestock E-commerce",
    summary: "Mobile and web designs for a livestock marketplace connecting farmers and buyers.",
    stack: ["Figma"],
    cover: "/protifai.png",
    links: [
      { label: "Mobile", href: "https://www.figma.com/design/pmuuQG62imtlpsThEtHyqA/PROTIFAI?node-id=1-2&node-type=canvas&t=IJ9EzCauqvOr8nIf-0", type: "figma" },
      { label: "Web", href: "https://www.figma.com/design/rvxF1ylIi41D3l955Oo1oz/Protifai-Web?node-id=629-3280&t=nubGjIqb6QfuZDKk-0", type: "figma" },
    ],
  },
  {
    title: "FCM",
    category: "Industry",
    subtitle: "Field & Maintenance Management",
    summary: "A shared workspace for field tickets, customer records, and inventory with live ERP updates.",
    stack: ["Next.js", "React", "Java", "Spring Boot", "Thymeleaf", "Keycloak"],
    cover: "/projects/field.svg",
  },
  {
    title: "Ventos Web",
    category: "Ventos Suite",
    subtitle: "Store Operations & Web POS",
    summary: "A browser checkout for sales, service bookings, and inventory across multiple stores.",
    details: "Teams can handle returns, manage customer credit and track product variants as stock changes across locations.",
    stack: ["React", "TypeScript", "Vite", "GraphQL", "Tailwind CSS"],
    cover: "/ventos-web.png",
    mat: "#ffb68a",
    links: [
      { label: "Live site", href: "https://ventos-web-six.vercel.app/", type: "site" },
      { label: "GitHub", href: "https://github.com/Downspice/ventos-web", type: "github" },
    ],
  },
  {
    title: "Awer Votes",
    category: "Personal",
    subtitle: "Real-Time Voting Platform",
    summary: "A voting app that uses WebSockets to update election results and analytics as votes come in.",
    stack: ["Next.js", "React", "PostgreSQL"],
    cover: "/awer-votes.png",
    mat: "#82d6b4",
    links: [
      { label: "Live site", href: "https://awer-votes.vercel.app/", type: "site" },
      { label: "GitHub", href: "https://github.com/Downspice/awer-votes", type: "github" },
    ],
  },
  {
    title: "ClickInsure",
    category: "Industry",
    subtitle: "Insurance Brokerage System",
    summary: "A policy management tool for insurance brokers to track sales, upgrades, and client relationships.",
    stack: ["React", "Next.js", "Python"],
    cover: "/clickinsure.png",
    format: "logo",
    mat: "#b8dafa",
  },
  {
    title: "Employee Management",
    category: "Personal",
    subtitle: "HR Management System",
    summary: "An internal HR dashboard for tracking attendance, calculating salaries, and generating reports.",
    stack: ["Next.js", "React", "PostgreSQL"],
    cover: "/employee-management.png",
    mat: "#ffc765",
    links: [
      { label: "Live site", href: "https://awer-hr-system-test.vercel.app/", type: "site" },
      { label: "GitHub", href: "https://github.com/Downspice/employee-management", type: "github" },
    ],
  },
  {
    title: "EC Verification",
    category: "UI Mockups",
    subtitle: "Biometric Voter Verification",
    summary: "A mobile prototype for checking voter identity and preventing duplicate votes in Ghanaian elections.",
    stack: ["Figma"],
    cover: "/ec-verification.png",
    format: "phone",
    mat: "#899ac6",
    links: [
      { label: "View design", href: "https://www.figma.com/design/TCGzp76LJFj1DCQmioxrpN/EC-VERIFICATION-APP?node-id=159-790&node-type=section&t=vRp0GafPGnO9eumO-0", type: "figma" },
    ],
  },
  {
    title: "NHIA Webportal",
    category: "Industry",
    subtitle: "Provider Application Portal",
    summary: "A portal for health facility managers to apply for credentials and manage supporting documents.",
    stack: ["Java", "Spring Boot", "Thymeleaf"],
    cover: "/nhia.jpg",
    format: "logo",
    mat: "#b5e6db",
  },
  {
    title: "Ventos Admin",
    category: "Ventos Suite",
    subtitle: "Retail Operations Dashboard",
    summary: "A control panel for retail operators to audit cash drawers and compare performance across stores.",
    details: "Managers can configure registers, assign permissions, split shift commissions and review profit and loss reports.",
    stack: ["React", "TypeScript", "Vite", "GraphQL", "Tailwind CSS"],
    cover: "/ventos-admin.png",
    mat: "#ff9a69",
    links: [
      { label: "Live site", href: "https://ventos-admin.vercel.app/", type: "site" },
      { label: "GitHub", href: "https://github.com/Downspice/ventos-admin", type: "github" },
    ],
  },
  {
    title: "TBMS Wireframes",
    category: "UI Mockups",
    subtitle: "Tyre & Battery Management",
    summary: "Wireframes for tracking construction equipment diagnostics and maintenance at Amandi workshops.",
    stack: ["Figma"],
    cover: "/tbms.png",
    format: "logo",
    mat: "#f6db8c",
    links: [
      { label: "View design", href: "https://www.figma.com/design/CYJ5WfyDWPsZPG8OWbt4Fx/TBMS?node-id=0-1&p=f&t=uQQmElCLcHUGHTui-0", type: "figma" },
    ],
  },
];
