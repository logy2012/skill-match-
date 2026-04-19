import { Persona, Skill, Course, MicroTask, Internship, Application, RoadmapPhase } from '../types';

export const mockPersona: Persona = {
  title: "Creative Problem Solver",
  description: "You excel at finding innovative solutions to complex challenges. Your analytical mindset combined with creative thinking makes you ideal for roles requiring both technical expertise and strategic vision.",
  strengths: [
    "Analytical thinking",
    "Creative problem-solving",
    "Quick learner",
    "Team collaboration",
    "Adaptability"
  ],
  weaknesses: [
    "Public speaking",
    "Time management under pressure",
    "Advanced data structures"
  ],
  recommendedRoles: [
    "Full Stack Developer",
    "Product Manager",
    "UX Engineer",
    "Solution Architect"
  ],
  matchScore: 87
};

export const mockSkills: Skill[] = [
  { name: "JavaScript", level: 75, target: 90 },
  { name: "React", level: 70, target: 85 },
  { name: "Python", level: 60, target: 80 },
  { name: "SQL", level: 50, target: 75 },
  { name: "UI/UX Design", level: 65, target: 80 },
  { name: "Problem Solving", level: 80, target: 90 },
  { name: "Communication", level: 55, target: 75 },
  { name: "Team Leadership", level: 45, target: 70 }
];

export const mockCourses: Course[] = [
  {
    id: "1",
    title: "Advanced React Patterns",
    platform: "Frontend Masters",
    hours: 12,
    difficulty: "Advanced",
    thumbnail: "/images/react-course.png"
  },
  {
    id: "2",
    title: "Python for Data Science",
    platform: "Coursera",
    hours: 20,
    difficulty: "Intermediate",
    thumbnail: "/images/python-course.png"
  },
  {
    id: "3",
    title: "SQL Database Fundamentals",
    platform: "Udemy",
    hours: 8,
    difficulty: "Beginner",
    thumbnail: "/images/sql-course.png"
  },
  {
    id: "4",
    title: "UI/UX Design Principles",
    platform: "Interaction Design Foundation",
    hours: 15,
    difficulty: "Intermediate",
    thumbnail: "/images/ui-ux-course.png"
  }
];

export const mockTasks: MicroTask[] = [
  {
    id: "1",
    title: "Build a Todo App with React",
    description: "Create a fully functional todo application using React hooks and local storage",
    status: "completed",
    difficulty: "Beginner",
    skills: ["React", "JavaScript", "CSS"],
    deadline: "2026-03-15"
  },
  {
    id: "2",
    title: "Design a Landing Page",
    description: "Design and develop a modern landing page for a fictional product",
    status: "in-progress",
    difficulty: "Intermediate",
    skills: ["UI/UX", "HTML", "CSS"],
    deadline: "2026-03-20"
  },
  {
    id: "3",
    title: "Build REST API with Python",
    description: "Create a RESTful API using Flask or FastAPI with authentication",
    status: "todo",
    difficulty: "Intermediate",
    skills: ["Python", "API Design", "Authentication"]
  },
  {
    id: "4",
    title: "SQL Query Optimization",
    description: "Optimize a set of complex SQL queries for better performance",
    status: "todo",
    difficulty: "Advanced",
    skills: ["SQL", "Database Design"]
  }
];

