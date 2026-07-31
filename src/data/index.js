// Static data for the entire Delta IT website

export const services = [
  {
    id: 'web-development',
    slug: 'web-development',
    title: 'Web Development',
    subtitle: 'High-performance web applications',
    description: 'From pixel-perfect landing pages to complex enterprise portals, we craft web experiences that convert visitors into customers.',
    icon: 'Monitor',
    features: ['Custom CMS', 'E-Commerce', 'Progressive Web Apps', 'API Development'],
    technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
    color: '#059669',
  },
  {
    id: 'mobile-app-development',
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    subtitle: 'Native & cross-platform apps',
    description: 'iOS, Android, or cross-platform — we build mobile apps that users love and businesses rely on at scale.',
    icon: 'Smartphone',
    features: ['iOS & Android', 'React Native', 'Flutter', 'App Store Optimization'],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
    color: '#0D9488',
  },
  {
    id: 'software-development',
    slug: 'software-development',
    title: 'Software Development',
    subtitle: 'Enterprise-grade solutions',
    description: 'Custom software that streamlines your operations, eliminates bottlenecks, and scales with your ambitions.',
    icon: 'Code2',
    features: ['ERP Systems', 'CRM Solutions', 'SaaS Products', 'Automation'],
    technologies: ['Python', 'Java', '.NET', 'Microservices'],
    color: '#065F46',
  },
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    subtitle: 'Experiences that delight',
    description: 'Human-centered design that combines aesthetics with function — creating interfaces that feel intuitive from the first click.',
    icon: 'Palette',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    technologies: ['Figma', 'Adobe XD', 'Framer', 'Principle'],
    color: '#047857',
  },
  {
    id: 'seo',
    slug: 'seo',
    title: 'SEO & Digital Marketing',
    subtitle: 'Visibility that drives growth',
    description: 'Data-driven SEO strategies that elevate your search rankings, attract qualified traffic, and grow your revenue.',
    icon: 'TrendingUp',
    features: ['Technical SEO', 'Content Strategy', 'Link Building', 'Analytics'],
    technologies: ['SEMrush', 'Ahrefs', 'Google Analytics', 'Search Console'],
    color: '#10B981',
  },
  {
    id: 'cloud-devops',
    slug: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Infrastructure that never sleeps',
    description: 'Reliable cloud infrastructure, CI/CD pipelines, and DevOps practices that keep your product running at peak performance.',
    icon: 'Cloud',
    features: ['AWS / GCP / Azure', 'Docker & Kubernetes', 'CI/CD Pipelines', 'Monitoring'],
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    color: '#34D399',
  }
]

export const technologies = {
  frontend: [
    { name: 'React', icon: 'SiReact', level: 'Expert' },
    { name: 'Next.js', icon: 'SiNextdotjs', level: 'Expert' },
    { name: 'Vue.js', icon: 'SiVuedotjs', level: 'Advanced' },
    { name: 'TypeScript', icon: 'SiTypescript', level: 'Expert' },
    { name: 'Tailwind CSS', icon: 'SiTailwindcss', level: 'Expert' },
    { name: 'Framer Motion', icon: 'SiFramer', level: 'Advanced' },
  ],
  backend: [
    { name: 'Node.js', icon: 'SiNodedotjs', level: 'Expert' },
    { name: 'Python', icon: 'SiPython', level: 'Expert' },
    { name: 'Django', icon: 'SiDjango', level: 'Advanced' },
    { name: 'FastAPI', icon: 'SiFastapi', level: 'Advanced' },
    { name: 'Go', icon: 'SiGo', level: 'Intermediate' },
    { name: '.NET', icon: 'SiDotnet', level: 'Advanced' },
  ],
  database: [
    { name: 'PostgreSQL', icon: 'SiPostgresql', level: 'Expert' },
    { name: 'MongoDB', icon: 'SiMongodb', level: 'Expert' },
    { name: 'Redis', icon: 'SiRedis', level: 'Advanced' },
    { name: 'MySQL', icon: 'SiMysql', level: 'Expert' },
    { name: 'Supabase', icon: 'SiSupabase', level: 'Advanced' },
    { name: 'Firebase', icon: 'SiFirebase', level: 'Advanced' },
  ],
  cloud: [
    { name: 'AWS', icon: 'SiAmazonwebservices', level: 'Expert' },
    { name: 'Google Cloud', icon: 'SiGooglecloud', level: 'Advanced' },
    { name: 'Azure', icon: 'SiMicrosoftazure', level: 'Advanced' },
    { name: 'Vercel', icon: 'SiVercel', level: 'Expert' },
    { name: 'Cloudflare', icon: 'SiCloudflare', level: 'Advanced' },
    { name: 'Netlify', icon: 'SiNetlify', level: 'Advanced' },
  ],
  devops: [
    { name: 'Docker', icon: 'SiDocker', level: 'Expert' },
    { name: 'Kubernetes', icon: 'SiKubernetes', level: 'Advanced' },
    { name: 'GitHub Actions', icon: 'SiGithubactions', level: 'Expert' },
    { name: 'Terraform', icon: 'SiTerraform', level: 'Advanced' },
    { name: 'Nginx', icon: 'SiNginx', level: 'Expert' },
    { name: 'Linux', icon: 'SiLinux', level: 'Expert' },
  ],
  mobile: [
    { name: 'React Native', icon: 'SiReact', level: 'Expert' },
    { name: 'Flutter', icon: 'SiFlutter', level: 'Advanced' },
    { name: 'Swift', icon: 'SiSwift', level: 'Advanced' },
    { name: 'Kotlin', icon: 'SiKotlin', level: 'Advanced' },
    { name: 'Expo', icon: 'SiExpo', level: 'Expert' },
    { name: 'Android Studio', icon: 'SiAndroidstudio', level: 'Advanced' },
  ]
}

