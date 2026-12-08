export type Project = {
  id: number;
  name: string;
  company: string;
  slug: string;
  description: string;
  tech: string[];
  thumbnail?: string;
  live?: string;
  images: string[];
  documentation?: string;
};

export const PROJECTS: Project[] = [
  {
    id: 7,
    name: "IMFI",
    company: "PT Indomobil Finance Indonesia",
    slug: "imfi",
    description:
      "Official customer website for Indomobil Finance covering vehicle and heavy-equipment financing, Sharia products, loan applications and calculator, and a full careers portal.",
    tech: ["Laravel", "Inertia.js", "Vue.js", "MySQL"],
    live: "https://indomobilfinance.co.id/customer",
    images: [],
    documentation: "imfi.md",
  },
  {
    id: 8,
    name: "IMJ",
    company: "PT Indomobil Multi Jasa Tbk",
    slug: "imj",
    description:
      "Corporate and investor-relations website for Indomobil Multi Jasa, with company profile, governance documents, financial reports, stock information, and news powered by a CMS.",
    tech: ["Laravel", "Inertia.js", "Vue.js", "Tailwind CSS"],
    live: "https://imj.hexalogy.cyou/",
    images: [],
    documentation: "imj.md",
  },
  {
    id: 9,
    name: "SKBFood",
    company: "PT Sari Kreasi Boga Tbk",
    slug: "skbfood",
    description:
      "Corporate website for a listed food-supply and franchise company, featuring company profile, business lines (food supply, catering, seafood brands), media room, CSR, and bilingual content.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS"],
    live: "https://skbfood.id/",
    images: [],
    documentation: "skbfood.md",
  },
  {
    id: 1,
    name: "StarEdu",
    company: "Alterra Academy",
    slug: "staredu",
    description:
      "StarEdu is an online learning platform for high school students and educators. It offers tailored resources, income opportunities for teachers, and a vibrant community. Empower your education journey with StarEdu.",
    tech: ["React", "Tailwind CSS", "Golang", "Flutter", "MySQL"],
    thumbnail: "/staredu.webp",
    live: "https://staredu-desktop.netlify.app",
    images: [
      "Login",
      "Register",
      "Register-2",
      "Forgot Password",
      "Landing Page",
      "About Us",
      "Home Dashboard-Empty State",
      "Home Dashboard",
      "Manage Course Module",
      "Manage Course Module-2",
      "Manage Course Module-3",
      "Manage Course Module-4",
      "Manage Assignment",
      "Manage Learning Module",
      "Publish Course",
      "Manage Rating",
      "Manage Income",
      "Manage Income-2",
      "Manage Quiz",
      "Manage Student",
      "Chat",
      "Profile",
    ],
    documentation: "staredu.md",
  },
  {
    id: 2,
    name: "SIKOTAKPOS",
    company: "Oceanography - ITB",
    slug: "sikotakpos",
    description:
      "SIKOTAKPOS is a system for ITB's Oceanography community that simplifies tracking milestones for colloquiums, internships, and theses. It helps students stay organized, meet deadlines, and allows lecturers to monitor progress and provide feedback.",
    tech: ["Django", "Python", "Bootstrap", "PostgreSQL", "Heroku"],
    thumbnail: "/sikotakpos.webp",
    images: [
      "Login",
      "Register",
      "Reset Password",
      "Reset Password Confirmation",
      "Reset Password Success",
      "Homepage",
      "Jadwal Keseluruhan",
      "Jadwal Sidang Keseluruhan",
      "404 Error",
      "500 Error",
      "[MAHASISWA] Dashboard Mahasiswa",
      "[MAHASISWA] Complete Data Mahasiswa",
      "[MAHASISWA] Daftar Tahapan Khusus UTS Kolokium",
      "[MAHASISWA] Daftar Tahapan Selain UTS Kolokium",
      "[MAHASISWA] Daftar Tahapan",
      "[MAHASISWA] Kartu Kendali Bimbingan",
      "[MAHASISWA] Kartu Kendali Sidang",
      "[MAHASISWA] List Rekomendasi Dosen",
      "[MAHASISWA] Memilih Jadwal",
      "[MAHASISWA] Profil Mahasiswa",
      "[MAHASISWA] Update Profil Mahasiswa",
      "[DOSEN] Dashboard Dosen",
      "[DOSEN] Generate Token",
      "[DOSEN] Jadwal Bimbingan",
      "[DOSEN] Jadwal Keseluruhan",
      "[DOSEN] Jadwal Seminar",
      "[DOSEN] Memutuskan",
      "[DOSEN] Profil Dosen",
      "[DOSEN] Update Profil Dosen",
      "[KOOR] Dashboard Koor",
      "[KOOR] Daftar Dosen",
      "[KOOR] Daftar Mahasiswa",
      "[KOOR] Detail Dosen",
      "[KOOR] Detail Mahasiswa",
      "[KOOR] Edit Dosen",
      "[KOOR] Edit Mahasiswa",
      "[KOOR] Jadwal Keseluruhan",
      "[KOOR] List Menentukan Jadwal",
      "[KOOR] Menentukan Jadwal",
      "[KOOR] Menentukan Rentang",
      "[KOOR] Tambah Dosen",
    ],
    documentation: "sikotakpos.md",
  },
  {
    id: 3,
    name: "Dolphin's Job",
    company: "Ssebowa",
    slug: "de-dolphin",
    description:
      "A job posting application that facilitates the posting of job offers by users and enables companies to receive and respond to these offers. This platform streamlines the job application process, enhancing efficiency for both users and companies.",
    tech: ["React", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "WebSocket"],
    thumbnail: "/de-dolphin.webp",
    images: [
      "Login",
      "Register",
      "Profile Page",
      "Add Job",
      "Job Posted",
      "Job Posted-2",
      "Job Posted-3",
      "Job Posted-4",
      "Job Posted-5",
      "Job Delete",
      "Job Control Panel",
      "Job Control Panel-2",
      "Job Control Panel-3",
      "Job Comment",
      "Job Comment-2",
    ],
  },
  {
    id: 4,
    name: "ALSA LC USK",
    company: "Asian Law Students' Association - LC USK",
    slug: "alsa-lc-usk",
    description:
      "A company profile website for ALSA (Asian Law Students' Association) at Universitas Syiah Kuala. This website effectively showcases the organization's board, events, alumni, publications, and merchandise.",
    tech: ["React", "GraphQL", "Vercel"],
    thumbnail: "/alsa-lc-usk.webp",
    live: "https://alsa-unsyiah.vercel.app/",
    images: [
      "Home Page",
      "Home Page-2",
      "Home Page-3",
      "Board Director",
      "Board Director-2",
      "Internal Board",
      "Internal Board-2",
      "Alumnus Board",
      "Alumnus Board-2",
      "External Board",
      "External Board-2",
      "ICT Board",
      "ICT Board-2",
      "Academic Board",
      "Academic Board-2",
      "Moot Court Board",
      "Moot Court Board-2",
      "Funding Board",
      "Funding Board-2",
      "Event Page",
      "Alumni Page",
      "Alumni Page-2",
      "Publication Page",
      "Publication Page-2",
    ],
  },
  {
    id: 5,
    name: "Koas Helper",
    company: "KOAS RSUD Zainoel Abidin Aceh",
    slug: "koas-helper",
    description:
      "Improving the efficiency of lab test mapping for medical students at RSUD Zainoel Abidin Aceh. Streamlining the process to enhance accuracy and effectiveness in patient care.",
    tech: ["React", "TypeScript", "Node.js", "GraphQL", "Vercel"],
    thumbnail: "/koas-helper.webp",
    live: "https://koas-helper.vercel.app",
    images: ["Homepage", "Lab Mapping", "Dose Calculator", "Lab Summary"],
    documentation: "koas-helper.md",
  },
  // {
  //   id: 6,
  //   name: "LOTION",
  //   company: "Alterra Academy",
  //   slug: "lotion",
  //   description:
  //     "A sleek self-development to-do list app that combines task management with personal growth features, including habit tracking and goal setting.",
  //   tech: ["React", "TypeScript", "HTML", "CSS", "GraphQL", "Apollo Client"],
  //   thumbnail: "/lotion.webp",
  //   live: "https://lotion-app.vercel.app/",
  //   images: [
  //     "Sign In",
  //     "Sign Up [Cant Submit]",
  //     "Sign Up [Can Submit]",
  //     "Home",
  //     "Home [With List]",
  //     "Create New Task [Initial]",
  //     "List Rename",
  //     "List Delete",
  //     "List Page [Initial]",
  //     "List Page [With Preview Panel]",
  //   ],
  //   documentation: "lotion.md",
  // },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAllTechs(): string[] {
  const set = new Set<string>();
  for (const project of PROJECTS) {
    for (const tech of project.tech) {
      set.add(tech);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export const FEATURED_TECHS = [
  "React",
  "Vue.js",
  "Next.js",
  "Laravel",
  "TypeScript",
  "Node.js",
  "Python",
  "Django",
  "Golang",
  "Flutter",
  "GraphQL",
  "FastAPI",
  "PostgreSQL",
  "MySQL",
] as const;

export function getFeaturedTechs(activeTech?: string | null): string[] {
  const featured: string[] = [...FEATURED_TECHS];
  if (activeTech && !featured.includes(activeTech)) {
    featured.push(activeTech);
  }
  return featured;
}

export function filterProjectsByTech(tech?: string | null): Project[] {
  if (!tech) return PROJECTS;
  const normalized = tech.toLowerCase();
  return PROJECTS.filter((project) =>
    project.tech.some((item) => item.toLowerCase() === normalized),
  );
}

export function getProjectImageUrl(slug: string, imageName: string): string {
  return `/${slug}/${encodeURIComponent(imageName)}.webp`;
}
