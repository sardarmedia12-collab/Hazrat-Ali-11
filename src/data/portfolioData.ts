import { Project, SkillItem, ServiceItem, Testimonial, ProcessStep } from '../types/portfolio';

// Local images for Hazrat Ali's portfolio (using user's uploaded studio photo)
export const PORTRAIT_IMAGE = '/assets/aistudio/1792005162367_4e5634d1.jpg';
export const ABOUT_IMAGE = '/assets/aistudio/1792005162367_4e5634d1.jpg';
export const PROJECT_3D_AI_IMAGE = '/src/assets/images/project_3d_ai_agent_1791959114156.jpg';
export const PROJECT_SAAS_IMAGE = '/src/assets/images/project_saas_dashboard_1791959113411.jpg';

export const PERSONAL_INFO = {
  name: 'Hazrat Ali',
  title: 'AI Automation Specialist & Website Developer',
  tagline: 'Architecting intelligent workflow automations, custom AI voice agents, and modern high-conversion websites for high-growth businesses.',
  shortBio: 'I specialize in bridging cutting-edge artificial intelligence with robust web engineering. From voice agents that handle customer inbound 24/7 to automated multi-app pipelines and responsive web platforms, I build systems that save hundreds of operational hours.',
  location: 'Remote · Worldwide Availability',
  experienceYears: '5+',
  workflowsAutomated: '140+',
  hoursSavedMonthly: '480+',
  email: 'hazrat.ali.developer@gmail.com',
  social: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
    calendly: 'https://calendly.com',
  }
};

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'ai-voice-agent',
    title: 'Autonomous AI Voice Agent & Receptionist',
    subtitle: 'Zero-latency voice agent with calendar booking & CRM synchronization',
    category: 'voice_agent',
    image: PROJECT_3D_AI_IMAGE,
    summary: 'A real-time inbound & outbound AI voice system integrated with ElevenLabs and Twilio, capable of answering salon & clinic callers, booking appointments, and auto-updating Google Calendar and HubSpot.',
    metrics: [
      { label: 'Latency', value: '<480ms' },
      { label: 'Call Resolution', value: '88%' },
      { label: 'Weekly Hours Saved', value: '32 hrs' },
      { label: 'No-Show Reduction', value: '42%' }
    ],
    technologies: ['ElevenLabs API', 'Twilio Voice', 'Python', 'FastAPI', 'Google Calendar API', 'HubSpot'],
    deliverables: [
      'Sub-500ms voice pipeline with natural turn-taking and interruption handling',
      'Dynamic appointment slot confirmation with automated SMS reminder',
      'Multi-lingual language support with tone calibration'
    ],
    caseStudy: {
      client: 'Apex Medical & Wellness Clinic',
      challenge: 'Staff spent 4+ hours daily answering repetitive scheduling calls, resulting in 20% missed calls during peak service hours.',
      solution: 'Deployed a custom AI Voice Agent acting as a 24/7 virtual receptionist connected to their live booking database.',
      roi: 'Captured $18,400 in previously lost bookings during the first 60 days, with 88% of calls handled without human intervention.'
    }
  },
  {
    id: 'financehub-saas',
    title: 'FinanceHub Enterprise Web Platform',
    subtitle: 'High-performance financial analytics portal & client portal',
    category: 'web_development',
    image: PROJECT_SAAS_IMAGE,
    summary: 'A futuristic web platform engineered with Next.js and Tailwind CSS featuring interactive financial charting, automated statement generation, and secure role-based dashboard access.',
    metrics: [
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Load Time', value: '0.6s' },
      { label: 'User Retention', value: '+35%' },
      { label: 'Mobile Optimized', value: '100%' }
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Next.js', 'PostgreSQL', 'Chart.js'],
    deliverables: [
      'Glassmorphic dark UI design system with responsive layouts',
      'Instant tabular reporting with CSV and PDF automated exports',
      'Encrypted client portal with granular role permissions'
    ],
    caseStudy: {
      client: 'Vanguard Capital Partners',
      challenge: 'Legacy portal had 4-second initial load times and poor mobile usability, causing high bounce rates among executive clients.',
      solution: 'Engineered a modern web platform with static server generation, glassmorphism aesthetics, and instant data queries.',
      roi: 'Reduced bounce rate by 54% and increased daily active sessions by 3.2x across desktop and tablet.'
    }
  },
  {
    id: 'omnichannel-automation',
    title: 'Omnichannel Business Automation & CRM Pipeline',
    subtitle: 'End-to-end workflow automating lead intake, invoicing, and fulfillment',
    category: 'ai_automation',
    image: PROJECT_3D_AI_IMAGE,
    summary: 'A multi-branch autonomous pipeline built with n8n and Make.com that connects website form submissions, WhatsApp inquiries, Stripe payments, and Airtable records automatically.',
    metrics: [
      { label: 'Manual Errors', value: '0%' },
      { label: 'Speed-to-Lead', value: '<15s' },
      { label: 'Operations Saved', value: '110 hrs/mo' },
      { label: 'Uptime', value: '99.98%' }
    ],
    technologies: ['n8n Self-Hosted', 'Make.com', 'Stripe API', 'OpenAI GPT-4o', 'Airtable', 'Slack Webhooks'],
    deliverables: [
      'Automated lead qualification and instant WhatsApp/Email outreach',
      'Dynamic invoice creation in Stripe upon contract approval',
      'Internal Slack notification bot with one-click actions'
    ],
    caseStudy: {
      client: 'Solstice Creative Agency',
      challenge: 'Account managers were manually transferring lead data across 4 disparate tools, taking up to 6 hours to respond to new inquiries.',
      solution: 'Built an autonomous orchestration engine that enriches leads with AI, assigns project tiers, and dispatches automated briefs.',
      roi: 'Average lead response time dropped from 6 hours to 12 seconds, resulting in a 65% increase in booked discovery calls.'
    }
  }
];