export const mockInternships: Internship[] = [
  {
    id: "1",
    title: "Frontend Developer Intern",
    company: "TechCorp",
    description: "Work on building modern web applications using React and TypeScript",
    requiredSkills: ["React", "JavaScript", "TypeScript", "CSS"],
    duration: "3 months",
    stipend: "$1,500/month",
    location: "Remote",
    matchScore: 92,
    logo: ""
  },
  {
    id: "2",
    title: "Full Stack Developer Intern",
    company: "StartupXYZ",
    description: "Join our team to build scalable web applications from front to back",
    requiredSkills: ["React", "Node.js", "SQL", "API Design"],
    duration: "6 months",
    stipend: "$2,000/month",
    location: "San Francisco, CA",
    matchScore: 85,
    logo: ""
  },
  {
    id: "3",
    title: "UX Design Intern",
    company: "DesignHub",
    description: "Help design user-centered experiences for web and mobile applications",
    requiredSkills: ["Figma", "UI/UX Design", "User Research", "Prototyping"],
    duration: "4 months",
    stipend: "$1,800/month",
    location: "New York, NY",
    matchScore: 78,
    logo: ""
  },
  {
    id: "4",
    title: "Python Developer Intern",
    company: "DataTech Solutions",
    description: "Build data processing pipelines and automation tools",
    requiredSkills: ["Python", "SQL", "Data Analysis", "APIs"],
    duration: "3 months",
    stipend: "$1,600/month",
    location: "Remote",
    matchScore: 73,
    logo: ""
  }
];

export const mockApplications: Application[] = [
  {
    id: "1",
    studentId: "s1",
    studentName: "Sarah Johnson",
    internshipTitle: "Frontend Developer Intern",
    matchScore: 92,
    status: "pending",
    appliedDate: "2026-02-28"
  },
  {
    id: "2",
    studentId: "s2",
    studentName: "Michael Chen",
    internshipTitle: "Frontend Developer Intern",
    matchScore: 88,
    status: "reviewed",
    appliedDate: "2026-02-27"
  },
  {
    id: "3",
    studentId: "s3",
    studentName: "Emily Rodriguez",
    internshipTitle: "Full Stack Developer Intern",
    matchScore: 85,
    status: "accepted",
    appliedDate: "2026-02-25"
  }
];

export const mockRoadmap: RoadmapPhase[] = [
  {
    phase: "Phase 1: Foundation",
    level: "Beginner",
    skills: ["JavaScript Basics", "HTML & CSS", "Git Fundamentals", "Problem Solving"],
    courses: [
      {
        id: "c1",
        title: "JavaScript Fundamentals",
        platform: "freeCodeCamp",
        hours: 10,
        difficulty: "Beginner",
        thumbnail: ""
      },
      {
        id: "c2",
        title: "HTML & CSS Complete Guide",
        platform: "Udemy",
        hours: 12,
        difficulty: "Beginner",
        thumbnail: ""
      }
    ],
    tasks: [
      "Build a personal portfolio website",
      "Create a calculator app",
      "Complete 20 coding challenges"
    ]
  },
  {
    phase: "Phase 2: Intermediate Skills",
    level: "Intermediate",
    skills: ["React", "API Integration", "State Management", "Responsive Design"],
    courses: [
      {
        id: "c3",
        title: "React - The Complete Guide",
        platform: "Udemy",
        hours: 40,
        difficulty: "Intermediate",
        thumbnail: ""
      },
      {
        id: "c4",
        title: "REST API Design",
        platform: "Pluralsight",
        hours: 8,
        difficulty: "Intermediate",
        thumbnail: ""
      }
    ],
    tasks: [
      "Build a weather app with API integration",
      "Create a task management application",
      "Design a responsive e-commerce page"
    ]
  },
  {
    phase: "Phase 3: Advanced Topics",
    level: "Advanced",
    skills: ["TypeScript", "Testing", "Performance Optimization", "System Design"],
    courses: [
      {
        id: "c5",
        title: "Advanced TypeScript",
        platform: "Frontend Masters",
        hours: 15,
        difficulty: "Advanced",
        thumbnail: ""
      },
      {
        id: "c6",
        title: "Web Performance Optimization",
        platform: "Google Developers",
        hours: 6,
        difficulty: "Advanced",
        thumbnail: ""
      }
    ],
    tasks: [
      "Build a real-time collaboration tool",
      "Implement comprehensive testing suite",
      "Optimize a large-scale application"
    ]
  }
];
