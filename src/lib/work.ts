export type WorkLink = {
  label: string;
  href: string;
};

export type WorkHighlight = {
  label?: string;
  text: string;
  links?: WorkLink[];
};

export type WorkProject = {
  name: string;
  context?: string;
  highlights: WorkHighlight[];
  links?: WorkLink[];
};

export type Work = {
  id: number;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  location: string;
  logo: string;
  url?: string;
  isBlackedOut?: boolean;
  responsibilities: string[];
  projects?: WorkProject[];
};

export const WORKS: Work[] = [
  {
    id: 1,
    company: "Quantum Teknologi Nusantara",
    position: "Software Engineer",
    startDate: "September 2024",
    endDate: "Present",
    location: "Remote",
    logo: "/quantum-logo.png",
    url: "https://quantumteknologi.com/",
    isBlackedOut: true,
    responsibilities: [],
    projects: [
      {
        name: "Avian",
        context: "Transportation Management System",
        highlights: [
          {
            text: "Engineered a full-stack TMS using Nuxt, NestJS, and Python, managing the life cycle from order creation to shipment reporting for 153 branches nationwide.",
          },
          {
            text: "Solved complex routing problems by integrating vrp-cli, optimizing logistics for 5,000+ drivers, 25,000+ unique goods, and 800+ vehicles.",
          },
          {
            text: "Scaled the system to process 7,000,000+ orders and support 9,000+ active users across Planners, Drivers, Transporters, and Warehouse Managers.",
          },
          {
            text: "Developed cross-platform solutions including Flutter mobile apps, web dashboards, and microservices.",
          },
        ],
      },
      {
        name: "Social Expat",
        context: "Community App for Expats · iOS & Android",
        links: [
          {
            label: "Android",
            href: "https://play.google.com/store/apps/details?id=com.socialexpat.social_expat_mobile",
          },
          {
            label: "iOS",
            href: "https://apps.apple.com/us/app/social-expat-international/id6818100677",
          },
        ],
        highlights: [
          {
            text: "Built a community app for expats, digital nomads, and locals, already used by 200+ people.",
          },
          {
            text: "Built event discovery and registration with tickets, photo galleries, and on-site check-in, plus an admin dashboard for events, members, and QR check-in.",
          },
          {
            text: "Shipped a community exchange with 6 listing types (Q&A, buy/sell, housing, jobs, recommendations, and activity partners), plus same-city and similar-interest matching.",
          },
          {
            text: "Added real-time chat, push notifications, membership subscriptions, news, and a digital magazine.",
          },
        ],
      },
      {
        name: "Melengo Inc.",
        context: "AI E-Commerce Platform",
        highlights: [
          {
            text: "Built an AI-powered clothing manufacturing platform featuring image-to-image generation and prompt-based design tools.",
          },
          {
            text: "Developed a 3D Hoodie Editor using Three.js, letting users apply AI-generated patches and modify garment parts in a real-time 3D environment.",
          },
          {
            text: "Ran A/B testing and feature flags via PostHog for 5,000+ users, shipped 20+ modules, and resolved 100+ bugs across checkout and design flows.",
          },
        ],
      },
      {
        name: "Super App PRESISI",
        context: "Kepolisian Negara Republik Indonesia",
        links: [
          {
            label: "Android",
            href: "https://play.google.com/store/apps/details?id=superapps.polri.presisi.presisi&hl=id",
          },
          {
            label: "iOS",
            href: "https://apps.apple.com/us/app/super-app-polri/id1617509708",
          },
        ],
        highlights: [
          {
            text: "Developed the backend infrastructure and mobile app used by Indonesian citizens for police services, and architected the email templating and automated scheduling system.",
          },
        ],
      },
      {
        name: "BSMR Dashboard",
        context: "Certification Management System",
        highlights: [
          {
            text: "Built an internal certification management system used by 100+ users for risk management certification.",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    company: "SML Technologies",
    position: "Software Engineer",
    startDate: "July 2023",
    endDate: "August 2024",
    location: "South Jakarta, Indonesia",
    logo: "/sml-logo.png",
    url: "https://smltech.co.id/",
    responsibilities: [],
    projects: [
      {
        name: "Telkomsel ICAM",
        context: "Integrated Configuration Management",
        highlights: [
          {
            text: "Developed ICAM using Vue.js and Java to monitor telecommunication stations across Indonesia.",
          },
          {
            text: "Specialized in dashboards featuring analytical charts and geospatial mapping to visualize signal radius and tower configurations nationwide.",
          },
        ],
      },
      {
        name: "PT Bayan Resources CMMS",
        context: "Computerized Maintenance Management System",
        links: [
          {
            label: "Visit",
            href: "https://cmms-bayan.praxis.id/",
          },
        ],
        highlights: [
          {
            text: "Built a full-stack internal dashboard to manage the life cycle and maintenance of mining assets.",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    company: "OY! Indonesia",
    position: "Software Engineer Intern",
    startDate: "February 2022",
    endDate: "October 2022",
    location: "South Jakarta, Indonesia",
    logo: "/oy-logo.png",
    url: "https://www.oyindonesia.com/id",
    responsibilities: [],
    projects: [
      {
        name: "OY! Platform",
        context: "Payments & Internal Tools",
        highlights: [
          {
            text: "Integrated Xero Accounting Software with OY! Indonesia, successfully implementing the first integrated feature at OY!",
          },
          {
            text: "Resolved 20+ critical bugs, implemented 10+ new features, fixed 300+ key errors for bilingual support and other 50+ error from Sentry, and managed OY!'s internal website for staff.",
          },
        ],
      },
    ],
  },
  {
    id: 4,
    company: "Oceanography ITB",
    position: "Software Engineer",
    startDate: "January 2022",
    endDate: "April 2022",
    location: "Remote",
    logo: "/itb-logo.png",
    responsibilities: [],
    projects: [
      {
        name: "SIKOTAKPOS",
        context: "Oceanography Information System",
        highlights: [
          {
            text: "Developed SIKOTAKPOS, an information system for Oceanography ITB, supporting 10+ admins, 50+ lecturers, and 200+ students annually.",
          },
          {
            text: "Led a team of 5, managing the project from inception to deployment using Django Framework, PostgreSQL, and Heroku.",
          },
        ],
      },
    ],
  },
];
