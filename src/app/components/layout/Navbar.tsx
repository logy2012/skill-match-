import { Bell, User, LogOut } from 'lucide-react';
import { Link } from 'react-router';
import { MobileMenu } from './MobileMenu';
import { 
  LayoutDashboard, 
  Brain, 
  Target, 
  BookOpen, 
  ListChecks, 
  Briefcase, 
  FolderOpen,
  Building2,
  Users as UsersIcon,
  FileText,
  BarChart3,
  Settings
} from 'lucide-react';

interface NavbarProps {
  userName?: string;
  role?: string;
}

export function Navbar({ userName = "User", role }: NavbarProps) {
  const studentLinks = [
    { path: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/student/assessment', icon: Brain, label: 'AI Assessment' },
    { path: '/student/persona', icon: Target, label: 'My Persona' },
    { path: '/student/skill-gap', icon: BarChart3, label: 'Skill Gap' },
    { path: '/student/roadmap', icon: BookOpen, label: 'Learning Roadmap' },
    { path: '/student/courses', icon: BookOpen, label: 'Courses' },
    { path: '/student/tasks', icon: ListChecks, label: 'Micro Tasks' },
    { path: '/student/portfolio', icon: FolderOpen, label: 'Portfolio' },
    { path: '/student/internships', icon: Briefcase, label: 'Internships' },
  ];
  
  const companyLinks = [
    { path: '/company/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/company/post-internship', icon: FileText, label: 'Post Internship' },
    { path: '/company/applications', icon: UsersIcon, label: 'Applications' },
    { path: '/company/settings', icon: Settings, label: 'Settings' },
  ];
  
  const adminLinks = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/users', icon: UsersIcon, label: 'Manage Users' },
    { path: '/admin/tasks', icon: ListChecks, label: 'Approve Tasks' },
    { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
  ];
  
  const links = role === 'student' ? studentLinks : role === 'company' ? companyLinks : adminLinks;

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        {role && <MobileMenu role={role as any} links={links} />}
        <h2 className="text-xl font-semibold text-gray-800">
          {role === 'student' ? 'Student Dashboard' : role === 'company' ? 'Company Dashboard' : role === 'admin' ? 'Admin Panel' : 'Dashboard'}
        </h2>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-blue-600 rounded-full"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="text-sm hidden sm:block">
            <p className="font-medium text-gray-800">{userName}</p>
            <p className="text-xs text-gray-500 capitalize">{role}</p>
          </div>
          <Link to="/" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <LogOut className="w-4 h-4 text-gray-600" />
          </Link>
        </div>
      </div>
    </nav>
  );
}