export const SKILLS_LIST: SkillItem[] = [
  { name: 'Python', iconName: 'Terminal', category: 'automation', proficiency: 95, highlight: 'Automation scripts & AI agents', hexColor: '#38bdf8' },
  { name: 'OpenAI & Claude API', iconName: 'Sparkles', category: 'ai', proficiency: 92, highlight: 'Prompt engineering & function calling', hexColor: '#2dd4bf' },
  { name: 'n8n & Make.com', iconName: 'Workflow', category: 'automation', proficiency: 96, highlight: 'Complex multi-node workflows', hexColor: '#06b6d4' },
  { name: 'React & Next.js', iconName: 'Code', category: 'web', proficiency: 94, highlight: 'Modern full-stack web platforms', hexColor: '#60a5fa' },
  { name: 'ElevenLabs & Twilio', iconName: 'PhoneCall', category: 'ai', proficiency: 90, highlight: 'Conversational voice bots', hexColor: '#818cf8' },
  { name: 'TypeScript', iconName: 'FileCode2', category: 'web', proficiency: 92, highlight: 'Type-safe scalable frontends', hexColor: '#38bdf8' },
  { name: 'Tailwind CSS', iconName: 'Palette', category: 'web', proficiency: 98, highlight: 'Futuristic glassmorphism design', hexColor: '#2dd4bf' },
  { name: 'PostgreSQL & Supabase', iconName: 'Database', category: 'cloud', proficiency: 88, highlight: 'Relational data modeling', hexColor: '#06b6d4' },
  { name: 'Docker & Cloud VPS', iconName: 'Server', category: 'cloud', proficiency: 86, highlight: 'Containerized agent deployments', hexColor: '#60a5fa' },
  { name: 'FastAPI & REST APIs', iconName: 'Cpu', category: 'automation', proficiency: 91, highlight: 'High-speed async backend services', hexColor: '#818cf8' },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'ai-automation',
    title: 'AI Workflow Automation',
    shortDesc: 'Automate repetitive workflows across your CRM, email, billing, and spreadsheets.',
    fullDesc: 'End-to-end design and implementation of automated pipelines using n8n, Make.com, and custom Python scripts. Eliminate manual data entry, connect siloed tools, and streamline lead qualification.',
    iconName: 'Workflow',
    features: ['Multi-app data synchronization', 'Automated lead triage & enrichment', 'Stripe & invoicing auto-flow', 'Slack/Discord internal bots'],
    outcome: 'Saves 20–40 hours per team member every month with zero human data-entry error.'
  },
  {
    id: 'web-development',
    title: 'Modern Web Development',
    shortDesc: 'Ultra-fast, responsive websites with futuristic aesthetics and clean code.',
    fullDesc: 'Crafting premium web applications using React, Next.js, and modern styling. Optimized for sub-second page loads, mobile responsiveness, accessibility, and high conversion rates.',
    iconName: 'Laptop',
    features: ['Modern glassmorphic UI systems', 'Full mobile responsive layouts', 'SEO and Core Web Vitals optimization', 'Custom client portals & dashboards'],
    outcome: 'Elevates brand authority and increases visitor-to-lead conversion rates.'
  },
  {
    id: 'voice-agents',
    title: 'AI Voice Agents & Chatbots',
    shortDesc: 'Intelligent conversational voice receptionists and customer support agents.',
    fullDesc: 'Deploying sub-second natural voice agents powered by ElevenLabs, OpenAI Realtime, and Twilio. They handle incoming phone calls, qualify customers, schedule appointments, and resolve support queries.',
    iconName: 'Bot',
    features: ['Natural voice phone agents', 'Live calendar booking integration', 'Knowledge-grounded customer chatbots', 'Multi-channel WhatsApp & Web chat'],
    outcome: 'Never miss an inbound lead again, operating 24 hours a day, 7 days a week.'
  },
  {
    id: 'api-integrations',
    title: 'API & Systems Integration',
    shortDesc: 'Seamless bridges connecting proprietary software, cloud databases, and AI models.',
    fullDesc: 'Custom backend integration connecting your proprietary tools, CRM (HubSpot, Salesforce), payment gateways, and AI models via resilient webhooks and RESTful microservices.',
    iconName: 'Layers',
    features: ['Custom REST & GraphQL endpoints', 'Webhook listeners & error handling', 'Secure OAuth & token auth', 'Database migrations & backups'],
    outcome: 'Flawless interoperability across your business software stack without data silos.'
  }
];

