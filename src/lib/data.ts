import type { Project, Testimonial, PricingPlan } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "1", title: "Obsidian Finance App", slug: "obsidian-finance",
    description: "A premium wealth management platform with dark luxury UI and real-time analytics.",
    longDescription: "Full redesign of a fintech platform focusing on clarity, trust, and premium feel. Implemented a complete design system, onboarding flows, and data visualization components.",
    category: "ui-ux", tags: ["Fintech", "Dashboard", "Design System"],
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"],
    featured: true, order: 1, status: "published",
    techStack: ["Figma", "React", "TypeScript", "Framer Motion"],
    year: 2024, client: "Obsidian Capital", createdAt: "2024-01-01", updatedAt: "2024-01-01",
  },
  {
    id: "2", title: "Lumina Brand Identity", slug: "lumina-brand",
    description: "Complete brand identity for a luxury skincare startup — logo, guidelines, packaging.",
    longDescription: "Created a sophisticated brand identity from scratch including logo design, color palette, typography system, and comprehensive brand guidelines.",
    category: "branding", tags: ["Branding", "Identity", "Packaging"],
    coverImage: "https://images.unsplash.com/photo-1586880244406-556ebe35f282?w=800&q=80",
    featured: true, order: 2, status: "published",
    techStack: ["Illustrator", "Photoshop", "InDesign"],
    year: 2024, client: "Lumina Beauty", createdAt: "2024-02-01", updatedAt: "2024-02-01",
  },
  {
    id: "3", title: "Nexus SaaS Platform", slug: "nexus-saas",
    description: "Full-stack SaaS with authentication, billing, and a stunning marketing site.",
    category: "fullstack", tags: ["SaaS", "Next.js", "Stripe"],
    coverImage: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    featured: true, order: 3, status: "published",
    techStack: ["Next.js", "TypeScript", "Firebase", "Stripe"],
    year: 2024, client: "Nexus Labs", createdAt: "2024-03-01", updatedAt: "2024-03-01",
  },
  {
    id: "4", title: "Aura Mobile App", slug: "aura-mobile",
    description: "Meditation and wellness app with stunning glassmorphism UI for iOS & Android.",
    category: "mobile", tags: ["Mobile", "iOS", "Wellness"],
    coverImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    featured: false, order: 4, status: "published",
    techStack: ["React Native", "Figma", "Expo"],
    year: 2024, client: "Aura Wellness", createdAt: "2024-04-01", updatedAt: "2024-04-01",
  },
  {
    id: "5", title: "Forge Architecture Site", slug: "forge-architecture",
    description: "Award-winning portfolio site for a boutique architecture firm with 3D parallax.",
    category: "web-design", tags: ["Architecture", "Portfolio", "3D"],
    coverImage: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80",
    featured: false, order: 5, status: "published",
    techStack: ["Next.js", "Three.js", "GSAP", "Framer Motion"],
    year: 2023, client: "Forge Studio", createdAt: "2023-11-01", updatedAt: "2023-11-01",
  },
  {
    id: "6", title: "Pulse E-commerce", slug: "pulse-ecommerce",
    description: "High-converting fashion e-commerce store with editorial-style product showcases.",
    category: "web-development", tags: ["E-commerce", "Fashion", "Shopify"],
    coverImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    featured: false, order: 6, status: "published",
    techStack: ["Next.js", "Shopify", "Tailwind CSS"],
    year: 2023, client: "Pulse Fashion", createdAt: "2023-10-01", updatedAt: "2023-10-01",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1", name: "Sarah Chen", role: "Founder & CEO", company: "Lumina Beauty",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    content: "Alex transformed our brand identity with a fresh, modern aesthetic that truly resonates with our audience. The attention to detail is extraordinary.",
    rating: 5, featured: true, createdAt: "2024-01-01",
  },
  {
    id: "2", name: "Marcus Webb", role: "Lead Engineer", company: "Nexus Labs",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marcus",
    content: "From concept to execution, Alex's creativity and technical depth exceeded every expectation. Our platform conversion rate doubled after the redesign.",
    rating: 5, featured: true, createdAt: "2024-02-01",
  },
  {
    id: "3", name: "Elena Rossi", role: "Director of Sales", company: "Forge Studio",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=elena",
    content: "Our website UI is now sleek and intuitive, thanks to Alex's expertise in digital design. The animations are absolutely cinematic.",
    rating: 5, featured: true, createdAt: "2024-03-01",
  },
  {
    id: "4", name: "David Kim", role: "CMO", company: "Pulse Fashion",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
    content: "Working with Alex was a game-changer. The e-commerce experience they built is beautiful and our sales numbers prove it — 40% uplift in 3 months.",
    rating: 5, featured: false, createdAt: "2024-04-01",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "basic", name: "Starter", description: "Start Your Journey",
    monthlyPrice: 2990, yearlyPrice: 2390,
    features: [
      "Brand consultation session",
      "Access to design resources",
      "One revision on initial concept",
      "Basic chat support",
      "Brand color palette",
    ],
    popular: false, cta: "Get Started", order: 1,
  },
  {
    id: "pro", name: "Professional", description: "Elevate Your Brand",
    monthlyPrice: 4990, yearlyPrice: 3990,
    features: [
      "Full brand identity design",
      "UI/UX design for website or app",
      "Up to 5 revisions",
      "Brand guidelines & assets",
      "Priority support",
      "Source files included",
    ],
    popular: true, cta: "Most Popular", order: 2,
  },
  {
    id: "enterprise", name: "Enterprise", description: "Complete Solution",
    monthlyPrice: 6990, yearlyPrice: 5590,
    features: [
      "Custom brand strategy & identity",
      "Digital experience design",
      "Unlimited revisions",
      "Priority dedicated support",
      "Monthly strategy calls",
      "White-glove onboarding",
    ],
    popular: false, cta: "Contact Sales", order: 3,
  },
];

