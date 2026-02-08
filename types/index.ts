export interface StudentProfile {
  name: string;
  educationLevel: string;
  stream: string;
  interests: string[];
  strengths: string[];
  preferredDomain?: string;
}

export interface Career {
  title: string;
  description: string;
  matchScore: number;
  icon: string;
}

export interface SkillRoadmap {
  phase: string;
  duration: string;
  skills: string[];
}

export interface Course {
  title: string;
  platform: string;
  duration: string;
  level: string;
}

export interface Internship {
  role: string;
  company: string;
  description: string;
}

export interface CareerResult {
  studentName: string;
  topCareers: Career[];
  skillRoadmap: SkillRoadmap[];
  recommendedCourses: Course[];
  internshipIdeas: Internship[];
}