export const WORK_PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Audit',
    subtitle: 'System & Bottleneck Mapping',
    description: 'We analyze your current business workflows, manual time sinks, and website requirements to pinpoint high-ROI automation and web opportunities.',
    deliverables: ['Operational Bottleneck Audit', 'ROI Feasibility Matrix', 'Scope & Architecture Roadmap']
  },
  {
    step: '02',
    title: 'Architecture & Strategy',
    subtitle: 'Blueprint & Data Flow Design',
    description: 'Designing the comprehensive system schema: API data contracts, conversational voice prompt flows, database entities, and visual wireframes.',
    deliverables: ['Workflow Topology Diagram', 'Voice Agent Script & Logic Tree', 'High-Fidelity Component Wireframe']
  },
  {
    step: '03',
    title: 'AI & Web Engineering',
    subtitle: 'Rapid Implementation & Coding',
    description: 'Writing robust production code, implementing n8n automation nodes, connecting LLM prompts, and developing sleek responsive web interfaces.',
    deliverables: ['Production Web Application', 'Configured Automation Pipelines', 'Trained & Grounded AI Agent']
  },
  {
    step: '04',
    title: 'Automated Testing',
    subtitle: 'Edge-Case & Resilience QA',
    description: 'Stress-testing the voice agent audio latency, error fallback scenarios, webhook timeouts, responsive breakpoints, and security permissions.',
    deliverables: ['Sub-500ms Latency Verification', 'Fail-Safe Fallback Triggers', 'Cross-Device QA Report']
  },
  {
    step: '05',
    title: 'Deployment & Scale',
    subtitle: 'Live Launch & Team Handover',
    description: 'Seamless deployment with cloud monitoring, automated backup pipelines, comprehensive documentation, and team training.',
    deliverables: ['Live System Handover', 'Loom Walkthrough Tutorials', '30-Day Monitoring & Tuning']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Marcus Vance',
    role: 'Founder & Managing Director',
    company: 'Apex Health Group',
    avatar: 'MV',
    content: "Hazrat built an AI voice receptionist for our multi-location clinics. We went from missing 20+ calls every single weekend to capturing every appointment inquiry automatically. Truly game-changing.",
    metric: 'Saved 35 hrs/week on phone bookings'
  },
  {
    id: 'test-2',
    name: 'Elena Rostova',
    role: 'Chief Technology Officer',
    company: 'Stratum SaaS Logistics',
    avatar: 'ER',
    content: "Hazrat's work ethic and depth in both Next.js web development and n8n pipelines is phenomenal. The new customer analytics platform he designed is lightning fast and our enterprise clients love the clean glass UI.",
    metric: 'Boosted client retention by +28%'
  },
  {
    id: 'test-3',
    name: 'David Keller',
    role: 'Operations Director',
    company: 'Nexus Creative Studio',
    avatar: 'DK',
    content: "He eliminated the chaotic manual handoffs between our sales team and fulfillment. The automated CRM sync and proposal generator paid for itself within the first three weeks of going live.",
    metric: '100% manual data entry eliminated'
  }
];