export const SERVICES = [
  {
    icon: "🎨",
    title: "Brand Identity",
    description: "Strategic visual identities that communicate your brand's essence and differentiate you from the crowd.",
    features: ["Logo Design", "Color Systems", "Typography", "Brand Guidelines"],
    startingPrice: 2990,
  },
  {
    icon: "✦",
    title: "UI/UX Design",
    description: "Intuitive, beautiful interfaces designed to convert visitors into customers and reduce friction at every touchpoint.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    startingPrice: 3990,
  },
  {
    icon: "⬡",
    title: "Web Development",
    description: "High-performance, pixel-perfect websites built with modern tech stacks and optimized for every device.",
    features: ["Next.js / React", "Animations", "CMS Integration", "SEO Optimized"],
    startingPrice: 4990,
  },
  {
    icon: "◈",
    title: "Digital Strategy",
    description: "Data-driven strategies that align your digital presence with business goals and customer journeys.",
    features: ["Brand Audit", "Competitive Analysis", "Roadmapping", "Analytics"],
    startingPrice: 1990,
  },
];

export const STATS = [
  { label: "Projects Completed", value: 120, suffix: "+" },
  { label: "Happy Clients", value: 85, suffix: "+" },
  { label: "Awards Won", value: 12 },
  { label: "Years Experience", value: 7, suffix: "+" },
];

export const SKILLS = [
  { name: "UI/UX Design", level: 98 },
  { name: "Brand Identity", level: 95 },
  { name: "Web Development", level: 88 },
  { name: "Motion Design", level: 82 },
  { name: "Design Systems", level: 92 },
  { name: "3D & Illustration", level: 75 },
];

export const PROCESS_STEPS = [
  { number: "01", title: "Discovery", description: "Deep dive into your brand, goals, and audience to create a strategic foundation." },
  { number: "02", title: "Strategy", description: "Define the visual language, positioning, and creative direction for your project." },
  { number: "03", title: "Design", description: "Craft stunning visuals with pixel-perfect precision and purposeful aesthetics." },
  { number: "04", title: "Deliver", description: "Handoff all assets with documentation, ensuring seamless implementation." },
];

export const MARQUEE_ITEMS = [
  "Brand Identity", "UI/UX Design", "Web Development", "Motion Design",
  "Digital Strategy", "Design Systems", "Typography", "Visual Identity",
  "Brand Identity", "UI/UX Design", "Web Development", "Motion Design",
  "Digital Strategy", "Design Systems", "Typography", "Visual Identity",
];

export const FAQS = [
  {
    question: "What's your typical project timeline?",
    answer: "Project timelines vary based on scope. Brand identity projects typically take 2–4 weeks, UI/UX design 3–6 weeks, and full web development 4–8 weeks. Rush delivery is available for select projects.",
  },
  {
    question: "Do you work with startups or only established brands?",
    answer: "I work with both! From seed-stage startups needing their first brand identity to established companies ready for a refresh. Every project gets the same level of dedication.",
  },
  {
    question: "What's included in the brand identity package?",
    answer: "The brand identity package includes logo design (primary, secondary, icon), color palette, typography system, brand guidelines PDF, and all source files in AI, EPS, PNG, and SVG formats.",
  },
  {
    question: "Do you offer ongoing retainer work?",
    answer: "Yes! I offer monthly retainer agreements for clients who need consistent design support. Retainers include a set number of hours per month with priority scheduling.",
  },
  {
    question: "What happens if I'm not happy with the initial concepts?",
    answer: "Your satisfaction is my priority. All packages include at least one round of revisions. If the initial concepts miss the mark, we'll dig deeper into your brief and iterate until it's perfect.",
  },
];

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const ARC_IMAGES = [
  "https://images.unsplash.com/photo-1615873968403-89e068629265?w=300&q=80",
  "https://images.unsplash.com/photo-1614332287897-cdc485fa562d?w=300&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80",
  "https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?w=300&q=80",
  "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&q=80",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&q=80",
];

export const PARTNER_LOGOS = [
  "DesignCo", "StudioBlox", "NexusHQ", "PixelForge", "VectorBase",
  "CraftLabs", "ShapeWorks", "DesignCo", "StudioBlox", "NexusHQ",
  "PixelForge", "VectorBase", "CraftLabs", "ShapeWorks",
];
