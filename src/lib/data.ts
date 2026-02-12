import {
  Code,
  Globe,
  Palette,
  Server,
  Database,
  Github,
  Linkedin,
  Twitter,
  Settings,
} from 'lucide-react';

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

export const techStack = [
  { name: 'React', icon: Code },
  { name: 'Next.js', icon: Code },
  { name: 'Node.js', icon: Server },
  { name: 'Express.js', icon: Server },
  { name: 'MongoDB', icon: Database },
  { name: 'Tailwind CSS', icon: Palette },
];

export const services = [
  {
    icon: Code,
    title: 'Frontend Development',
    description: 'Building beautiful, responsive, and high-performance user interfaces with React and Next.js.',
  },
  {
    icon: Server,
    title: 'Backend Development',
    description: 'Creating robust and scalable server-side applications and APIs using Node.js and Express.',
  },
  {
    icon: Globe,
    title: 'Full-Stack Applications',
    description: 'Developing end-to-end MERN stack applications, from the database to the user interface.',
  },
  {
    icon: Code,
    title: 'API Development',
    description: 'Designing and building RESTful APIs to connect your frontend to backend services.',
  },
  {
    icon: Database,
    title: 'Database Management',
    description: 'Working with MongoDB to design schemas and manage data effectively for your applications.',
  },
  {
    icon: Settings,
    title: 'Web Maintenance',
    description: 'Providing ongoing support and maintenance to ensure your applications are running smoothly.',
  },
];

export const skills = [
  { name: 'JavaScript/TypeScript', level: 95 },
  { name: 'React / Next.js', level: 90 },
  { name: 'Node.js / Express.js', level: 85 },
  { name: 'MongoDB', level: 88 },
  { name: 'Tailwind CSS', level: 90 },
  { name: 'RESTful APIs', level: 85 },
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
      description: 'I design wireframes and mockups, focusing on creating an intuitive and appealing user experience.',
    },
    {
      step: 3,
      title: 'Development & Launch',
      description: 'The approved design is brought to life with clean, efficient code. After rigorous testing, your project is deployed.',
    },
    {
      step: 4,
      title: 'Support & Growth',
      description: 'I provide ongoing support and can help with future updates, ensuring your project continues to succeed.',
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
    { name: 'GitHub', icon: Github, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/adeel-ahmed-004002279' },
    { name: 'Twitter', icon: Twitter, href: '#' },
];
