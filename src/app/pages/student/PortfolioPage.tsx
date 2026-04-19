import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockTasks } from '../../data/mockData';
import { FolderOpen, Download, ExternalLink, Github } from 'lucide-react';

export function PortfolioPage() {
  const completedTasks = mockTasks.filter(t => t.status === 'completed');
  
  const allSkills = Array.from(new Set(completedTasks.flatMap(t => t.skills)));

  return (
    <DashboardLayout role="student" userName="Alex Smith">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Portfolio</h1>
            <p className="text-gray-600">Showcase of your completed projects and skills</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>

        {/* Portfolio Header */}
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-8 text-white">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Alex Smith</h2>
              <p className="text-lg text-blue-100 mb-4">Full Stack Developer | Creative Problem Solver</p>
              <div className="flex gap-3">
                <a href="#" className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors flex items-center gap-2">
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a href="#" className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors flex items-center gap-2">
                  <ExternalLink className="w-4 h-4" />
                  LinkedIn
                </a>
              </div>
            </div>
            <div className="text-center bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <p className="text-4xl font-bold">{completedTasks.length}</p>
              <p className="text-sm text-blue-100">Projects</p>
            </div>
          </div>
        </div>

        {/* Skills Earned */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Skills Demonstrated</h2>
          <div className="flex flex-wrap gap-2">
            {allSkills.map((skill, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium border border-blue-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Projects Gallery */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Completed Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {completedTasks.map((task) => (
              <div 
                key={task.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Project Preview */}
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <FolderOpen className="w-16 h-16 text-white opacity-50" />
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{task.title}</h3>
                  <p className="text-gray-600 mb-4">{task.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {task.skills.map((skill, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium flex items-center justify-center gap-2">
                      <Github className="w-4 h-4" />
                      Code
                    </button>
                    <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600 mb-2">{completedTasks.length}</p>
              <p className="text-gray-600">Projects Completed</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-center">
              <p className="text-4xl font-bold text-green-600 mb-2">{allSkills.length}</p>
              <p className="text-gray-600">Skills Demonstrated</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-center">
              <p className="text-4xl font-bold text-purple-600 mb-2">87%</p>
              <p className="text-gray-600">Portfolio Match Score</p>
            </div>
          </div>
        </div>

        {/* Share Portfolio */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-3">📤 Share Your Portfolio</h3>
          <div className="flex gap-3">
            <input 
              type="text"
              value="https://skillmatch.app/portfolio/alex-smith"
              readOnly
              className="flex-1 px-4 py-2 bg-white border border-blue-200 rounded-lg"
            />
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Copy Link
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
