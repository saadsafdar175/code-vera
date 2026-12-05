import {
  Code2,
  Database,
  Zap,
  Palette,
  Smartphone,
  Boxes,
  Sparkles,
  Workflow,
} from 'lucide-react'

export const SERVICES = [
  {
    icon: Code2,
    title: 'Website Development',
    text: 'Modern, responsive and premium websites for businesses, brands and organizations.',
  },
  {
    icon: Database,
    title: 'Management Websites & Software',
    text: 'Custom management systems for schools, madrasas, hospitals, offices and businesses.',
  },
  {
    icon: Zap,
    title: 'Product Ads & Commercial Videos',
    text: 'Creative promotional advertisements and product videos for every type of business and product.',
  },
  {
    icon: Palette,
    title: 'Graphic Designing & Branding',
    text: 'Professional logos, banners, posters, social media designs, packaging and complete brand identity.',
  },
  {
    icon: Smartphone,
    title: 'Mobile & Web Applications',
    text: 'Useful, responsive applications designed around your customers and business needs.',
  },
  {
    icon: Boxes,
    title: '3D Experiences',
    text: 'Interactive 3D visuals and immersive digital experiences for modern brands.',
  },
  {
    icon: Sparkles,
    title: 'UI/UX & Creative Design',
    text: 'Beautiful interfaces and user-friendly digital experiences that make your brand stand out.',
  },
  {
    icon: Workflow,
    title: 'Business Automation',
    text: 'Smart digital workflows, dashboards and connected solutions to improve business operations.',
  },
]

export const CONTACT_SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Other Project',
]
