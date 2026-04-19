export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'company' | 'admin';
  avatar?: string;
}

export interface Persona {
  title: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  recommendedRoles: string[];
  matchScore: number;
}

export interface Skill {
  name: string;
  level: number;
  target: number;
}

export interface Course {
  id: string;
  title: string;
  platform: string;
  hours: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnail: string;
}

export interface MicroTask {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'submitted' | 'completed';
  difficulty: string;
  skills: string[];
  deadline?: string;
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  description: string;
  requiredSkills: string[];
  duration: string;
  stipend: string;
  location: string;
  matchScore?: number;
  logo?: string;
}

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  internshipTitle: string;
  matchScore: number;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  appliedDate: string;
}

export interface RoadmapPhase {
  phase: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  skills: string[];
  courses: Course[];
  tasks: string[];
}
