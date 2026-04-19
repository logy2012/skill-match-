import { createBrowserRouter } from 'react-router';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ShowcasePage } from './pages/ShowcasePage';

// Student Pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { AssessmentPage } from './pages/student/AssessmentPage';
import { PersonaPage } from './pages/student/PersonaPage';
import { SkillGapPage } from './pages/student/SkillGapPage';
import { RoadmapPage } from './pages/student/RoadmapPage';
import { CoursesPage } from './pages/student/CoursesPage';
import { TasksPage } from './pages/student/TasksPage';
import { PortfolioPage } from './pages/student/PortfolioPage';
import { InternshipsPage } from './pages/student/InternshipsPage';

// Company Pages
import { CompanyDashboard } from './pages/company/CompanyDashboard';
import { PostInternshipPage } from './pages/company/PostInternshipPage';
import { ApplicationsPage } from './pages/company/ApplicationsPage';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageUsersPage } from './pages/admin/ManageUsersPage';
import { ApproveTasksPage } from './pages/admin/ApproveTasksPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LandingPage,
  },
  {
    path: '/showcase',
    Component: ShowcasePage,
  },
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '/register',
    Component: RegisterPage,
  },
  // Student Routes
  {
    path: '/student/dashboard',
    Component: StudentDashboard,
  },
  {
    path: '/student/assessment',
    Component: AssessmentPage,
  },
  {
    path: '/student/persona',
    Component: PersonaPage,
  },
  {
    path: '/student/skill-gap',
    Component: SkillGapPage,
  },
  {
    path: '/student/roadmap',
    Component: RoadmapPage,
  },
  {
    path: '/student/courses',
    Component: CoursesPage,
  },
  {
    path: '/student/tasks',
    Component: TasksPage,
  },
  {
    path: '/student/portfolio',
    Component: PortfolioPage,
  },
  {
    path: '/student/internships',
    Component: InternshipsPage,
  },
  // Company Routes
  {
    path: '/company/dashboard',
    Component: CompanyDashboard,
  },
  {
    path: '/company/post-internship',
    Component: PostInternshipPage,
  },
  {
    path: '/company/applications',
    Component: ApplicationsPage,
  },
  {
    path: '/company/settings',
    Component: CompanyDashboard, // Placeholder
  },
  // Admin Routes
  {
    path: '/admin/dashboard',
    Component: AdminDashboard,
  },
  {
    path: '/admin/users',
    Component: ManageUsersPage,
  },
  {
    path: '/admin/tasks',
    Component: ApproveTasksPage,
  },
  {
    path: '/admin/analytics',
    Component: AdminDashboard, // Placeholder
  },
  {
    path: '*',
    Component: NotFoundPage,
  },
]);
