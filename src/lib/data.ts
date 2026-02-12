import React from 'react';
import {
  Code,
  Globe,
  Palette,
  Github,
  Linkedin,
  Twitter,
  Settings,
  BrainCircuit,
  DatabaseZap,
  BarChart,
  FunctionSquare,
} from 'lucide-react';
import {
  PythonIcon,
  FastApiIcon,
  NextJSIcon,
  ReactIcon,
  NodeJSIcon,
  MongoDBIcon,
  ExpressIcon,
  PostgreSQLIcon,
  SupabaseIcon,
  RLangIcon,
  MarkdownIcon,
  DockerIcon,
  KubernetesIcon,
  OpenAIIcon,
  N8nIcon,
  AWSIcon,
  GoogleCloudIcon,
  AzureIcon,
} from './icons';

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

export const techStack = [
  { name: 'Python', icon: PythonIcon },
  { name: 'FastAPI', icon: FastApiIcon },
  { name: 'Next.js', icon: NextJSIcon },
  { name: 'React', icon: ReactIcon },
  { name: 'Node.js', icon: NodeJSIcon },
  { name: 'MongoDB', icon: MongoDBIcon },
  { name: 'Express.js', icon: ExpressIcon },
  { name: 'PostgreSQL', icon: PostgreSQLIcon },
  { name: 'Supabase', icon: SupabaseIcon },
  { name: 'R', icon: RLangIcon },
  { name: 'Markdown', icon: MarkdownIcon },
  { name: 'Docker', icon: DockerIcon },
  { name: 'Kubernetes', icon: KubernetesIcon },
  { name: 'OpenAI', icon: OpenAIIcon },
  { name: 'n8n', icon: N8nIcon },
  { name: 'AWS', icon: AWSIcon },
  { name: 'Google Cloud', icon: GoogleCloudIcon },
  { name: 'Microsoft Azure', icon: AzureIcon },
];

export const services = [
  {
    icon: BrainCircuit,
    title: 'Agentic AI Engineering',
    description: 'Designing and deploying autonomous AI agents and workflows that automate complex decision-making processes.',
  },
  {
    icon: Code,
    title: 'Full-Stack Software Development',
    description: 'Building robust, scalable web applications and software systems with a focus on clean, maintainable code.',
  },
  {
    icon: DatabaseZap,
    title: 'Data Science & Analytics',
    description: 'Transforming raw data into actionable strategies using SQL, R, and Tableau to inform product development.',
  },
  {
    icon: FunctionSquare,
    title: 'Machine Learning Integration',
    description: 'Implementing supervised learning models, including regression and classification, to add predictive power to applications.',
  },
  {
    icon: Settings,
    title: 'Spec-Driven Design',
    description: 'Drafting and executing technical specifications to ensure software projects are delivered on time and according to business logic.',
  },
  {
    icon: Globe,
    title: 'Web Solutions',
    description: 'Architecting comprehensive web solutions that are scalable, data-informed, and ready for the future.',
  },
];

export const skills = [
    { name: 'Agentic AI', level: 90 },
    { name: 'Software Development (React/Next.js)', level: 95 },
    { name: 'Spec-Driven Design', level: 85 },
    { name: 'Data Science (SQL, R, Tableau)', level: 88 },
    { name: 'Supervised Machine Learning', level: 80 },
    { name: 'Business Development & Insights', level: 75 },
];

export const processSteps = [
    {
      step: 1,
      title: 'Specification & Strategy',
      description: 'We define clear business objectives and technical requirements, creating a strategic spec for development.',
    },
    {
      step: 2,
      title: 'System Architecture',
      description: 'I design a scalable and robust architecture, whether for a data pipeline or a full-stack application.',
    },
    {
      step: 3,
      title: 'Development & Integration',
      description: 'Building out the features with clean code, integrating AI models and data sources as needed.',
    },
    {
      step: 4,
      title: 'Deployment & Optimization',
      description: 'After rigorous testing, the system is deployed. I provide ongoing support to optimize and scale.',
    },
  ];

export const testimonials = [
  {
    quote: "Adeel is a game-changer. The final product exceeded all our expectations, and the process was incredibly smooth. Highly recommended!",
    name: 'Jane Doe',
    title: 'CEO, Tech Innovators Inc.',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    quote: "Professional, creative, and highly skilled. Adeel's attention to detail and commitment to quality is evident in every aspect of the project. I couldn't be happier with the results.",
    name: 'John Smith',
    title: 'Marketing Director, Creative Solutions',
    avatar: 'https://i.pravatar.cc/150?img=2'
  },
  {
    quote: "An exceptional developer who truly understands user experience. The new website has significantly improved our user engagement. A pleasure to work with.",
    name: 'Emily Johnson',
    title: 'Product Manager, Digital Ventures',
    avatar: 'https://i.pravatar.cc/150?img=3'
  },
];

export const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com/AdeelAhmed03' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/adeel-ahmed-004002279' },
    { name: 'Twitter', icon: Twitter, href: 'https://x.com/adeelahmed0347' },
];
