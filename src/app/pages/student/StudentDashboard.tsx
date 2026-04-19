import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/common/StatCard';
import { 
  Target, 
  TrendingUp, 
  ListChecks, 
  Briefcase,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router';
import { mockPersona, mockSkills, mockTasks, mockInternships } from '../../data/mockData';

export function StudentDashboard() {
  const completedTasks = mockTasks.filter(t => t.status === 'completed').length;
  const inProgressTasks = mockTasks.filter(t => t.status === 'in-progress').length;
  const avgSkillLevel = Math.round(mockSkills.reduce((sum, s) => sum + s.level, 0) / mockSkills.length);

  return (
    <DashboardLayout role="student" userName="Alex Smith">
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, Alex! 👋</h1>
          <p className="text-gray-600">Here's what's happening with your career journey today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Avg Skill Level"
            value={`${avgSkillLevel}%`}
            icon={TrendingUp}
            color="blue"
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Tasks Completed"
            value={completedTasks}
            icon={CheckCircle}
            color="green"
          />
          <StatCard
            title="In Progress"
            value={inProgressTasks}
            icon={Clock}
            color="orange"
          />
          <StatCard
            title="Match Score"
            value={mockPersona.matchScore}
            icon={Target}
            color="purple"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Persona Card */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Your Persona</h2>
              <Link to="/student/persona" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                View Details <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{mockPersona.title}</h3>
              <p className="text-gray-700 mb-4">{mockPersona.description}</p>
              <div className="flex flex-wrap gap-2">
                {mockPersona.strengths.slice(0, 3).map((strength, index) => (
                  <span key={index} className="px-3 py-1 bg-white rounded-full text-sm font-medium text-blue-600 border border-blue-200">
                    {strength}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link 
                to="/student/assessment" 
                className="block p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
              >
                <p className="font-medium text-blue-900">Retake Assessment</p>
                <p className="text-sm text-blue-700">Update your persona</p>
              </Link>
              <Link 
                to="/student/roadmap" 
                className="block p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors border border-purple-200"
              >
                <p className="font-medium text-purple-900">View Roadmap</p>
                <p className="text-sm text-purple-700">Check your progress</p>
              </Link>
              <Link 
                to="/student/tasks" 
                className="block p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors border border-green-200"
              >
                <p className="font-medium text-green-900">Start a Task</p>
                <p className="text-sm text-green-700">Build your portfolio</p>
              </Link>
            </div>
          </div>
        </div>

        {/* Skill Gap Summary */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Skill Gap Summary</h2>
            <Link to="/student/skill-gap" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockSkills.slice(0, 4).map((skill, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-2">{skill.name}</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{skill.level}%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Target: {skill.target}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* Latest Tasks & Internships */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Latest Micro Tasks */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Latest Tasks</h2>
              <Link to="/student/tasks" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {mockTasks.slice(0, 3).map((task) => (
                <div key={task.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{task.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      task.status === 'completed' ? 'bg-green-100 text-green-700' :
                      task.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{task.description.slice(0, 60)}...</p>
                </div>
              ))}
            </div>
          </div>

          {/* Top Internship Matches */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Top Matches</h2>
              <Link to="/student/internships" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {mockInternships.slice(0, 3).map((internship) => (
                <div key={internship.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{internship.title}</h3>
                      <p className="text-sm text-gray-600">{internship.company}</p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                      {internship.matchScore}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{internship.location} • {internship.duration}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">Complete your profile to improve matches!</h3>
              <p className="text-sm text-blue-700">Upload a profile picture and complete your bio to get better internship recommendations.</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
