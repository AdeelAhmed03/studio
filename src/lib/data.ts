import {
  Code,
  Globe,
  Palette,
  Server,
  Smartphone,
  TrendingUp,
  Award,
  Users,
  Briefcase,
  MessageCircle,
  Github,
  Linkedin,
  Twitter,
} from 'lucide-react';

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

export const techStack = [
  { name: 'React', icon: <Code className="h-8 w-8 text-accent" /> },
  { name: 'Next.js', icon: <Code className="h-8 w-8 text-accent" /> },
  { name: 'TypeScript', icon: <Code className="h-8 w-8 text-accent" /> },
  { name: 'Tailwind CSS', icon: <Palette className="h-8 w-8 text-accent" /> },
  { name: 'Node.js', icon: <Server className="h-8 w-8 text-accent" /> },
  { name: 'GSAP', icon: <TrendingUp className="h-8 w-8 text-accent" /> },
];

export const services = [
  {
    icon: <Globe className="h-10 w-10" />,
    title: 'Web Development',
    description: 'Building responsive, high-performance websites from scratch with modern technologies.',
  },
  {
    icon: <Smartphone className="h-10 w-10" />,
    title: 'App Development',
    description: 'Creating intuitive and engaging mobile applications for both iOS and Android platforms.',
  },
  {
    icon: <Palette className="h-10 w-10" />,
    title: 'UI/UX Design',
    description: 'Designing user-centric interfaces that are both beautiful and easy to use.',
  },
  {
    icon: <Server className="h-10 w-10" />,
    title: 'Backend Solutions',
    description: 'Developing robust and scalable server-side logic and APIs to power your applications.',
  },
  {
    icon: <TrendingUp className="h-10 w-10" />,
    title: 'SEO Optimization',
    description: 'Improving your website’s visibility on search engines to attract more organic traffic.',
  },
  {
    icon: <Code className="h-10 w-10" />,
    title: 'Custom Solutions',
    description: 'Providing tailored development services to meet your unique business needs.',
  },
];

export const skills = [
  { name: 'Frontend Development', level: 95 },
  { name: 'Backend Development', level: 85 },
  { name: 'UI/UX Design', level: 90 },
  { name: 'Mobile App Development', level: 80 },
  { name: 'Database Management', level: 88 },
  { name: 'DevOps', level: 75 },
];

export const processSteps = [
    {
      step: 1,
      title: 'Discovery & Strategy',
      description: 'We start by understanding your goals, audience, and project requirements to create a solid strategic foundation.',
    },
    {
      step: 2,
      title: 'Design & Prototyping',
      description: 'I design wireframes and high-fidelity mockups, focusing on creating an intuitive and visually appealing user experience.',
    },
    {
      step: 3,
      title: 'Development & aunch',
      description: 'The approved design is brought to life with clean, efficient code. After rigorous testing, your project is deployed.',
    },
    {
      step: 4,
      title: 'Support & Growth',
      description: 'I provide ongoing support and can help with future updates, ensuring your project continues to evolve and succeed.',
    },
  ];

export const testimonials = [
  {
    quote: "Working with this developer was a game-changer for our business. The final product exceeded all our expectations, and the process was incredibly smooth. Highly recommended!",
    name: 'Jane Doe',
    title: 'CEO, Tech Innovators Inc.',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    quote: "Professional, creative, and highly skilled. The attention to detail and commitment to quality is evident in every aspect of the project. I couldn't be happier with the results.",
    name: 'John Smith',
    title: 'Marketing Director, Creative Solutions',
    avatar: 'https://i.pravatar.cc/150?img=2'
  },
  {
    quote: "An exceptional developer who truly understands user experience. The new website has significantly improved our user engagement and conversion rates. A pleasure to work with.",
    name: 'Emily Johnson',
    title: 'Product Manager, Digital Ventures',
    avatar: 'https://i.pravatar.cc/150?img=3'
  },
];

export const socialLinks = [
    { name: 'GitHub', icon: <Github />, href: '#' },
    { name: 'LinkedIn', icon: <Linkedin />, href: '#' },
    { name: 'Twitter', icon: <Twitter />, href: '#' },
];
