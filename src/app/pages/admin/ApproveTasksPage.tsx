import { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { CheckCircle, X, ExternalLink } from 'lucide-react';

interface TaskSubmission {
  id: string;
  studentName: string;
  taskTitle: string;
  submittedDate: string;
  githubUrl: string;
  demoUrl?: string;
  status: 'pending' | 'approved' | 'rejected';
}

const mockSubmissions: TaskSubmission[] = [
  {
    id: '1',
    studentName: 'Sarah Johnson',
    taskTitle: 'Build a Todo App with React',
    submittedDate: '2026-02-28',
    githubUrl: 'https://github.com/sarah/todo-app',
    demoUrl: 'https://todo-demo.netlify.app',
    status: 'pending'
  },
  {
    id: '2',
    studentName: 'Michael Chen',
    taskTitle: 'Design a Landing Page',
    submittedDate: '2026-02-27',
    githubUrl: 'https://github.com/michael/landing-page',
    demoUrl: 'https://landing-demo.vercel.app',
    status: 'pending'
  },
  {
    id: '3',
    studentName: 'Emily Rodriguez',
    taskTitle: 'Build REST API with Python',
    submittedDate: '2026-02-26',
    githubUrl: 'https://github.com/emily/rest-api',
    status: 'approved'
  },
  {
    id: '4',
    studentName: 'David Kim',
    taskTitle: 'SQL Query Optimization',
    submittedDate: '2026-02-25',
    githubUrl: 'https://github.com/david/sql-optimization',
    status: 'pending'
  }
];

export function ApproveTasksPage() {
  const [submissions, setSubmissions] = useState(mockSubmissions);
  const [selectedSubmission, setSelectedSubmission] = useState<TaskSubmission | null>(null);

  const handleApprove = (id: string) => {
    setSubmissions(submissions.map(s => 
      s.id === id ? { ...s, status: 'approved' as const } : s
    ));
    setSelectedSubmission(null);
  };

  const handleReject = (id: string) => {
    setSubmissions(submissions.map(s => 
      s.id === id ? { ...s, status: 'rejected' as const } : s
    ));
    setSelectedSubmission(null);
  };

  const pendingCount = submissions.filter(s => s.status === 'pending').length;

  return (
    <DashboardLayout role="admin" userName="Admin">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Approve Micro Tasks</h1>
          <p className="text-gray-600">Review and approve student task submissions</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Pending Review</p>
            <p className="text-3xl font-bold text-yellow-600">{pendingCount}</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Approved</p>
            <p className="text-3xl font-bold text-green-600">
              {submissions.filter(s => s.status === 'approved').length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Rejected</p>
            <p className="text-3xl font-bold text-red-600">
              {submissions.filter(s => s.status === 'rejected').length}
            </p>
          </div>
        </div>

        {/* Submissions List */}
        <div className="space-y-4">
          {submissions.map((submission) => (
            <div 
              key={submission.id}
              className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{submission.taskTitle}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>Submitted by: <strong className="text-gray-900">{submission.studentName}</strong></span>
                      <span>•</span>
                      <span>{new Date(submission.submittedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                    submission.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    submission.status === 'approved' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                  </span>
                </div>

                <div className="flex gap-3 mb-4">
                  <a 
                    href={submission.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Code
                  </a>
                  {submission.demoUrl && (
                    <a 
                      href={submission.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>

                {submission.status === 'pending' && (
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => setSelectedSubmission(submission)}
                      className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Review Submission
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Review Modal */}
        {selectedSubmission && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
            <div className="bg-white rounded-xl max-w-2xl w-full">
              <div className="border-b border-gray-200 px-6 py-4">
                <h3 className="text-xl font-semibold text-gray-900">Review Submission</h3>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Task</p>
                  <p className="text-lg font-semibold text-gray-900">{selectedSubmission.taskTitle}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Student</p>
                  <p className="text-lg font-semibold text-gray-900">{selectedSubmission.studentName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Submitted Date</p>
                  <p className="text-gray-900">{new Date(selectedSubmission.submittedDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Links</p>
                  <div className="flex gap-2">
                    <a 
                      href={selectedSubmission.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      GitHub
                    </a>
                    {selectedSubmission.demoUrl && (
                      <a 
                        href={selectedSubmission.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 px-6 py-4 flex gap-3">
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleReject(selectedSubmission.id)}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <X className="w-5 h-5" />
                  Reject
                </button>
                <button
                  onClick={() => handleApprove(selectedSubmission.id)}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Approve
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
