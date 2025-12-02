export interface Project {
  id: string;
  title: string;
  client: string;
  summary: string;
  thumbnail: string;
  role: string;
  duration: string;
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  designProcess: {
    empathize: {
      activities: string[];
      deliverables: string[];
    };
    define: {
      activities: string[];
      deliverables: string[];
    };
    ideate: {
      activities: string[];
      deliverables: string[];
    };
    prototype: {
      activities: string[];
      deliverables: string[];
    };
    test: {
      activities: string[];
      deliverables: string[];
    };
  };
  visualAssets: {
    image: string;
    caption: string;
  }[];
  figmaUrl: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "prokecta",
    title: "Prokecta",
    client: "Design and Development Consultancy Services",
    summary: "A seamless, visually stunning consultancy website showcasing services and unique value proposition.",
    thumbnail: "business consulting website",
    role: "Lead UI/UX Designer",
    duration: "8 weeks",
    overview: "Launching a new website to showcase consultancy services with the goal of building a seamless, visually stunning experience that communicates their unique value proposition.",
    problem: "Prokecta needed a digital presence that would effectively communicate their expertise in design and development consultancy while converting visitors into qualified leads. The existing lack of online presence made it difficult for potential clients to understand their service offerings and value proposition.",
    solution: "A modern, conversion-focused website that showcases Prokecta's services through compelling case studies, clear service descriptions, and an intuitive user journey from discovery to lead generation.",
    keyFeatures: [
      "Intuitive Navigation & Search - Easy-to-use menu structure with smart search functionality",
      "Detailed Service Pages - Comprehensive breakdown of consultancy offerings",
      "Case Study Showcase - Visual storytelling of past client successes",
      "Seamless Lead Generation - Strategically placed contact forms and CTAs",
      "Interactive Portfolio - Dynamic project gallery with filtering options"
    ],
    designProcess: {
      empathize: {
        activities: [
          "Conducted stakeholder interviews with Prokecta leadership to understand business goals",
          "Performed competitive analysis of top consultancy websites",
          "Created user personas representing target clients (startup founders, enterprise decision-makers)",
          "Analyzed user behavior patterns on similar consultancy sites"
        ],
        deliverables: [
          "3 detailed user personas with pain points and goals",
          "Competitive analysis report highlighting opportunities",
          "Research synthesis document with key insights"
        ]
      },
      define: {
        activities: [
          "Synthesized research findings to identify core user needs",
          "Established KPIs (conversion rate, time on site, lead quality)",
          "Refined problem statement based on stakeholder and user needs",
          "Prioritized features based on business value and user impact"
        ],
        deliverables: [
          "Finalized problem statement",
          "KPI dashboard framework",
          "Feature prioritization matrix"
        ]
      },
      ideate: {
        activities: [
          "Facilitated brainstorming sessions with stakeholders",
          "Developed comprehensive sitemap with content hierarchy",
          "Created user flow diagrams for key journeys (service discovery, lead submission)",
          "Sketched multiple layout concepts for critical pages"
        ],
        deliverables: [
          "Sitemap showing complete information architecture",
          "User flow diagrams for 5 primary user journeys",
          "Low-fidelity concept sketches"
        ]
      },
      prototype: {
        activities: [
          "Created low-fidelity wireframes for all key pages",
          "Developed mid-fidelity interactive prototypes",
          "Conducted moderated usability testing with 8 participants",
          "Iterated on designs based on user feedback"
        ],
        deliverables: [
          "Complete wireframe set (15+ screens)",
          "Interactive Figma prototype",
          "Usability test report with actionable recommendations"
        ]
      },
      test: {
        activities: [
          "Designed comprehensive design system with brand guidelines",
          "Created high-fidelity mockups for all pages",
          "Conducted A/B testing on CTA placements",
          "Performed UAT with stakeholder team"
        ],
        deliverables: [
          "Design system with reusable components",
          "High-fidelity mockups (20+ screens)",
          "Final design handoff documentation"
        ]
      }
    },
    visualAssets: [
      {
        image: "modern business homepage",
        caption: "Homepage - Hero section with clear value proposition and primary CTA"
      },
      {
        image: "services dashboard professional",
        caption: "Services Page - Comprehensive overview of consultancy offerings"
      },
      {
        image: "case study portfolio layout",
        caption: "Case Studies - Interactive portfolio showcasing client success stories"
      },
      {
        image: "contact form modern design",
        caption: "Contact Page - Streamlined lead generation with multi-step form"
      },
      {
        image: "about team professional",
        caption: "About Page - Team introduction with expertise highlights"
      },
      {
        image: "blog articles design",
        caption: "Insights Blog - Thought leadership content hub"
      }
    ],
    figmaUrl: "https://www.figma.com/design/nzNpeMUubglI1BnTRKX3LX/Prokecta-Project?node-id=42-1401&t=RSKzIzgkxtQND3aD-1",
    liveUrl: "https://prokecta-demo.com"
  },
  {
    id: "apex",
    title: "Apex",
    client: "Luggage & Travel Gear E-commerce",
    summary: "An intuitive e-commerce platform for premium luggage with seamless shopping experience.",
    thumbnail: "luxury luggage ecommerce",
    role: "Senior UX/UI Designer",
    duration: "12 weeks",
    overview: "Launching a new line of luggage/bags and building a primary e-commerce sales channel with a seamless, intuitive, and visually stunning online experience.",
    problem: "Apex needed to enter the competitive luggage market with a direct-to-consumer e-commerce platform that would differentiate their premium product line. The challenge was creating an online shopping experience that would effectively communicate product quality, facilitate informed purchase decisions, and compete with established brands.",
    solution: "A premium e-commerce website with rich product visualization, detailed specifications, customer reviews, and a frictionless checkout process that builds trust and confidence in the brand.",
    keyFeatures: [
      "360° Product Visualization - Interactive product views with zoom and color variations",
      "Smart Product Filtering - Advanced filtering by size, type, price, and features",
      "Size & Capacity Calculator - Interactive tool to help customers choose the right luggage",
      "Streamlined Checkout - One-page checkout with guest option and multiple payment methods",
      "Wishlist & Comparison - Save favorites and compare products side-by-side"
    ],
    designProcess: {
      empathize: {
        activities: [
          "Conducted user interviews with 15 frequent travelers about luggage shopping behavior",
          "Analyzed competitor e-commerce experiences (Away, Samsonite, Rimowa)",
          "Created customer journey maps for online luggage shopping",
          "Surveyed 100+ potential customers about purchase decision factors"
        ],
        deliverables: [
          "4 user personas spanning budget-conscious to luxury travelers",
          "Competitive feature comparison matrix",
          "Customer journey maps highlighting pain points"
        ]
      },
      define: {
        activities: [
          "Identified key friction points in existing luggage e-commerce experiences",
          "Established conversion funnel KPIs and cart abandonment reduction goals",
          "Defined product information hierarchy based on user research",
          "Set accessibility standards for WCAG 2.1 AA compliance"
        ],
        deliverables: [
          "Problem statement focused on trust and product information",
          "KPI targets (3% conversion rate, <30% cart abandonment)",
          "Content requirements document"
        ]
      },
      ideate: {
        activities: [
          "Brainstormed innovative product visualization approaches",
          "Developed sitemap with optimized category structure",
          "Created user flows for product discovery, selection, and purchase",
          "Wireframed multiple checkout flow variations"
        ],
        deliverables: [
          "E-commerce sitemap with SEO considerations",
          "User flows for 6 key scenarios",
          "Checkout flow variations for A/B testing"
        ]
      },
      prototype: {
        activities: [
          "Built low-fidelity wireframes for entire site",
          "Created interactive prototype with functional product filters",
          "Conducted usability testing with 10 participants",
          "Tested mobile responsiveness across devices"
        ],
        deliverables: [
          "Complete wireframe library (30+ unique screens)",
          "Click-through prototype with product interactions",
          "Usability findings report with conversion optimization recommendations"
        ]
      },
      test: {
        activities: [
          "Developed comprehensive design system with product photography guidelines",
          "Created high-fidelity mockups with final imagery",
          "A/B tested product page layouts and CTA variations",
          "Conducted UAT focusing on checkout flow"
        ],
        deliverables: [
          "E-commerce design system with component library",
          "High-fidelity mockups (40+ screens including responsive views)",
          "Developer handoff specifications with interaction details"
        ]
      }
    },
    visualAssets: [
      {
        image: "luxury ecommerce homepage",
        caption: "Homepage - Immersive hero showcasing premium luggage collection"
      },
      {
        image: "product grid ecommerce",
        caption: "Collection Page - Smart filtering with visual product cards"
      },
      {
        image: "product detail luxury",
        caption: "Product Detail - 360° visualization with detailed specifications"
      },
      {
        image: "shopping cart checkout",
        caption: "Shopping Cart - Clear summary with upsell recommendations"
      },
      {
        image: "checkout form modern",
        caption: "Checkout - Streamlined one-page checkout with progress indicator"
      },
      {
        image: "mobile shopping app",
        caption: "Mobile Experience - Optimized touch-friendly interface"
      }
    ],
    figmaUrl: "https://www.figma.com/design/TyGUvub1yQkqboYxd8ENip/Apex-14?node-id=2-2&t=4nGtUPFph8JSolr2-1",
    liveUrl: "https://apex-luggage-demo.com"
  },
  {
    id: "academica",
    title: "Academica",
    client: "Student Success Platform",
    summary: "A desktop console for university advisors to identify at-risk students and manage interventions.",
    thumbnail: "education dashboard analytics",
    role: "UX Researcher & UI Designer",
    duration: "16 weeks",
    overview: "Designing a desktop administrative console for university advisors to aggregate student data, generate predictive risk scores, and manage intervention campaigns for at-risk students.",
    problem: "Academic advisors lack an efficient, consolidated tool to identify at-risk students based on diverse data (grades, financial holds, attendance) and manage/track targeted intervention success across their large roster. Advisors were juggling multiple systems, leading to delayed interventions and missed opportunities to support struggling students.",
    solution: "An integrated desktop dashboard that surfaces at-risk students through predictive analytics, provides comprehensive student profiles, and enables advisors to create, manage, and measure the effectiveness of intervention campaigns.",
    keyFeatures: [
      "At-Risk Student Dashboard - Real-time risk scoring with filtering and sorting capabilities",
      "Student 360 Profile - Comprehensive view aggregating academic, financial, and behavioral data",
      "Intervention Campaign Manager - Tools to create, assign, and track intervention strategies",
      "Predictive Analytics Engine - Machine learning-based risk assessment with key risk factors",
      "Success Metrics & Reporting - Track intervention effectiveness and student outcomes"
    ],
    designProcess: {
      empathize: {
        activities: [
          "Shadowed 6 academic advisors for full workday sessions",
          "Conducted in-depth interviews with advisors, students, and administrators",
          "Mapped current advisor workflows across multiple disconnected systems",
          "Analyzed student success data and identified common at-risk patterns"
        ],
        deliverables: [
          "3 advisor personas (new hire, experienced, specialist roles)",
          "Current-state journey map showing pain points",
          "Research synthesis highlighting critical inefficiencies"
        ]
      },
      define: {
        activities: [
          "Synthesized research to define core advisor needs around efficiency and student outcomes",
          "Established KPIs (time to identify at-risk students, intervention response rates)",
          "Defined data requirements from various university systems",
          "Created success criteria for platform adoption"
        ],
        deliverables: [
          "Refined problem statement focused on consolidation and proactive intervention",
          "KPI framework tied to student retention goals",
          "Technical requirements document for data integration"
        ]
      },
      ideate: {
        activities: [
          "Facilitated design thinking workshops with advisor stakeholders",
          "Developed information architecture for complex data relationships",
          "Created user flows for at-risk student identification and intervention processes",
          "Explored dashboard layout concepts balancing data density with usability"
        ],
        deliverables: [
          "Platform sitemap with navigation structure",
          "User flows for 8 primary advisor tasks",
          "Dashboard concept variations (data-heavy vs. simplified)"
        ]
      },
      prototype: {
        activities: [
          "Created low-fidelity wireframes emphasizing data hierarchy",
          "Built interactive prototype with realistic student data",
          "Conducted task-based usability testing with 12 advisors",
          "Tested dashboard responsiveness for various screen sizes"
        ],
        deliverables: [
          "Complete wireframe set (25+ screens)",
          "Functional prototype with data visualization",
          "Usability test findings with actionable design improvements"
        ]
      },
      test: {
        activities: [
          "Designed data-focused design system with accessible color coding",
          "Created high-fidelity mockups with real data visualizations",
          "Conducted cognitive walkthrough for complex workflows",
          "Performed accessibility audit for WCAG 2.1 AA compliance"
        ],
        deliverables: [
          "Design system with data visualization components",
          "High-fidelity mockups (35+ screens)",
          "Interaction specification document for development team"
        ]
      }
    },
    visualAssets: [
      {
        image: "student dashboard analytics",
        caption: "At-Risk Dashboard - Real-time student risk scores with filtering options"
      },
      {
        image: "student profile data",
        caption: "Student 360 Profile - Comprehensive data aggregation from multiple systems"
      },
      {
        image: "campaign management interface",
        caption: "Intervention Manager - Create and track student support campaigns"
      },
      {
        image: "analytics report education",
        caption: "Success Metrics - Track intervention effectiveness and student outcomes"
      },
      {
        image: "data visualization dashboard",
        caption: "Risk Analysis - Predictive analytics with key contributing factors"
      },
      {
        image: "communication tools education",
        caption: "Student Communication - Integrated messaging for advisor outreach"
      }
    ],
    figmaUrl: "https://www.figma.com/design/mb5tlgASIlwVzjrb80oK4m/Untitled?node-id=0-1&t=NcpMxnDgrcAqsOYm-1"
  }
];