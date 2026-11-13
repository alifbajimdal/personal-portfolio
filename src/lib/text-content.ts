import { Education, Experience, Project } from "./data-types";
import DalangImage from '@public/assets/nombor_satu_england.jpg'
import { techFinder } from "./tech-record";
import { LogoCelerates, LogoRanajaya, LogoUM } from "./institution-icons";
import { EmailLogo, GithubLogo, InstagramLogo, LinkedinLogo, WhatsappLogo } from "./socmed-icons";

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
    start_date: 'February 2025',
    end_date: 'Present',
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
    summary: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur unde, non recusandae quia distinctio ad maxime provident blanditiis, odio atque libero perferendis doloribus neque?`,
    description: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur unde, non recusandae quia distinctio ad maxime provident blanditiis, odio atque libero perferendis doloribus neque?`,
    tech_stack: [
      techFinder('React'),
      techFinder('NextJS'),
      techFinder('Tanstack'),
      techFinder('Axios'),
      techFinder('Tailwind CSS'),
    ],
    github_link: 'https://github.com/icnmalang/grabpay-edc',
    project_url: 'https://edc.grabpay.id/'
  },
  {
    project_name: 'Goumroh Dashboard',
    image_src: DalangImage,
    summary: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur unde, non recusandae quia distinctio ad maxime provident blanditiis, odio atque libero perferendis doloribus neque?`,
    description: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur unde, non recusandae quia distinctio ad maxime provident blanditiis, odio atque libero perferendis doloribus neque?`,
    tech_stack: [
      techFinder('React'),
      techFinder('Vite'),
      techFinder('Tanstack'),
      techFinder('Axios'),
      techFinder('Tailwind CSS'),
    ],
    github_link: 'https://github.com/icnmalangorg/goumroh',
    project_url: 'https://goumroh.id/'
  },
  {
    project_name: 'Data Center Specialists Indonesia Landing Page',
    image_src: DalangImage,
    summary: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur unde, non recusandae quia distinctio ad maxime provident blanditiis, odio atque libero perferendis doloribus neque?`,
    description: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur unde, non recusandae quia distinctio ad maxime provident blanditiis, odio atque libero perferendis doloribus neque?`,
    tech_stack: [
      techFinder('React'),
      techFinder('NextJS'),
      techFinder('Tailwind CSS')
    ],
    github_link: 'https://github.com/icnmalangorg/dcsi-landing',
    project_url: 'https://edc.grabpay.id/'
  },
  {
    project_name: 'Koperasi Perikanan Mina Jaya Dashboard',
    image_src: DalangImage,
    summary: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur unde, non recusandae quia distinctio ad maxime provident blanditiis, odio atque libero perferendis doloribus neque?`,
    description: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur unde, non recusandae quia distinctio ad maxime provident blanditiis, odio atque libero perferendis doloribus neque?`,
    tech_stack: [
      techFinder('React'),
      techFinder('Vite'),
      techFinder('Axios'),
      techFinder('Tailwind CSS'),
    ],
    github_link: 'https://github.com/icnmalangorg/dcsi-landing',
    project_url: 'https://edc.grabpay.id/'
  },
  {
    project_name: 'VecSys Dashboard',
    image_src: DalangImage,
    summary: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur unde, non recusandae quia distinctio ad maxime provident blanditiis, odio atque libero perferendis doloribus neque?`,
    description: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequatur unde, non recusandae quia distinctio ad maxime provident blanditiis, odio atque libero perferendis doloribus neque?`,
    tech_stack: [
      techFinder('React'),
      techFinder('NextJS'),
      techFinder('Axios'),
      techFinder('Tailwind CSS'),
    ],
    github_link: 'https://github.com/icnmalangorg/dcsi-landing',
    project_url: 'https://edc.grabpay.id/'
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
    tooltip: "WhatsApp",
    account_id: "+62 877 8533 8563",
    url: "https://wa.me/+6287785338563",
  },
  {
    icons: LinkedinLogo,
    tooltip: "LinkedIn",
    account_id: "Farras Alif Daffa\'",
    url: "https://linkedin.com/farras-alif-daffa",
  },
  {
    icons: EmailLogo,
    tooltip: "Gmail",
    account_id: "Farras Alif Daffa\'",
    url: "mailto:farras.alifdaffa@gmail.com",
  },
  {
    icons: GithubLogo,
    tooltip: "GitHub",
    account_id: "alifbajimdal",
    url: "https://github.com/alifbajimdal",
  },
  {
    icons: InstagramLogo,
    tooltip: "Instagram",
    account_id: "@faros.adf",
    url: "https://instagram.com/faros.adf",
  },
];