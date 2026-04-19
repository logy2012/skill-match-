import { Link } from 'react-router';
import { 
  LayoutDashboard, 
  Users, 
  Building, 
  Shield,
  ArrowRight,
  CheckCircle 
} from 'lucide-react';

export function ShowcasePage() {
  const features = [
    {
      title: 'Student Features',
      icon: Users,
      color: 'blue',
      items: [
        'AI Career Assessment',
        'Personalized Career Persona',
        'Skill Gap Analysis',
        'Learning Roadmap',
        'Curated Courses',
        'Micro-Experience Tasks',
        'Auto-Generated Portfolio',
        'AI-Powered Internship Matching'
      ],
      demoLink: '/student/dashboard'
    },
    {
      title: 'Company Features',
      icon: Building,
      color: 'green',
      items: [
        'Post Internship Positions',
        'AI-Matched Candidates',
        'View Student Personas',
        'Review Portfolios',
        'Application Management',
        'Hiring Analytics'
      ],
      demoLink: '/company/dashboard'
    },
    {
      title: 'Admin Features',
      icon: Shield,
      color: 'purple',
      items: [
        'User Management',
        'Task Approval System',
        'Platform Analytics',
        'System Monitoring',
        'Growth Metrics',
        'Activity Tracking'
      ],
      demoLink: '/admin/dashboard'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-800">SkillMatch+ Platform</span>
          </div>
          <Link 
            to="/" 
            className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
          >
            Home
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">Complete Platform Demo</h1>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Explore all features of SkillMatch+ - A comprehensive career development and internship matching platform
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              to="/student/dashboard"
              className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Student Demo
            </Link>
            <Link 
              to="/company/dashboard"
              className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors font-medium"
            >
              Company Demo
            </Link>
            <Link 
              to="/admin/dashboard"
              className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors font-medium"
            >
              Admin Demo
            </Link>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const colorClasses = {
              blue: 'bg-blue-100 text-blue-600',
              green: 'bg-green-100 text-green-600',
              purple: 'bg-purple-100 text-purple-600'
            };

            return (
              <div key={index} className="bg-white rounded-xl p-8 border-2 border-gray-200 hover:shadow-lg transition-shadow">
                <div className={`w-16 h-16 ${colorClasses[feature.color as keyof typeof colorClasses]} rounded-xl flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <ul className="space-y-3 mb-6">
                  {feature.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  to={feature.demoLink}
                  className="w-full px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  View Demo
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pages Overview */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">All Pages & Features</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Student Pages */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-gray-900 mb-4">Student Pages</h3>
              <ul className="space-y-2">
                {[
                  { label: 'Dashboard', path: '/student/dashboard' },
                  { label: 'AI Assessment', path: '/student/assessment' },
                  { label: 'Career Persona', path: '/student/persona' },
                  { label: 'Skill Gap Analysis', path: '/student/skill-gap' },
                  { label: 'Learning Roadmap', path: '/student/roadmap' },
                  { label: 'Courses', path: '/student/courses' },
                  { label: 'Micro Tasks', path: '/student/tasks' },
                  { label: 'Portfolio', path: '/student/portfolio' },
                  { label: 'Internships', path: '/student/internships' }
                ].map((page, idx) => (
                  <li key={idx}>
                    <Link 
                      to={page.path}
                      className="text-blue-600 hover:text-blue-700 hover:underline"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Pages */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-gray-900 mb-4">Company Pages</h3>
              <ul className="space-y-2">
                {[
                  { label: 'Dashboard', path: '/company/dashboard' },
                  { label: 'Post Internship', path: '/company/post-internship' },
                  { label: 'Applications', path: '/company/applications' }
                ].map((page, idx) => (
                  <li key={idx}>
                    <Link 
                      to={page.path}
                      className="text-green-600 hover:text-green-700 hover:underline"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admin Pages */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-gray-900 mb-4">Admin Pages</h3>
              <ul className="space-y-2">
                {[
                  { label: 'Dashboard', path: '/admin/dashboard' },
                  { label: 'Manage Users', path: '/admin/users' },
                  { label: 'Approve Tasks', path: '/admin/tasks' }
                ].map((page, idx) => (
                  <li key={idx}>
                    <Link 
                      to={page.path}
                      className="text-purple-600 hover:text-purple-700 hover:underline"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Auth Pages */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-gray-900 mb-4">Authentication</h3>
              <ul className="space-y-2">
                {[
                  { label: 'Landing Page', path: '/' },
                  { label: 'Login', path: '/login' },
                  { label: 'Register', path: '/register' }
                ].map((page, idx) => (
                  <li key={idx}>
                    <Link 
                      to={page.path}
                      className="text-gray-600 hover:text-gray-700 hover:underline"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            SkillMatch+ - Complete Platform Demo • Built with React, TypeScript, Tailwind CSS & React Router
          </p>
        </div>
      </footer>
    </div>
  );
}