export const portfolio = [
  {
    id: 1,
    title: 'Nexus Commerce Platform',
    category: 'Web Development',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    description: 'A full-featured B2B e-commerce platform handling $12M in monthly transactions with real-time inventory sync.',
    stats: { users: '50K+', uptime: '99.9%', performance: '98/100' },
    color: '#059669',
    year: '2024'
  },
  {
    id: 2,
    title: 'HealthSync Mobile App',
    category: 'Mobile Development',
    tags: ['React Native', 'Firebase', 'ML'],
    description: 'Patient-first health monitoring app with AI-powered insights, used by 3 major hospital networks.',
    stats: { downloads: '200K+', rating: '4.9★', hospitals: '12' },
    color: '#0D9488',
    year: '2024'
  },
  {
    id: 3,
    title: 'FleetOps Dashboard',
    category: 'Software Development',
    tags: ['React', 'Python', 'AWS'],
    description: 'Real-time fleet management system with predictive maintenance and route optimization for 500+ vehicles.',
    stats: { vehicles: '500+', savings: '34%', cities: '8' },
    color: '#047857',
    year: '2023'
  },
  {
    id: 4,
    title: 'Vela Design System',
    category: 'UI/UX Design',
    tags: ['Figma', 'Design System', 'Accessibility'],
    description: 'Enterprise design system with 400+ components, used across 6 product teams with a 60% reduction in design time.',
    stats: { components: '400+', teams: '6', 'time-saved': '60%' },
    color: '#065F46',
    year: '2023'
  },
  {
    id: 5,
    title: 'SkyPay Fintech App',
    category: 'Mobile Development',
    tags: ['Flutter', 'Node.js', 'Security'],
    description: 'Cross-platform payment solution with biometric auth and real-time currency conversion across 45 currencies.',
    stats: { transactions: '$2M/day', currencies: '45', security: 'ISO27001' },
    color: '#10B981',
    year: '2023'
  },
  {
    id: 6,
    title: 'AgroTrack Analytics',
    category: 'Web Development',
    tags: ['Next.js', 'Python', 'IoT'],
    description: 'Agricultural analytics platform integrating IoT sensors with predictive yield modeling for precision farming.',
    stats: { farms: '1,200+', accuracy: '92%', countries: '5' },
    color: '#34D399',
    year: '2024'
  }
]

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'CTO',
    company: 'Nexus Commerce',
    text: 'Delta IT transformed our entire digital infrastructure. The team delivered a platform that handles our peak loads flawlessly — and the code quality is exceptional.',
    rating: 5,
    avatar: 'SM'
  },
  {
    id: 2,
    name: 'James Okafor',
    role: 'Product Director',
    company: 'HealthSync',
    text: 'From wireframes to production in 14 weeks. The attention to UX detail and their mobile expertise made our app feel native on every device.',
    rating: 5,
    avatar: 'JO'
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'CEO',
    company: 'FleetOps Systems',
    text: 'We evaluated 8 agencies. Delta IT was the only team that truly understood our operational challenges before writing a single line of code.',
    rating: 5,
    avatar: 'PS'
  },
  {
    id: 4,
    name: 'Thomas Richter',
    role: 'VP Engineering',
    company: 'SkyPay',
    text: 'Phenomenal security implementation and clean architecture. Our compliance team had zero issues. Would partner with them again without hesitation.',
    rating: 5,
    avatar: 'TR'
  },
  {
    id: 5,
    name: 'Amara Chen',
    role: 'Head of Design',
    company: 'Vela Studio',
    text: "The design system they built is now our company's foundation. Every designer on the team loves working with it — it's that intuitive.",
    rating: 5,
    avatar: 'AC'
  }
]

