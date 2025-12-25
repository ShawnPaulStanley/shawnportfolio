import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "SHAWN PAUL STANLEY",
  title: "DATA SCIENCE AND CS STUDENT",
  location: "INDIA",
  phone: "+91 9043650539",
  email: "shawnpaulstanley@gmail.com",
  portfolio: "Portfolio",
  github: "github.com/ShawnPaulStanley",
  linkedin: "linkedin.com/in/shawn-paul-stanley",
  summary: "Dual-degree student in Data Science at IIT Madras and CSE at Karunya University with strong foundations in Python, C, Java, AI concepts, and product focused engineering. Leadership roles include Technical Lead @Google Developer Group, President @CIRA (Computer Innovation and Research Association), and Head of Business Development @E-Cell Karunya. Achievements include 3rd place at Google Mega Hackathon and ACM’s Best Manager. Experienced in building real world software solutions, AI-assisted systems, and efficient engineering workflows.",
  education: [
    {
      institution: "IITM - Indian Institute of Technology Madras",
      degree: "BS",
      major: "Data Science",
      period: "2024-Present",
      score: "7.03"
    },
    {
      institution: "Karunya University",
      degree: "B.Tech",
      major: "Computer Science and Engineering",
      period: "2024-2028",
      score: "8.71"
    }
  ],
  experience: [
    {
      company: "Google Developer Group",
      role: "Technical Lead",
      period: "November 2025 - Present"
    },
    {
      company: "CIRA - CGC",
      role: "President",
      period: "July 2025 - Present"
    },
    {
      company: "E-Cell",
      role: "Head of Business Development",
      period: "Oct 2024 - Sept 2025"
    },
    {
      company: "IAESTE",
      role: "Junior Coordinator",
      period: "Feb 2025 - December 2025"
    }
  ],
  projects: [
    {
      name: "Klean - AI Assisted Waste Collection System",
      description: "Smart waste management solution using AI to optimize collection routes and sorting.",
      link: "https://github.com/ShawnPaulStanley/KleanV"
    },
    {
      name: "Quantum Ground State Finder",
      description: "Specialized tool for finding ground states in quantum computing simulations.",
      link: "https://github.com/Kukyos/GroundStateFinder"
    },
    {
      name: "Career Guidance Tool",
      description: "Platform to help students navigate their educational and career pathways.",
      link: "https://shawnpaulstanley.github.io/CGC-CIRA/"
    }
  ],
  awards: [
    { title: "3rd Place - Google Mega Hackathon", organization: "Google" },
    { title: "ACM's Best Manager", organization: "Association for Computing Machinery" },
    { title: "Avant Grade Winner", organization: "Matrix - Karunya" }
  ],
  certifications: [
    { name: "DP-900", issuer: "Microsoft Azure" },
    { name: "AI and Vector Search", issuer: "MongoDB" },
    { name: "Python Essentials", issuer: "CISCO" },
    { name: "Java Fundamentals", issuer: "Infosys" }
  ],
  skills: ["Public Speaking", "Leadership", "Entrepreneurship", "Python", "Data Science", "Machine Learning", "System Design"],
  languages: [
    { name: "English", level: 5 },
    { name: "Hindi", level: 2 },
    { name: "German", level: 1 }
  ]
};