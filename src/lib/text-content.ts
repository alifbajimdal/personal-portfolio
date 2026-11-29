import { Education, Experience, Project } from "./data-types";
import DalangImage from '@public/assets/nombor_satu_england.jpg'
import { techFinder } from "./tech-record";
import { LogoCelerates, LogoRanajaya, LogoUM } from "./icons_import/institution-icons";
import { EmailLogo, GithubLogo, InstagramLogo, LinkedinLogo, WhatsappLogo } from "./icons_import/socmed-icons";
import { mailtoURL } from "./email-template";

export const AboutParagraph = [
  `
    I'm a frontend developer focused on turning designs into responsive and intuitive
    web experiences. I pay close attention to the details that shape an interface, from
    visual hierarchy, spacing, and interactions to responsiveness, performance, 
    and how components work together.
  `,
  `
    I value clear communication and collaboration throughout the development process. I believe
    good results come from sharing ideas, taking responsibility for the work, and solving
    problems together. As I continue growing as a developer, I'm deepening my knowledge of
    React and modern web development while expanding my understanding of areas such as SEO and
    other technologies across the web ecosystem.
  `
];

export const ExperienceItems: Experience[] = [
  {
    logo_src: LogoRanajaya,
    company_name: 'PT Ranajaya Citaprasada Thani Indonesia',
    position: 'Front-End Web Developer',
    place: 'Malang, Indonesia',
    start_date: '2025-02',
    end_date: null,
    description: 'Developed and maintained web applications across multiple business projects.',
    additional_desc: [
      'Dashboard interfaces',
      'CRUD workflows',
      'Reusable UI components',
      'Forms & validation',
      'REST API integration',
      'Authenticaton & navigation',
    ],
    tech_stack: [
      techFinder('TypeScript'),
      techFinder('React'),
      techFinder('NextJS'),
      techFinder('Vite'),
      techFinder('Tailwind CSS'),
      techFinder('Figma'),
      techFinder('Tanstack'),
      techFinder('Axios'),
    ]
  }
]

export const ProjectItems: Project[] = [
  {
    project_name: 'GrabPay EDC Dashboard',
    image_src: DalangImage,
    summary: [
      'A web-based dashboard for managing EDC product sales, merchant information, and transaction activities.',
      'I contributed to the ongoing development by implementing product and merchant management features, as well as role-based access for Super Admin, Admin, and Merchant accounts.'
    ],
    tech_stack: [
      techFinder('React'),
      techFinder('NextJS'),
      techFinder('Tanstack'),
      techFinder('Axios'),
      techFinder('Tailwind CSS'),
    ],
    project_url: 'https://edc.grabpay.id/'
  },
  {
    project_name: 'Goumroh Dashboard',
    image_src: DalangImage,
    summary: [
      'A web-based Hajj and Umrah booking platform that allows customers to explore travel packages, place bookings, and track their orders, while providing agents with tools to manage bookings and verify transactions.',
      'I contributed to the project from its initial setup, developing the dashboard layout and implementing key features including package management, booking tracking, authentication, and invoice generation.'
    ],
    tech_stack: [
      techFinder('React'),
      techFinder('Vite'),
      techFinder('Tanstack'),
      techFinder('Axios'),
      techFinder('Tailwind CSS'),
    ],
    project_url: 'https://goumroh.id/'
  },
  {
    project_name: 'Koperasi Perikanan Mina Jaya Dashboard',
    image_src: DalangImage,
    summary: [
      'An internal management dashboard designed to streamline cooperative operations, including member records, savings, product management, and transactions.',
      'I contributed to the dashboard development by implementing the application layout, data tables for member and product management, authentication, and password recovery features.'
    ],
    tech_stack: [
      techFinder('React'),
      techFinder('Vite'),
      techFinder('Axios'),
      techFinder('Tanstack'),
      techFinder('Tailwind CSS'),
    ],
  },
  {
    project_name: 'Data Center Specialists Indonesia Landing Page',
    image_src: DalangImage,
    summary: [
      'A corporate landing page for a data center cleaning service provider in Indonesia, designed to showcase its services and provide essential company information.',
      'I contributed to the initial UI design in Figma and front-end development, particularly the Our Services section, smooth parallax effects, and responsive layouts.'
    ],
    tech_stack: [
      techFinder('React'),
      techFinder('NextJS'),
      techFinder('Tailwind CSS')
    ],
  },
  {
    project_name: 'VecSys Dashboard',
    image_src: DalangImage,
    summary: [
      'A web-based management platform for a national mathematics competition, supporting participant registration, competition categories, payment records, and exercises.',
      'I contributed by implementing participant registration forms with region-based selection.'
    ],
    tech_stack: [
      techFinder('React'),
      techFinder('NextJS'),
      techFinder('Axios'),
      techFinder('Tailwind CSS'),
    ],
    project_url: 'https://vecsys.vercel.app/',
  },
]

export const EducationItems: Education[] = [
  {
    title: 'Bachelor of Mathematics',
    institution: 'Universitas Negeri Malang',
    logo_src: LogoUM,
    start_date: 'August 2021',
    end_date: 'January 2025',
    grade: '3.66 / 4.00',
  },
  {
    title: 'Web Development & UI UX Design (MBKM)',
    institution: 'PT Mitra Talenta Grup (Celerates)',
    logo_src: LogoCelerates,
    start_date: 'February 2024',
    end_date: 'June 2024',
  },
];

export const SocmedItems = [
  {
    icons: WhatsappLogo,
    socmed_name: "WhatsApp",
    account_id: "+62 877 8533 8563",
    url: "https://wa.me/+6287785338563",
  },
  {
    icons: LinkedinLogo,
    socmed_name: "LinkedIn",
    account_id: "Farras Alif Daffa\'",
    url: "https://www.linkedin.com/in/farras-alif-daffa-42577a248",
  },
  {
    icons: EmailLogo,
    socmed_name: "Gmail",
    account_id: "Farras Alif Daffa\'",
    url: mailtoURL,
  },
  {
    icons: GithubLogo,
    socmed_name: "GitHub",
    account_id: "alifbajimdal",
    url: "https://github.com/alifbajimdal",
  },
  {
    icons: InstagramLogo,
    socmed_name: "Instagram",
    account_id: "@faros.adf",
    url: "https://instagram.com/faros.adf",
  },
];