export const blogPosts = [
  {
    id: 1,
    title: 'The Architecture Patterns Behind Scalable SaaS Products',
    excerpt: 'How leading SaaS companies structure their codebases to handle 10x growth without a complete rewrite.',
    category: 'Engineering',
    author: 'Alex Rivera',
    date: 'Jul 28, 2026',
    readTime: '8 min read',
    tag: 'Architecture',
    color: '#059669'
  },
  {
    id: 2,
    title: 'Why Your App Feels Slow (and How to Fix It)',
    excerpt: 'A practical guide to performance optimization: from Core Web Vitals to database query tuning.',
    category: 'Performance',
    author: 'Maya Patel',
    date: 'Jul 20, 2026',
    readTime: '6 min read',
    tag: 'Performance',
    color: '#0D9488'
  },
  {
    id: 3,
    title: 'Designing for Trust: UI Patterns That Build Credibility',
    excerpt: 'The invisible design decisions that make users feel safe — and the ones that silently erode confidence.',
    category: 'Design',
    author: 'Jordan Lee',
    date: 'Jul 12, 2026',
    readTime: '5 min read',
    tag: 'UX Design',
    color: '#047857'
  }
]

export const achievements = [
  { value: 350, suffix: '+', label: 'Projects Delivered', description: 'Across 12 countries' },
  { value: 98, suffix: '%', label: 'Client Retention', description: 'Year over year' },
  { value: 12, suffix: '+', label: 'Years Experience', description: 'In the industry' },
  { value: 80, suffix: '+', label: 'Expert Developers', description: 'In-house team' },
  { value: 40, suffix: '+', label: 'Enterprise Clients', description: 'Fortune 500 included' },
  { value: 99, suffix: '.9%', label: 'Uptime Guarantee', description: 'SLA commitment' }
]

export const team = [
  { name: 'Nathan Cole', role: 'CEO & Founder', initials: 'NC', expertise: '18 years in enterprise software' },
  { name: 'Leila Hassan', role: 'CTO', initials: 'LH', expertise: 'Cloud architect, ex-AWS' },
  { name: 'Marcus Webb', role: 'Head of Design', initials: 'MW', expertise: 'Human-centered design' },
  { name: 'Sonia Park', role: 'VP Engineering', initials: 'SP', expertise: 'Distributed systems' },
  { name: 'Arun Mehta', role: 'Mobile Lead', initials: 'AM', expertise: 'iOS & Android native' },
  { name: 'Claire Dubois', role: 'Head of SEO', initials: 'CD', expertise: 'Technical SEO & content' }
]

export const process = [
  { step: '01', title: 'Discover', description: 'Deep dive into your business goals, user needs, and technical requirements.' },
  { step: '02', title: 'Research', description: 'Market analysis, competitor review, and technical feasibility study.' },
  { step: '03', title: 'Design', description: 'Wireframes, prototypes, and a polished design system tailored to your brand.' },
  { step: '04', title: 'Develop', description: 'Agile sprints with weekly demos, code reviews, and transparent progress.' },
  { step: '05', title: 'Test', description: 'QA, performance testing, security audits, and real user testing.' },
  { step: '06', title: 'Deploy', description: 'Zero-downtime deployment with automated pipelines and monitoring.' },
  { step: '07', title: 'Support', description: 'Ongoing maintenance, feature updates, and dedicated technical support.' }
]

