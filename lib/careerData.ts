// Hardcoded career database with comprehensive information

export const CAREERS_DATABASE = {
  "Software Developer": {
    title: "Software Developer",
    description: "Design, develop, and maintain software applications using programming languages and frameworks",
    icon: "💻",
    keywords: ["coding", "programming", "technology", "problem-solving", "logical-thinking"],
    streams: ["Science", "Engineering", "Other"],
    skillRoadmap: [
      {
        phase: "Foundation (Months 1-3)",
        duration: "3 months",
        skills: ["Programming Basics (Python/JavaScript)", "Data Structures", "Algorithms", "Git & Version Control"]
      },
      {
        phase: "Intermediate (Months 4-6)",
        duration: "3 months",
        skills: ["Object-Oriented Programming", "Database Fundamentals", "Web Development Basics", "API Design"]
      },
      {
        phase: "Advanced (Months 7-12)",
        duration: "6 months",
        skills: ["Full-Stack Development", "Cloud Services", "Testing & Debugging", "System Design"]
      }
    ],
    courses: [
      { title: "CS50: Introduction to Computer Science", platform: "Harvard (edX)", duration: "12 weeks", level: "Beginner" },
      { title: "The Odin Project", platform: "Free Bootcamp", duration: "Self-paced", level: "Beginner to Advanced" },
      { title: "freeCodeCamp Full Stack", platform: "freeCodeCamp", duration: "300 hours", level: "All Levels" },
      { title: "JavaScript Algorithms", platform: "freeCodeCamp", duration: "Self-paced", level: "Intermediate" }
    ],
    internships: [
      { role: "Junior Developer Intern", company: "Tech Startups", description: "Build features for web/mobile applications" },
      { role: "Open Source Contributor", company: "GitHub Projects", description: "Contribute to open-source projects" },
      { role: "Software Engineering Intern", company: "Product Companies", description: "Work on real-world software products" }
    ]
  },
  "Data Analyst": {
    title: "Data Analyst",
    description: "Analyze data to extract insights and support business decision-making",
    icon: "📊",
    keywords: ["data", "analytics", "statistics", "problem-solving", "research"],
    streams: ["Science", "Commerce", "Engineering", "Other"],
    skillRoadmap: [
      {
        phase: "Foundation (Months 1-3)",
        duration: "3 months",
        skills: ["Excel & Spreadsheets", "Statistics Basics", "SQL Fundamentals", "Data Visualization Basics"]
      },
      {
        phase: "Intermediate (Months 4-6)",
        duration: "3 months",
        skills: ["Python for Data Analysis", "Pandas & NumPy", "Tableau/Power BI", "Data Cleaning"]
      },
      {
        phase: "Advanced (Months 7-12)",
        duration: "6 months",
        skills: ["Advanced SQL", "Machine Learning Basics", "Business Intelligence", "Dashboard Creation"]
      }
    ],
    courses: [
      { title: "Google Data Analytics Certificate", platform: "Coursera", duration: "6 months", level: "Beginner" },
      { title: "Data Analysis with Python", platform: "freeCodeCamp", duration: "300 hours", level: "Intermediate" },
      { title: "SQL for Data Science", platform: "Khan Academy", duration: "Self-paced", level: "Beginner" },
      { title: "Statistics and Probability", platform: "Khan Academy", duration: "Self-paced", level: "Beginner" }
    ],
    internships: [
      { role: "Data Analyst Intern", company: "E-commerce Companies", description: "Analyze customer behavior and sales data" },
      { role: "Business Analyst Intern", company: "Consulting Firms", description: "Support data-driven decision making" },
      { role: "Research Analyst", company: "Market Research Firms", description: "Conduct data research and reporting" }
    ]
  },
  "UI/UX Designer": {
    title: "UI/UX Designer",
    description: "Create user-friendly and visually appealing digital experiences",
    icon: "🎨",
    keywords: ["design", "creativity", "user-experience", "visual-design", "communication"],
    streams: ["Arts", "Science", "Commerce", "Other"],
    skillRoadmap: [
      {
        phase: "Foundation (Months 1-3)",
        duration: "3 months",
        skills: ["Design Principles", "Color Theory", "Typography", "Figma/Adobe XD Basics"]
      },
      {
        phase: "Intermediate (Months 4-6)",
        duration: "3 months",
        skills: ["User Research", "Wireframing", "Prototyping", "Usability Testing"]
      },
      {
        phase: "Advanced (Months 7-12)",
        duration: "6 months",
        skills: ["Interaction Design", "Design Systems", "Accessibility", "Portfolio Building"]
      }
    ],
    courses: [
      { title: "Google UX Design Certificate", platform: "Coursera", duration: "6 months", level: "Beginner" },
      { title: "UI/UX Design Specialization", platform: "Coursera", duration: "4 months", level: "Beginner" },
      { title: "Figma Tutorial", platform: "YouTube (DesignCourse)", duration: "Self-paced", level: "Beginner" },
      { title: "Laws of UX", platform: "Free Website", duration: "Self-paced", level: "All Levels" }
    ],
    internships: [
      { role: "UI/UX Design Intern", company: "Design Agencies", description: "Create mockups and prototypes" },
      { role: "Product Design Intern", company: "Tech Startups", description: "Design user interfaces for products" },
      { role: "Freelance Designer", company: "Freelance Platforms", description: "Take on small design projects" }
    ]
  },
  "Digital Marketer": {
    title: "Digital Marketer",
    description: "Promote products and services through digital channels and social media",
    icon: "📱",
    keywords: ["marketing", "communication", "creativity", "social-media", "writing"],
    streams: ["Commerce", "Arts", "Other"],
    skillRoadmap: [
      {
        phase: "Foundation (Months 1-3)",
        duration: "3 months",
        skills: ["Marketing Fundamentals", "Social Media Basics", "Content Writing", "SEO Basics"]
      },
      {
        phase: "Intermediate (Months 4-6)",
        duration: "3 months",
        skills: ["Google Analytics", "Email Marketing", "Paid Advertising", "Content Strategy"]
      },
      {
        phase: "Advanced (Months 7-12)",
        duration: "6 months",
        skills: ["Marketing Automation", "Conversion Optimization", "Brand Strategy", "Campaign Management"]
      }
    ],
    courses: [
      { title: "Google Digital Marketing Certificate", platform: "Google Skillshop", duration: "Self-paced", level: "Beginner" },
      { title: "Facebook Blueprint", platform: "Meta", duration: "Self-paced", level: "Beginner" },
      { title: "HubSpot Content Marketing", platform: "HubSpot Academy", duration: "Self-paced", level: "Beginner" },
      { title: "SEO Training Course", platform: "Moz (Free)", duration: "Self-paced", level: "Beginner" }
    ],
    internships: [
      { role: "Digital Marketing Intern", company: "Marketing Agencies", description: "Manage social media and campaigns" },
      { role: "Content Marketing Intern", company: "Startups", description: "Create content and marketing materials" },
      { role: "SEO Intern", company: "E-commerce Companies", description: "Optimize website content for search" }
    ]
  },
  "Business Analyst": {
    title: "Business Analyst",
    description: "Bridge the gap between business needs and technical solutions",
    icon: "💼",
    keywords: ["business", "problem-solving", "communication", "analytical-thinking", "research"],
    streams: ["Commerce", "Engineering", "Other"],
    skillRoadmap: [
      {
        phase: "Foundation (Months 1-3)",
        duration: "3 months",
        skills: ["Business Fundamentals", "Requirements Gathering", "Documentation", "Excel Advanced"]
      },
      {
        phase: "Intermediate (Months 4-6)",
        duration: "3 months",
        skills: ["Process Modeling", "SQL Basics", "Data Analysis", "Stakeholder Management"]
      },
      {
        phase: "Advanced (Months 7-12)",
        duration: "6 months",
        skills: ["Business Intelligence Tools", "Agile Methodologies", "Project Management", "Strategic Planning"]
      }
    ],
    courses: [
      { title: "Business Analysis Fundamentals", platform: "Coursera", duration: "4 weeks", level: "Beginner" },
      { title: "Agile with Atlassian Jira", platform: "Coursera", duration: "Self-paced", level: "Beginner" },
      { title: "Excel Skills for Business", platform: "Coursera", duration: "6 months", level: "Intermediate" },
      { title: "Introduction to Business Analysis", platform: "edX", duration: "6 weeks", level: "Beginner" }
    ],
    internships: [
      { role: "Business Analyst Intern", company: "Consulting Firms", description: "Analyze business processes and requirements" },
      { role: "Product Analyst Intern", company: "Tech Companies", description: "Support product development with insights" },
      { role: "Operations Analyst", company: "Corporations", description: "Optimize business operations" }
    ]
  },
  "Cybersecurity Analyst": {
    title: "Cybersecurity Analyst",
    description: "Protect systems and networks from cyber threats and attacks",
    icon: "🔒",
    keywords: ["security", "technology", "problem-solving", "analytical-thinking", "attention-to-detail"],
    streams: ["Science", "Engineering", "Other"],
    skillRoadmap: [
      {
        phase: "Foundation (Months 1-3)",
        duration: "3 months",
        skills: ["Networking Basics", "Operating Systems", "Security Fundamentals", "Linux Command Line"]
      },
      {
        phase: "Intermediate (Months 4-6)",
        duration: "3 months",
        skills: ["Ethical Hacking", "Cryptography", "Threat Detection", "Security Tools"]
      },
      {
        phase: "Advanced (Months 7-12)",
        duration: "6 months",
        skills: ["Penetration Testing", "Incident Response", "Security Compliance", "Risk Management"]
      }
    ],
    courses: [
      { title: "Introduction to Cybersecurity", platform: "Cisco Networking Academy", duration: "6 hours", level: "Beginner" },
      { title: "Cybersecurity Essentials", platform: "Cisco Networking Academy", duration: "30 hours", level: "Beginner" },
      { title: "Google Cybersecurity Certificate", platform: "Coursera", duration: "6 months", level: "Beginner" },
      { title: "TryHackMe Learning Paths", platform: "TryHackMe", duration: "Self-paced", level: "All Levels" }
    ],
    internships: [
      { role: "Security Analyst Intern", company: "IT Companies", description: "Monitor and respond to security incidents" },
      { role: "Cybersecurity Intern", company: "Financial Institutions", description: "Support security operations" },
      { role: "Penetration Testing Intern", company: "Security Firms", description: "Conduct security assessments" }
    ]
  }
};

export const INTERESTS_OPTIONS = [
  "Coding & Programming",
  "Data & Analytics",
  "Design & Creativity",
  "Marketing & Communication",
  "Business & Strategy",
  "Security & Privacy",
  "Problem Solving",
  "Research & Analysis",
  "Social Media",
  "Technology Trends"
];

export const STRENGTHS_OPTIONS = [
  "Logical Thinking",
  "Creativity",
  "Communication",
  "Analytical Thinking",
  "Attention to Detail",
  "Problem Solving",
  "Team Collaboration",
  "Leadership",
  "Technical Skills",
  "Writing"
];
