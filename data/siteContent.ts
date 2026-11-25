export type Cta = { label: string; href: string };

/* ---------------------------------------------------------------------------
 * GLOBAL: NAVBAR & FOOTER
 * ------------------------------------------------------------------------- */
export const globalContent = {
  nav: {
    links: [
      { id: "solutions", label: "Solutions", href: "/solutions" },
      { id: "products", label: "Products", href: "/products" },
      { id: "about", label: "About", href: "/about" },
      { id: "process", label: "Process", href: "/process" },
      { id: "contact", label: "Contact", href: "/contact" },
    ],
    cta: { label: "Start a Conversation", href: "/contact" },
  },
  footer: {
    tagline:
      "Zinfell — Your Trusted AI Engineering Partner for Intelligent Agents, SaaS Systems, and Custom AI Platforms.",
    columns: [
      {
        title: "Solutions",
        links: [
          { label: "Custom B2B AI Agents", href: "/solutions" },
          { label: "Embedded SaaS Intelligence", href: "/solutions" },
          { label: "Workflow & Data Automation", href: "/solutions" },
        ],
      },
      {
        title: "Products",
        links: [
          { label: "ZevioDesk", href: "/products" },
          { label: "AI Audiobook Studio", href: "/products" },
          { label: "Virtual Try-On", href: "/products" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About Zinfell", href: "/about" },
          { label: "Our Process", href: "/process" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
    email: "support@zinfell.com",
    availability: "Partnering With B2B & SaaS Organizations Worldwide",
  },
};

/* ---------------------------------------------------------------------------
 * PAGE 1: HOME
 * ------------------------------------------------------------------------- */
export const homeContent = {
  metadata: {
    title: "Zinfell | Trusted AI Solutions & Custom AI Systems for B2B & SaaS",
    description:
      "Build the future of your business with a trusted AI partner. Zinfell designs custom B2B AI agents, embedded SaaS copilots, and intelligent automation systems engineered for speed, precision, and resilience.",
  },
  hero: {
    badge: "AI Engineering & Solutions Partner • B2B & SaaS",
    headline: "Build the Future of Your Business With a Trusted AI Partner.",
    subheadline:
      "AI creates real advantage when it is shaped around your workflows, existing tools, and growth ambitions. From custom B2B AI agents to specialized generative platforms, we engineer intelligent systems designed for speed, precision, and long-term ownership.",
    primaryCta: { label: "Book an AI Architecture Call", href: "/contact" },
    secondaryCta: { label: "Explore Our Solutions", href: "/solutions" },
  },
  capabilities: [
    {
      id: "tailored-stack",
      title: "Tailored to Your Stack",
      description: "Seamless Integration With Your Existing Tools & Data",
    },
    {
      id: "multilingual",
      title: "50+ Languages",
      description: "Natural Multilingual Text, Voice & Reasoning",
    },
    {
      id: "privacy",
      title: "Enterprise Data Privacy",
      description: "Zero-Retention APIs & Private Deployment Options",
    },
    {
      id: "ownership",
      title: "Full Code Ownership",
      description: "Custom-Engineered Systems With Zero Lock-In",
    },
  ],
  deliver: {
    eyebrow: "What We Deliver",
    headline: "Intelligent Systems Designed Around Your Business Landscape.",
    subheadline:
      "We solve high-friction operational and product challenges—turning your existing workflows, data, and software into scalable AI advantages.",
    pillars: [
      {
        id: "b2b-agents",
        title: "Custom B2B AI Agents",
        description:
          "Autonomous agents tailored to your business rules that handle sales qualification, customer support, onboarding, and daily operations across Web, Slack, WhatsApp, and Email.",
      },
      {
        id: "embedded-saas",
        title: "Embedded AI for B2B SaaS",
        description:
          "Enhance your software product with in-app AI copilots, natural-language search, and automated workflows—helping your team ship high-impact AI features faster.",
      },
      {
        id: "document-knowledge",
        title: "Document & Knowledge Intelligence",
        description:
          "Transform scattered PDFs, invoices, contracts, and internal databases into instant, reliable answers and structured operational records.",
      },
      {
        id: "platform-engineering",
        title: "End-to-End AI Platform Engineering",
        description:
          "Full-stack design and deployment of custom AI web applications, APIs, and cloud infrastructure built for security, resilience, and scale.",
      },
    ],
  },
  architectures: {
    eyebrow: "Live Agentic Architectures",
    headline: "How Zinfell Connects Intelligence Across Your Operations",
    items: [
      {
        id: "revenue",
        category: "Revenue & Lead Qualification",
        steps: ["Inbound Inquiry", "Intelligent Research & Qualification", "CRM & Calendar"],
        description:
          "Understands prospect intent across 50+ languages, enriches company context, and schedules qualified meetings automatically.",
      },
      {
        id: "saas-copilot",
        category: "SaaS Product & Support Copilot",
        steps: ["User Prompt", "Verified Knowledge & Database Lookup", "Guided Action"],
        description:
          "Resolves customer questions accurately using your live documentation and executes authorized actions inside your product.",
      },
      {
        id: "document-finance",
        category: "Document & Finance Automation",
        steps: ["Unstructured Document", "Precision Extraction", "ERP & Billing Sync"],
        description:
          "Captures line items from invoices, purchase orders, and contracts cleanly—eliminating repetitive manual data entry.",
      },
      {
        id: "decision-intelligence",
        category: "Internal Decision Intelligence",
        steps: ["Team Question", "Cross-System Synthesis", "Instant Executive Brief"],
        description:
          "Connects your internal workspace, databases, and tools so leaders and staff get accurate answers in seconds.",
      },
    ],
  },
  products: {
    badge: "ZINFELL PRODUCTS & PLATFORMS",
    headline: "Purpose-Built Software and Generative AI Platforms.",
    subheadline:
      "Alongside bespoke B2B engineering, Zinfell builds specialized software products and domain-focused AI platforms engineered for commercial reliability and IP safety.",
    items: [
      {
        id: "zeviodesk",
        name: "ZevioDesk",
        tag: "Operations & Billing SaaS",
        description:
          "Ticket management, warranty tracking, clean invoicing, and automated customer status updates built for repair and service businesses.",
      },
      {
        id: "audiobook-studio",
        name: "Zinfell AI Audiobook Studio",
        tag: "Publishing Platform",
        description:
          "A dedicated publishing platform where book publishers upload digital manuscripts to generate natural, expressive, multi-voice audiobooks automatically.",
      },
      {
        id: "virtual-try-on",
        name: "Copyright-Free Virtual Try-On Models",
        tag: "Generative Visual Models",
        description:
          "Clean-room generative visual models engineered with zero third-party likeness or copyright risks—enabling fashion brands and retail displays to preview outfits on lifelike virtual models.",
      },
      {
        id: "domain-voice",
        name: "Custom Domain AI & Voice Systems",
        tag: "Speech & Conversational AI",
        description:
          "Multilingual speech, conversational assistants, and custom-trained models tailored to specialized enterprise workflows.",
      },
    ],
    cta: { label: "Explore All Products", href: "/products" },
  },
  ctaBanner: {
    headline: "Ready to align AI with your business strengths and growth ambitions?",
    subheadline:
      "Start with a focused 15-minute conversation with our engineering team. We'll explore your workflows and map out a clear, practical path to deployment.",
    primaryCta: { label: "Start a Conversation", href: "/contact" },
  },
};

/* ---------------------------------------------------------------------------
 * PAGE 2: SOLUTIONS
 * ------------------------------------------------------------------------- */
export const solutionsContent = {
  metadata: {
    title: "AI Solutions for B2B & SaaS | Custom Agents & Automation — Zinfell",
    description:
      "Discover how Zinfell designs custom B2B AI agents, embedded SaaS copilots, and intelligent workflows built around your existing tools and business goals.",
  },
  hero: {
    badge: "Enterprise & SaaS AI Solutions",
    headline: "Practical AI Solutions Shaped Around the Way Your Business Works.",
    subheadline:
      "True AI value happens when intelligence fits naturally into your existing tools, data foundations, and team workflows—without unnecessary complexity.",
    primaryCta: { label: "Start a Conversation", href: "/contact" },
  },
  offerings: [
    {
      id: "b2b-agents",
      number: "01",
      title: "Custom AI Agents for B2B Operations",
      build:
        "Autonomous sales assistants, 24/7 customer support agents, onboarding specialists, and internal workflow coordinators.",
      outcome:
        "Faster response times, consistent execution across time zones, and freed-up capacity for your core team.",
    },
    {
      id: "saas-copilots",
      number: "02",
      title: "Embedded AI Copilots for B2B SaaS",
      build:
        "In-app AI assistants, semantic knowledge search, natural-language data querying, and automated user workflows.",
      outcome:
        "Deliver differentiated AI capabilities inside your SaaS platform in weeks rather than months.",
    },
    {
      id: "document-data",
      number: "03",
      title: "Document & Data Intelligence Pipelines",
      build:
        "High-precision extraction workflows for PDFs, invoices, contracts, and catalogs integrated directly with your databases, CRMs, or ERPs.",
      outcome:
        "Turns unstructured files into clean, structured, actionable business data with minimal manual oversight.",
    },
    {
      id: "applications-infra",
      number: "04",
      title: "Custom AI Applications & Infrastructure",
      build:
        "Full-stack Next.js/Node.js web platforms, custom API orchestration, private cloud deployments, and scalable backend systems.",
      outcome: "Resilient, secure software engineered for long-term ownership and smooth scaling.",
    },
  ],
  partners: [
    {
      id: "saas-companies",
      title: "B2B SaaS Companies",
      description:
        "Product teams integrating intelligent copilots, smart search, and automated workflows into their core software.",
    },
    {
      id: "b2b-organizations",
      title: "Growing B2B Organizations",
      description:
        "Operations, sales, and service leaders automating repetitive workflows, quoting, document handling, and customer engagement.",
    },
    {
      id: "publishers-retail",
      title: "Publishers & Retail Innovators",
      description:
        "Publishing houses and apparel brands adopting automated audiobook production and copyright-free virtual try-on technology.",
    },
  ],
};

/* ---------------------------------------------------------------------------
 * PAGE 3: PRODUCTS
 * ------------------------------------------------------------------------- */
export const productsContent = {
  metadata: {
    title: "Products & AI Platforms | ZevioDesk, Audiobook AI & Virtual Try-On — Zinfell",
    description:
      "Explore Zinfell's software products and generative AI platforms—including ZevioDesk, AI Audiobook Studio for publishers, and 100% copyright-free virtual try-on models.",
  },
  hero: {
    badge: "Zinfell Products & Platforms",
    headline: "Purpose-Built Software and Generative AI Platforms.",
    subheadline:
      "We engineer standalone software products and specialized AI systems designed for commercial reliability, speed, and complete intellectual property safety.",
  },
  zeviodesk: {
    badge: "Flagship Operations SaaS",
    headline: "ZevioDesk — Streamlined Ticket, Warranty & Billing Management",
    description:
      "Designed and operated by Zinfell, ZevioDesk helps repair and service teams manage job tickets, track parts and warranties, generate clean invoices, and deliver automated customer status updates from one intuitive workspace.",
    highlights: [
      "30-second digital job-sheet intake with IMEI/serial and condition tracking",
      "Automated customer status updates across every repair stage",
      "Clean, clutter-free billing with clear warranty terms",
    ],
    cta: { label: "Launch ZevioDesk", href: "https://zeviodesk.com/" },
  },
  platforms: {
    eyebrow: "Specialized AI Platforms",
    items: [
      {
        id: "audiobook-studio",
        number: "01",
        name: "Zinfell AI Audiobook Studio",
        audience: "For Book Publishers",
        overview:
          "A dedicated publishing platform where book publishers upload digital manuscripts to generate expressive, natural, multi-voice audiobooks—turning months of studio production into minutes.",
      },
      {
        id: "virtual-try-on",
        number: "02",
        name: "100% Copyright-Free Virtual Try-On Models",
        audience: "For Fashion & Retail",
        overview:
          "Clean-room computer-vision and generative models engineered with zero third-party likenesses or copyright dependencies—allowing fashion brands and retail displays to showcase garments on lifelike virtual models.",
      },
      {
        id: "speech-intelligence",
        number: "03",
        name: "Multilingual Speech & Conversational Intelligence",
        audience: "For Enterprise Applications",
        overview:
          "Natural, low-latency Text-to-Speech, Speech-to-Text, and domain-adapted language systems supporting 50+ global and regional languages for seamless enterprise applications.",
      },
    ],
  },
  partner: {
    headline: "Interested in Product Access or Pilot Collaboration?",
    copy: "Whether you want to deploy ZevioDesk for your service operations or pilot our AI Audiobook and Virtual Try-On platforms, connect with our team to get started.",
    cta: { label: "Request Access", href: "/contact" },
  },
};

/* ---------------------------------------------------------------------------
 * PAGE 4: ABOUT
 * ------------------------------------------------------------------------- */
export const aboutContent = {
  metadata: {
    title: "About Zinfell | Your Trusted AI Engineering & Solutions Partner",
    description:
      "Learn how Zinfell helps B2B and SaaS organizations solve complex operational challenges with custom AI agents, intelligent automation, and specialized AI platforms.",
  },
  hero: {
    badge: "About Zinfell",
    headline: "Engineering Intelligent Systems Built Around Real Business Outcomes.",
    subheadline:
      "Zinfell is an AI engineering and product studio helping organizations turn artificial intelligence into a reliable, long-term competitive strength.",
  },
  philosophy: {
    eyebrow: "Our Philosophy",
    intro:
      "AI only creates lasting value when it solves a real operational bottleneck and fits seamlessly into the way your team works. At Zinfell, we focus on practical, high-precision engineering:",
    points: [
      "We partner closely with B2B companies and SaaS platforms to design and deploy custom AI agents, embedded copilots, and automated workflows that eliminate manual friction and accelerate growth.",
      "Alongside client engineering, we build our own software products and copyright-safe generative platforms—bringing real-world product discipline, clean architecture, and long-term ownership to every system we deliver.",
    ],
  },
  principles: [
    {
      number: "01",
      title: "Aligned to Your Ambitions",
      description:
        "We never force generic templates. Every solution starts with your workflows, existing tools, and measurable business goals.",
    },
    {
      number: "02",
      title: "Full Ownership, Zero Lock-In",
      description:
        "We architect systems using clean, modular foundations so you retain complete control over your code, data, and workflows.",
    },
    {
      number: "03",
      title: "Privacy-First & Copyright-Safe",
      description:
        "Client data is strictly protected with zero-retention enterprise configurations, and our generative platforms are engineered for clean commercial IP safety.",
    },
    {
      number: "04",
      title: "Engineered for Resilience",
      description:
        "From live SaaS products like ZevioDesk to custom B2B agents, we build production systems designed for speed, precision, and reliability.",
    },
  ],
};

/* ---------------------------------------------------------------------------
 * PAGE 5: PROCESS
 * ------------------------------------------------------------------------- */
export const processContent = {
  metadata: {
    title: "Our Process | From Data Foundations to Scaled AI Deployment — Zinfell",
    description:
      "See how Zinfell takes your AI initiative from initial discovery and architecture to precision engineering and scaled production deployment.",
  },
  hero: {
    badge: "How We Work",
    headline: "From Data Foundations to Scaled Deployment—Designed for Speed and Precision.",
    subheadline:
      "A clear, collaborative engineering process that takes your AI system from initial idea to reliable production in weeks, not quarters.",
    primaryCta: { label: "Start a Conversation", href: "/contact" },
  },
  steps: [
    {
      number: "01",
      title: "Discovery & Workflow Alignment",
      description:
        "We examine your current operations, data sources, and growth goals to identify where AI agents or automation will create the highest immediate value.",
    },
    {
      number: "02",
      title: "Architecture & Security Blueprint",
      description:
        "We design a clear technical plan covering agent logic, tool integrations, knowledge retrieval, guardrails, and privacy controls before full buildout begins.",
    },
    {
      number: "03",
      title: "Precision Engineering & Testing",
      description:
        "Our team builds, integrates, and rigorously evaluates your AI workflows against real-world edge cases to ensure dependable, accurate performance.",
    },
    {
      number: "04",
      title: "Scaled Deployment & Long-Term Ownership",
      description:
        "We launch smoothly into your production environment, hand over full documentation and ownership, and provide ongoing support as your needs grow.",
    },
  ],
};

/* ---------------------------------------------------------------------------
 * PAGE 6: CONTACT
 * ------------------------------------------------------------------------- */
export const contactContent = {
  metadata: {
    title: "Contact Zinfell | Start Your AI Journey With a Trusted Partner",
    description:
      "Connect with Zinfell to discuss custom B2B AI agents, embedded SaaS intelligence, or specialized AI platforms.",
  },
  hero: {
    badge: "Start a Conversation",
    headline: "Let’s Build the Right AI Solution for Your Business.",
    subheadline:
      "Share a few details about your workflows, product goals, or platform interest. Our engineering team will review your note and follow up promptly.",
  },
  form: {
    nameLabel: "Your Name",
    emailLabel: "Work Email",
    companyLabel: "Company / Product Name & Website",
    helpLabel: "How can we help?",
    helpOptions: [
      "Custom AI Agents for B2B Operations",
      "Embedded AI Features for B2B SaaS",
      "Workflow & Document Intelligence",
      "AI Audiobook Studio or Virtual Try-On",
      "ZevioDesk Platform",
    ],
    goalsLabel: "Tell us about your goals or workflows",
    submitButton: "Send Message",
  },
  details: {
    email: "support@zinfell.com",
    availability: "Partnering with B2B & SaaS Teams Worldwide",
    responseTime: "We respond to all inquiries within 24 hours.",
  },
};