export const industries = [
  { id: 1, name: 'FinTech', icon: 'Banknote', description: 'Payment systems, trading platforms, digital banking', count: '45+ projects' },
  { id: 2, name: 'Healthcare', icon: 'HeartPulse', description: 'EHR systems, telemedicine, patient portals', count: '38+ projects' },
  { id: 3, name: 'E-Commerce', icon: 'ShoppingBag', description: 'B2B/B2C platforms, marketplaces, inventory', count: '62+ projects' },
  { id: 4, name: 'Education', icon: 'GraduationCap', description: 'LMS, e-learning platforms, virtual classrooms', count: '29+ projects' },
  { id: 5, name: 'Logistics', icon: 'Truck', description: 'Fleet management, supply chain, route optimization', count: '33+ projects' },
  { id: 6, name: 'Real Estate', icon: 'Building2', description: 'Property portals, CRM, 3D virtual tours', count: '24+ projects' },
  { id: 7, name: 'Manufacturing', icon: 'Factory', description: 'ERP systems, IoT integration, quality control', count: '19+ projects' },
  { id: 8, name: 'Hospitality', icon: 'UtensilsCrossed', description: 'Booking systems, POS, guest experience', count: '27+ projects' }
]

export const clients = [
  'TechCorp', 'Nexus', 'HealthSync', 'SkyPay', 'FleetOps', 
  'Vela', 'AgroTrack', 'BuildRight', 'FinFlow', 'DataSphere',
  'CloudPeak', 'Meridian'
]

export const navLinks = [
  {
    label: 'Services',
    href: '/services',
    mega: true,
    children: [
      { label: 'Web Development', href: '/services/web-development', icon: 'Monitor' },
      { label: 'Mobile App Development', href: '/services/mobile-app-development', icon: 'Smartphone' },
      { label: 'Software Development', href: '/services/software-development', icon: 'Code2' },
      { label: 'UI/UX Design', href: '/services/ui-ux-design', icon: 'Palette' },
      { label: 'SEO & Marketing', href: '/services/seo', icon: 'TrendingUp' },
      { label: 'Cloud & DevOps', href: '/services/cloud-devops', icon: 'Cloud' },
    ]
  },
  { label: 'Technologies', href: '/technologies' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const openPositions = [
  { title: 'Senior React Developer', department: 'Engineering', location: 'Remote / Hybrid', type: 'Full-time' },
  { title: 'Flutter Developer', department: 'Mobile', location: 'Remote', type: 'Full-time' },
  { title: 'UI/UX Designer', department: 'Design', location: 'On-site', type: 'Full-time' },
  { title: 'DevOps Engineer', department: 'Infrastructure', location: 'Remote', type: 'Full-time' },
  { title: 'Python Backend Developer', department: 'Engineering', location: 'Remote / Hybrid', type: 'Full-time' },
  { title: 'SEO Specialist', department: 'Marketing', location: 'On-site', type: 'Full-time' },
]

export const faqs = [
  {
    q: 'How long does a typical project take?',
    a: 'Project timelines vary by scope. A landing page takes 2–4 weeks, a web app 8–16 weeks, and complex enterprise systems 4–9 months. We\'ll give you an accurate estimate after our discovery session.'
  },
  {
    q: 'Do you work with startups or only enterprises?',
    a: 'Both. We work with funded startups building their MVP, scale-ups growing their product, and enterprises modernizing legacy systems. Our process adapts to your stage and budget.'
  },
  {
    q: 'What does your pricing look like?',
    a: 'We offer fixed-price projects for well-defined scopes and time-and-material for evolving products. We\'re transparent — no hidden costs. Schedule a call and we\'ll give you a clear ballpark on day one.'
  },
  {
    q: 'Who will be working on my project?',
    a: 'You get a dedicated team: a project manager, senior developer(s), a designer, and a QA engineer. No juniors doing senior work. Your team lead will be your direct contact throughout.'
  },
  {
    q: 'Do you provide post-launch support?',
    a: 'Yes. We offer flexible support plans: bug fixing, feature additions, performance monitoring, and infrastructure management. We prefer long-term partnerships over one-off projects.'
  },
  {
    q: 'Can you work with our existing codebase?',
    a: 'Absolutely. We regularly audit and improve existing codebases, migrate legacy systems, and integrate new features into established products. A code audit is always our first step.'
  }
]
