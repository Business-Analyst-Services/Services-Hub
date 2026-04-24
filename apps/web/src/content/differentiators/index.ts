import { differentiatorSchema, type Differentiator } from "../schemas";

const raw: Differentiator[] = [
  {
    slug: "talent-identification",
    order: 1,
    title: "Talent Identification Services",
    shortTitle: "Talent Identification",
    icon: "search-user",
    oneLiner:
      "Advanced sourcing and screening to identify top Business Analyst talent.",
    heroBody:
      "Discover exceptional Business Analyst talent through our comprehensive identification strategies. We connect you with qualified candidates who align with your organisational needs and culture.",
    heroCTAs: [
      { label: "Contact Us", href: "/contact", variant: "primary" },
      { label: "Learn More", href: "#process", variant: "outline" },
    ],
    processIntro:
      "We employ a multi-faceted approach to identify top-tier Business Analyst professionals who meet your specific requirements and organisational objectives.",
    processCards: [
      {
        title: "Market Research",
        body: "Comprehensive analysis of the Business Analyst talent market to identify potential candidates across various industries and specialisations.",
        icon: "target",
      },
      {
        title: "Network Activation",
        body: "Leveraging our extensive professional network to reach passive candidates and hidden talent pools.",
        icon: "network",
      },
      {
        title: "Skills Assessment",
        body: "Rigorous evaluation of technical competencies, analytical abilities, and business acumen to ensure candidate quality.",
        icon: "shield",
      },
      {
        title: "Cultural Fit",
        body: "Assessing alignment with your company values, work style, and team dynamics to ensure long-term success.",
        icon: "users",
      },
    ],
    strategyIntro:
      "Our proven methodologies ensure we find the right Business Analyst talent for your organisation.",
    strategyCards: [
      {
        title: "Database Mining",
        body: "We maintain an extensive proprietary database of Business Analyst professionals, continuously updated with candidate information, skill sets, and career aspirations.",
        bullets: [
          "Verified BA professionals in our network",
          "Advanced filtering by skills, experience, and industry",
          "Regular updates and engagement tracking",
        ],
      },
      {
        title: "Active Sourcing",
        body: "Our dedicated sourcing team actively reaches out to potential candidates through multiple channels including professional networks, industry events, and targeted campaigns.",
        bullets: [
          "Multi-channel outreach across LinkedIn and job boards",
          "Participation in BA conferences and events",
          "Targeted campaigns for niche specialisations",
        ],
      },
      {
        title: "Referral Networks",
        body: "We leverage relationships with industry professionals, existing BAs, and corporate partners to access high-quality referrals.",
        bullets: [
          "Partnerships with BA professional associations",
          "Incentivised referral programme",
          "Access to passive candidates via trusted connections",
        ],
      },
      {
        title: "Predictive Analytics",
        body: "Using advanced data analytics and AI-powered tools, we identify candidates who demonstrate high potential for success in Business Analyst roles.",
        bullets: [
          "AI-powered candidate matching",
          "Career trajectory analysis",
          "Market trend insights for proactive sourcing",
        ],
      },
    ],
    caseStudySlugs: [
      "global-bank-transformation",
      "healthtech-startup-scale-up",
      "ecommerce-platform-upgrade",
    ],
    whyItWorksIntro:
      "Our systematic approach to talent identification combines technology, industry expertise, and human insight to deliver exceptional results consistently.",
    whyItWorks: [
      {
        title: "Comprehensive Candidate Profiles",
        body: "We go beyond resumes to understand candidates' skills, experiences, and work preferences, ensuring better long-term matches.",
      },
      {
        title: "Industry-Specific Expertise",
        body: "Our recruiters specialise in Business Analysis and understand the nuances of different BA roles across various industries.",
      },
      {
        title: "Quality Over Quantity",
        body: "We focus on presenting a curated selection of highly qualified candidates rather than overwhelming you with unsuitable options.",
      },
      {
        title: "Continuous Market Intelligence",
        body: "We stay informed about BA market trends, salary benchmarks, and emerging skills to provide strategic guidance throughout the identification process.",
      },
    ],
    bottomCTA: {
      headline: "Ready to find your ideal Business Analyst talent?",
      body: "Let's talk about how we can build your BA bench.",
      ctas: [
        { label: "Start Your Search", href: "/contact", variant: "primary" },
        { label: "Schedule Consultation", href: "/contact", variant: "outline" },
      ],
    },
    seo: {
      metaTitle: "Talent Identification Services",
      metaDescription:
        "Expert sourcing and screening to identify top Business Analyst talent. Network activation, skills assessment, and predictive analytics.",
      keywords: ["BA sourcing", "business analyst recruitment", "talent identification"],
    },
  },

  {
    slug: "talent-community-building",
    order: 2,
    title: "Talent Community Building",
    icon: "users",
    oneLiner:
      "Engage and nurture BA talent pools through events, forums, and mentorship.",
    heroBody:
      "Foster a vibrant, engaged community of business analysts through networking events, collaborative forums, and professional development opportunities that strengthen connections and drive industry excellence.",
    heroCTAs: [
      { label: "Join Our Community", href: "/contact", variant: "primary" },
      { label: "Explore Events", href: "#events", variant: "outline" },
    ],
    processIntro: "Building a thriving BA community",
    processCards: [
      {
        title: "Networking Events",
        body: "Regular professional gatherings including quarterly conferences, monthly meetups, and annual summits that bring business analysts together.",
        icon: "users",
      },
      {
        title: "Discussion Forums",
        body: "Active online platforms where community members engage in meaningful discussions about industry trends, methodologies, and tools.",
        icon: "network",
      },
      {
        title: "Peer Learning Workshops",
        body: "Hands-on training sessions, webinars, and skill-building workshops led by industry experts on advanced analytical techniques.",
        icon: "graduation-cap",
      },
      {
        title: "Recognition Programmes",
        body: "Annual awards celebrating outstanding contributions, innovative solutions, and exceptional achievements within the BA community.",
        icon: "sparkles",
      },
      {
        title: "Mentorship Programmes",
        body: "Structured mentorship pairing experienced business analysts with emerging professionals for knowledge transfer and career growth.",
        icon: "lightbulb",
      },
      {
        title: "Collaborative Projects",
        body: "Community-driven initiatives that let members work together on real-world challenges and contribute to industry research.",
        icon: "briefcase",
      },
    ],
    bottomCTA: {
      headline: "Join our thriving BA community",
      body: "Connect with business analysts, access exclusive resources, and accelerate your professional growth. Community membership is free.",
      ctas: [
        { label: "Join the Community", href: "/contact", variant: "primary" },
      ],
    },
    seo: {
      metaTitle: "Talent Community Building",
      metaDescription:
        "A thriving community of business analysts — events, forums, mentorship, and peer learning across Australia.",
      keywords: ["BA community Australia", "business analyst events", "BA networking"],
    },
  },

  {
    slug: "opportunity-notification",
    order: 3,
    title: "Opportunity Notification Services",
    shortTitle: "Opportunity Notification",
    icon: "bell",
    oneLiner:
      "Real-time alerts matching qualified candidates with BA roles they'll want.",
    heroBody:
      "Stay ahead in your career with our intelligent notification system that keeps candidates informed of relevant business analyst opportunities in real-time. Personalised alerts ensure you never miss the perfect match.",
    heroCTAs: [
      { label: "Join Our Community", href: "/contact", variant: "primary" },
      { label: "See How It Works", href: "#process", variant: "outline" },
    ],
    processIntro:
      "We leverage advanced matching algorithms and real-time data processing to deliver timely, relevant opportunities directly to candidates.",
    stepsIntro: "How our notification process works",
    steps: [
      {
        title: "Profile Analysis",
        body: "Our AI-powered system analyses your skills, experience, and career preferences to understand your ideal opportunity profile.",
      },
      {
        title: "Smart Matching",
        body: "Advanced algorithms continuously match your profile against new opportunities in our extensive database of BA positions.",
      },
      {
        title: "Instant Alerts",
        body: "Receive immediate notifications via email, SMS, or mobile app when high-match opportunities become available.",
      },
      {
        title: "Application Support",
        body: "Quick-apply features and personalised application guidance help you submit your candidacy efficiently and effectively.",
      },
    ],
    strategyIntro:
      "Our notification system is built on modern technology that ensures reliability, speed, and accuracy.",
    strategyCards: [
      {
        title: "Machine Learning Algorithms",
        body: "Proprietary ML models learn from candidate interactions, improving match accuracy over time.",
      },
      {
        title: "Real-Time Processing",
        body: "Cloud infrastructure enables instant processing of new job postings, with notifications delivered within seconds.",
      },
      {
        title: "Secure Data Management",
        body: "Enterprise-grade security protects your personal information and preferences.",
      },
      {
        title: "Multi-Channel Delivery",
        body: "Receive notifications through email, SMS, push notifications, or in-app alerts with customisable frequency.",
      },
      {
        title: "Predictive Analytics",
        body: "Advanced analytics forecast market trends and emerging opportunities before they're publicly advertised.",
      },
      {
        title: "Customisable Filters",
        body: "Granular control over location, salary, experience level, industry, and company size.",
      },
    ],
    bottomCTA: {
      headline: "Never miss the right opportunity",
      body: "Join our community to start receiving high-match alerts for roles that fit your profile.",
      ctas: [
        { label: "Get Started", href: "/contact", variant: "primary" },
        { label: "Schedule Consultation", href: "/contact", variant: "outline" },
      ],
    },
    seo: {
      metaTitle: "Opportunity Notification Services",
      metaDescription:
        "Real-time, personalised alerts matching business analysts with the right opportunities — powered by intelligent matching.",
      keywords: ["BA job alerts", "business analyst opportunities", "career notifications"],
    },
  },

  {
    slug: "assisted-shortlisting",
    order: 4,
    title: "Assisted Shortlisting",
    icon: "list-check",
    oneLiner:
      "Expert-led candidate evaluation and shortlisting that accelerates hiring decisions.",
    heroBody:
      "Streamline your hiring process with our expert-driven assisted shortlisting services. We combine advanced technologies and proven methodologies to help you select the most qualified BA candidates efficiently.",
    heroCTAs: [
      { label: "Get Started", href: "/contact", variant: "primary" },
      { label: "Our Approach", href: "#approach", variant: "outline" },
    ],
    processIntro:
      "Our team combines human expertise with modern technology to deliver a refined list of candidates who best match your requirements.",
    strategyIntro: "Technologies and techniques we use",
    strategyCards: [
      {
        title: "AI-Powered Matching",
        body: "Proprietary AI analyses candidate profiles against job requirements — identifying matches based on skills, experience, and behavioural indicators.",
      },
      {
        title: "Predictive Analytics",
        body: "Advanced analytics predict candidate success probability based on historical data, role requirements, and organisational culture.",
      },
      {
        title: "Structured Assessment",
        body: "Standardised evaluation frameworks ensure consistent assessment across technical, soft-skill, and cultural dimensions.",
      },
      {
        title: "Collaborative Review",
        body: "Interactive platforms enable hiring teams to review candidates together, share feedback, and make collaborative decisions.",
      },
      {
        title: "Video Screening",
        body: "Pre-recorded video interviews allow efficient initial screening of communication skills and cultural fit.",
      },
      {
        title: "Comprehensive Reporting",
        body: "Detailed candidate reports include assessment results, peer referrals, verification, and comparative analysis.",
      },
    ],
    stepsIntro: "Our shortlisting process",
    steps: [
      {
        title: "Requirements Gathering",
        body: "We conduct in-depth consultations with your hiring team to understand role requirements, team dynamics, and organisational culture.",
      },
      {
        title: "Candidate Pool Analysis",
        body: "Our systems analyse the entire candidate pool from our talent database, scoring each against your criteria.",
      },
      {
        title: "Expert Review",
        body: "Senior BA specialists manually review top-scored candidates, conducting additional research and preliminary reference checks.",
      },
      {
        title: "Shortlist Presentation",
        body: "We present a refined shortlist of 5–8 candidates with detailed profiles, assessment summaries, and recommendations.",
      },
      {
        title: "Decision Support",
        body: "Ongoing support during your selection process — facilitating interviews, gathering feedback, and assisting with final decisions.",
      },
    ],
    sideCards: [
      {
        title: "Time Efficiency",
        body: "Reduce time-to-hire by up to 60% with our streamlined shortlisting process.",
        icon: "trending-up",
      },
      {
        title: "Quality Assurance",
        body: "Every candidate undergoes rigorous evaluation to validate specific criteria.",
        icon: "shield",
      },
      {
        title: "Reduced Bias",
        body: "Structured evaluation frameworks minimise unconscious bias in selection.",
        icon: "target",
      },
      {
        title: "Expert Guidance",
        body: "Access to business analysis specialists with deep industry knowledge.",
        icon: "lightbulb",
      },
    ],
    sideProgressBars: [
      { value: "94", label: "Candidate Quality Score" },
      { value: "62", label: "Time-to-Shortlist Reduction" },
      { value: "97", label: "Client Satisfaction Rate" },
      { value: "89", label: "Hire Success Rate" },
    ],
    bottomCTA: {
      headline: "Ready to streamline your shortlisting?",
      body: "Let's discuss how expert-led shortlisting can accelerate your hiring.",
      ctas: [
        { label: "Get Started", href: "/contact", variant: "primary" },
        { label: "Schedule Consultation", href: "/contact", variant: "outline" },
      ],
    },
    seo: {
      metaTitle: "Assisted Shortlisting",
      metaDescription:
        "Expert-led candidate evaluation and shortlisting for Business Analyst hiring — reduce time-to-hire by up to 60%.",
      keywords: ["BA shortlisting", "candidate screening", "business analyst hiring"],
    },
  },

  {
    slug: "reporting-analytics",
    order: 5,
    title: "Reporting & Analytics",
    icon: "bar-chart",
    oneLiner:
      "Analytics and insights that turn recruitment into a measurable capability.",
    heroBody:
      "Comprehensive insights and metrics to drive informed decision-making. Our reporting capabilities provide detailed analytics on talent pipelines, engagement metrics, and recruitment performance.",
    heroCTAs: [
      { label: "Request a Demo", href: "/contact", variant: "primary" },
      { label: "See Sample Reports", href: "#reports", variant: "outline" },
    ],
    processIntro:
      "Monitor your talent acquisition performance with intuitive real-time dashboards. Track KPIs, pipeline status, and recruitment velocity in one place.",
    sideCards: [
      {
        title: "Live Pipeline Tracking",
        body: "Stage-by-stage conversion rates across your active recruitment pipeline.",
        icon: "trending-up",
      },
      {
        title: "Time-to-Hire Metrics",
        body: "Recruitment velocity analysis across roles, teams, and time periods.",
        icon: "target",
      },
      {
        title: "Source Effectiveness",
        body: "Channel performance metrics that reveal which sources yield the best hires.",
        icon: "network",
      },
      {
        title: "Customisable Widgets",
        body: "Flexible data visualisation options tailored to your leadership's view.",
        icon: "sparkles",
      },
    ],
    sideProgressBars: [
      { value: "95", label: "Match Success Rate" },
      { value: "86", label: "Pipeline Visibility Score" },
      { value: "92", label: "Report Usage Adoption" },
      { value: "78", label: "Forecast Accuracy" },
    ],
    bottomCTA: {
      headline: "Turn recruitment into a measurable capability",
      body: "Get dashboards, reports, and insights tailored to your team's decisions.",
      ctas: [
        { label: "Get Started", href: "/contact", variant: "primary" },
        { label: "Request Custom Report", href: "/contact", variant: "outline" },
      ],
    },
    seo: {
      metaTitle: "Reporting & Analytics",
      metaDescription:
        "Dashboards and analytics for BA recruitment — pipeline tracking, time-to-hire, source effectiveness, and custom reports.",
      keywords: ["recruitment analytics", "BA hiring metrics", "talent pipeline analytics"],
    },
  },
];

export const differentiators: readonly Differentiator[] = raw
  .map((d) => differentiatorSchema.parse(d))
  .sort((a, b) => a.order - b.order);

export function getDifferentiator(slug: string): Differentiator | undefined {
  return differentiators.find((d) => d.slug === slug);
}
