import { Link, useLocation } from 'react-router';
import { 
  LayoutDashboard, 
  Brain, 
  Target, 
  BookOpen, 
  ListChecks, 
  Briefcase, 
  FolderOpen,
  Building2,
  Users,
  FileText,
  BarChart3,
  Settings
} from 'lucide-react';

interface SidebarProps {
  role: 'student' | 'company' | 'admin';
}

export function Sidebar({ role }: SidebarProps) {
  const location = useLocation();
  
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
    { path: '/company/applications', icon: Users, label: 'Applications' },
    { path: '/company/settings', icon: Settings, label: 'Settings' },
  ];
  
  const adminLinks = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/users', icon: Users, label: 'Manage Users' },
    { path: '/admin/tasks', icon: ListChecks, label: 'Approve Tasks' },
    { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
  ];
  
  const links = role === 'student' ? studentLinks : role === 'company' ? companyLinks : adminLinks;
  
  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-gray-800">SkillMatch+</span>
        </Link>
      </div>
      
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            
            return (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
