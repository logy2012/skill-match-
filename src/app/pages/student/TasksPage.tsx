import { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockTasks } from '../../data/mockData';
import { ListChecks, Upload, CheckCircle, Clock, Circle } from 'lucide-react';

export function TasksPage() {
  const [selectedTask, setSelectedTask] = useState<string | null>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-500" />;
      default:
        return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'submitted':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <DashboardLayout role="student" userName="Alex Smith">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Micro-Experience Tasks</h1>
            <p className="text-gray-600">Build real-world skills through practical projects</p>
          </div>
          <div className="flex gap-3">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Status</option>
              <option>To Do</option>
              <option>In Progress</option>
              <option>Submitted</option>
              <option>Completed</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Difficulty</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
        </div>

        {/* Progress Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <Circle className="w-4 h-4 text-gray-400" />
              <p className="text-sm text-gray-600">To Do</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {mockTasks.filter(t => t.status === 'todo').length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-blue-500" />
              <p className="text-sm text-gray-600">In Progress</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {mockTasks.filter(t => t.status === 'in-progress').length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <Upload className="w-4 h-4 text-purple-500" />
              <p className="text-sm text-gray-600">Submitted</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {mockTasks.filter(t => t.status === 'submitted').length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <p className="text-sm text-gray-600">Completed</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {mockTasks.filter(t => t.status === 'completed').length}
            </p>
          </div>
        </div>

        {/* Tasks List */}
        <div className="grid md:grid-cols-2 gap-6">
          {mockTasks.map((task) => (
            <div 
              key={task.id}
              className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-lg transition-all"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(task.status)}
                    <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                </div>

                <p className="text-gray-600 mb-4">{task.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {task.skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-xs text-gray-500">Difficulty</p>
                    <p className="text-sm font-medium text-gray-900">{task.difficulty}</p>
                  </div>
                  {task.deadline && (
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Deadline</p>
                      <p className="text-sm font-medium text-gray-900">
                        {new Date(task.deadline).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                {task.status === 'completed' ? (
                  <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg font-medium flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    View Submission
                  </button>
                ) : task.status === 'in-progress' ? (
                  <button 
                    onClick={() => setSelectedTask(task.id)}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    Upload Solution
                  </button>
                ) : task.status === 'submitted' ? (
                  <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg font-medium">
                    Pending Review
                  </button>
                ) : (
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    Start Task
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Upload Modal */}
        {selectedTask && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
            <div className="bg-white rounded-xl max-w-lg w-full p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Upload Task Solution</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GitHub Repository URL
                </label>
                <input 
                  type="url"
                  placeholder="https://github.com/username/repo"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Live Demo URL (Optional)
                </label>
                <input 
                  type="url"
                  placeholder="https://your-demo.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => setSelectedTask(null)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
