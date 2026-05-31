import {
  Code2,
  MonitorSmartphone,
  ShieldCheck,
  LifeBuoy,
  Search,
  PenTool,
  SquareCode,
  Plug,
  WandSparkles,
  Layers3,
  Globe2,
  LayoutGrid,
  LineChart,
  Rocket,
  Lightbulb,
  Users,
  BadgeCheck,
  MessageCircleMore,
  Facebook,
  Target,
} from "lucide-react";

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Process", path: "/process" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Contact", path: "/contact" },
];

export const heroStats = [
  { value: 50, label: "Projects Delivered", suffix: "+" },
  { value: 25, label: "Happy Clients", suffix: "+" },
  { value: 3, label: "Years Experience", suffix: "+" },
  { value: 99, label: "Client Satisfaction", suffix: "%", decimals: 0 },
];

export const whyChooseUs = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Modern technologies and fresh thinking shaped into elegant digital products.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Fast, optimized, and scalable experiences that feel premium at every interaction.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    description:
      "Enterprise-grade thinking built into every delivery from the start.",
  },
  {
    icon: LifeBuoy,
    title: "Support",
    description:
      "Ongoing support, iteration, and thoughtful maintenance after launch.",
  },
];

export const featuredServices = [
  {
    icon: MonitorSmartphone,
    title: "Web Development",
    description:
      "Premium websites and product platforms built with a refined editorial sensibility.",
    highlights: [
      "Business Websites",
      "Web Applications",
      "E-Commerce Solutions",
      "API Integration",
    ],
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "Human-centered interfaces, brand systems, and interactions shaped with restraint.",
    highlights: [
      "User Research",
      "Wireframing",
      "Prototyping",
      "Design Systems",
    ],
  },
];

export const webDevelopmentServices = [
  {
    icon: Globe2,
    title: "Custom Website Development",
    description:
      "Tailored websites with strong visual hierarchy and a clear premium feel.",
    benefits: ["Editorial layout", "Responsive build", "SEO-ready structure"],
  },
  {
    icon: LayoutGrid,
    title: "Business Websites",
    description:
      "Professional online presence for brands that want to feel established from day one.",
    benefits: ["Fast launch", "Brand clarity", "Lead generation"],
  },
  {
    icon: Code2,
    title: "Web Applications",
    description:
      "Custom applications and dashboards designed for growth and day-to-day operations.",
    benefits: ["Role-based UX", "API-first design", "Secure workflows"],
  },
  {
    icon: Layers3,
    title: "E-Commerce Solutions",
    description:
      "Online stores and marketplaces crafted for confidence, speed, and conversion.",
    benefits: ["Checkout optimization", "Catalog UX", "Payment readiness"],
  },
  {
    icon: Plug,
    title: "API Integration",
    description:
      "Integrations that reduce manual work and keep systems in sync.",
    benefits: ["Automation", "System connectivity", "Reliability"],
  },
  {
    icon: LifeBuoy,
    title: "Maintenance & Support",
    description:
      "Ongoing optimization, support, and small improvements after launch.",
    benefits: ["Monitoring", "Enhancements", "Issue resolution"],
  },
];

export const uiUxDesignServices = [
  {
    icon: Search,
    title: "User Research",
    description:
      "Understand user behavior and product expectations with careful research.",
    benefits: ["Interviews", "Journey mapping", "Insights"],
  },
  {
    icon: SquareCode,
    title: "Wireframing",
    description:
      "Plan structure and user flow before the visual layer arrives.",
    benefits: ["Structure first", "UX clarity", "Fast iteration"],
  },
  {
    icon: WandSparkles,
    title: "Prototyping",
    description:
      "Interactive prototypes that validate ideas with polish and speed.",
    benefits: ["Clickable flows", "Stakeholder alignment", "Validation"],
  },
  {
    icon: MonitorSmartphone,
    title: "Web App Design",
    description:
      "Modern interfaces for dashboards and business tools that feel intuitive.",
    benefits: ["Mobile-first", "Gesture-aware UI", "Polished visuals"],
  },
  {
    icon: LineChart,
    title: "Design Systems",
    description:
      "Reusable systems that keep digital experiences cohesive as they scale.",
    benefits: ["Complex data UI", "Dashboard systems", "Workflow design"],
  },
  {
    icon: Layers3,
    title: "Design Systems",
    description:
      "Scalable component libraries that keep products consistent and easy to extend.",
    benefits: ["Reusable components", "Consistency", "Design governance"],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Understand goals, audience, and constraints before design starts.",
  },
  {
    step: "02",
    title: "Research",
    description:
      "Look at the audience, market, and product context before shaping the direction.",
  },
  {
    step: "03",
    title: "Strategy",
    description:
      "Align structure, messaging, and visual goals into one clear plan.",
  },
  {
    step: "04",
    title: "Design",
    description: "Create editorial layouts, components, and visual direction.",
  },
  {
    step: "05",
    title: "Development",
    description: "Build responsive experiences with careful motion and polish.",
  },
  {
    step: "06",
    title: "Testing",
    description:
      "Review accessibility, performance, and cross-device behavior.",
  },
  {
    step: "07",
    title: "Launch",
    description: "Ship smoothly and continue refining after release.",
  },
  {
    step: "08",
    title: "Support",
    description: "Stay available after release to keep the experience sharp.",
  },
];

export const aboutMetrics = [
  { value: 50, label: "Projects Delivered", suffix: "+" },
  { value: 25, label: "Happy Clients", suffix: "+" },
  { value: 99, label: "Client Satisfaction", suffix: "%" },
];

