
export interface Education {
  institution: string;
  degree: string;
  major: string;
  period: string;
  score: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
}

export interface Project {
  name: string;
  description: string;
  link: string;
}

export interface Award {
  title: string;
  organization: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface ResumeData {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  portfolio: string;
  github: string;
  linkedin: string;
  summary: string;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  awards: Award[];
  certifications: Certification[];
  skills: string[];
  languages: { name: string; level: number }[];
}