export const testimonials = [
  {
    name: "Aarav Mehta",
    position: "Founder",
    company: "NovaRetail",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    review:
      "Devotech Solutions translated our rough concept into a polished digital product that feels premium and performs flawlessly.",
  },
  {
    name: "Sophia Carter",
    position: "Product Director",
    company: "PulseFrame",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    review:
      "The team brought strong product thinking, excellent communication, and a design system that scaled with our roadmap.",
  },
  {
    name: "Daniel Wong",
    position: "CEO",
    company: "CloudSail",
    photo:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    review:
      "We saw a measurable improvement in conversions after launch. The attention to detail was exactly what we needed.",
  },
];

export const teamMembers = [
  {
    name: "Riya Sharma",
    role: "Founder & Creative Director",
    photo:
      "https://images.unsplash.com/photo-1550525811-e5869dd03032?auto=format&fit=crop&w=600&q=80",
    social: {
      linkedin: "#",
      github: "#",
      instagram: "#",
    },
  },
  {
    name: "Arjun Patel",
    role: "Senior Full-Stack Developer",
    photo:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=600&q=80",
    social: {
      linkedin: "#",
      github: "#",
      instagram: "#",
    },
  },
  {
    name: "Meera Iyer",
    role: "Product Strategist",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    social: {
      linkedin: "#",
      github: "#",
      instagram: "#",
    },
  },
];

export const values = [
  {
    title: "Innovation",
    description:
      "We explore ideas carefully, then shape them into meaningful experiences.",
  },
  {
    title: "Quality",
    description:
      "Every interaction is refined with performance, accessibility, and polish in mind.",
  },
  {
    title: "Transparency",
    description:
      "We communicate clearly, share progress honestly, and keep outcomes measurable.",
  },
  {
    title: "Collaboration",
    description: "We work alongside clients as partners, not just vendors.",
  },
  {
    title: "Customer Success",
    description:
      "Our goal is to create long-term product wins that compound over time.",
  },
];

export const milestones = [
  {
    year: "2022",
    title: "Company Founded",
    description:
      "Devotech Solutions began as a focused studio building clean web experiences and products.",
  },
  {
    year: "2023",
    title: "First Major Client",
    description:
      "We delivered our first full-scale platform for a growing startup brand.",
  },
  {
    year: "2024",
    title: "Expansion",
    description:
      "Our work expanded into design systems, premium websites, and product interfaces.",
  },
  {
    year: "2026",
    title: "Current Growth",
    description:
      "We continue to support ambitious companies with refined digital products.",
  },
];

export const portfolioProjects = [
  {
    title: "NovaCommerce",
    clientName: "Nova Retail",
    category: "web development",
    technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    description:
      "A luxury e-commerce storefront designed to feel polished, fast, and credible.",
    caseStudy:
      "Designed for a premium retail brand that needed a faster storefront and a stronger visual story.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
  {
    title: "PulseDesk",
    clientName: "PulseFrame",
    category: "web development",
    technologies: ["React", "Express", "Firebase", "Framer Motion"],
    description:
      "A refined operations dashboard with a calm visual language and strong hierarchy.",
    caseStudy:
      "A product dashboard built to reduce cognitive load and keep teams focused on key metrics.",
    image:
      "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
  {
    title: "StudioFlow",
    clientName: "StudioFlow Collective",
    category: "ui/ux design",
    technologies: ["Figma", "Design System", "Prototyping"],
    description:
      "A creative studio concept centered on trust, editorial rhythm, and space.",
    caseStudy:
      "An identity and interface concept for a design studio that wanted a more elevated digital presence.",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
  {
    title: "FinEdge",
    clientName: "FinEdge Capital",
    category: "web development",
    technologies: ["React", "TypeScript", "API Integration", "Tailwind CSS"],
    description:
      "A fintech interface that surfaces insights quickly without visual noise.",
    caseStudy:
      "A finance product interface focused on confidence, clarity, and quick decision-making.",
    image:
      "https://images.unsplash.com/photo-1554224154-26032e1c1b53?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
  {
    title: "RetailMuse",
    clientName: "Muse Home",
    category: "ui/ux design",
    technologies: ["User Research", "Wireframing", "Interaction Design"],
    description:
      "A retail experience concept shaped around discovery, storytelling, and conversion.",
    caseStudy:
      "A luxury retail journey that balances inspiration, product discovery, and conversion.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
  {
    title: "AgencyGrid",
    clientName: "Devotech Studio",
    category: "web development",
    technologies: ["React", "Node.js", "Tailwind CSS", "SEO"],
    description:
      "A modern agency website focused on positioning, motion, and performance.",
    caseStudy:
      "An agency site concept for a brand that wanted an editorial, premium digital presence.",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
];

export const socialLinks = [
  { label: "LinkedIn", href: "#", icon: MessageCircleMore },
  { label: "GitHub", href: "#", icon: Code2 },
  { label: "Instagram", href: "#", icon: WandSparkles },
  { label: "Facebook", href: "#", icon: Facebook },
];

export const footerServiceLinks = [
  "Web Development",
  "UI/UX Design",
  "Web Applications",
  "Maintenance & Support",
];

export const footerQuickLinks = navLinks;

export const contactDetails = {
  email: "devotechsolutions@gmail.com",
};

export const serviceOptions = [
  "Custom Website Development",
  "Business Website",
  "Web Application",
  "E-Commerce Development",
  "UI/UX Design",
  "Maintenance & Support",
];

export const projectTypeOptions = [
  "Brand Website",
  "Business Website",
  "Web Application",
  "E-Commerce Store",
  "UI/UX Design",
  "Consultation",
];

export const budgetOptions = [
  "Under $5k",
  "$5k - $10k",
  "$10k - $20k",
  "$20k - $50k",
  "$50k+",
];

export const timeSlotOptions = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "02:00 PM",
  "04:00 PM",
  "05:30 PM",
];
