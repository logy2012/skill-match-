import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/common/StatCard';
import { Briefcase, Users, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { mockInternships, mockApplications } from '../../data/mockData';

export function CompanyDashboard() {
  const postedInternships = mockInternships.length;
  const totalApplications = mockApplications.length;
  const pendingReview = mockApplications.filter(a => a.status === 'pending').length;
  const avgMatchScore = Math.round(
    mockApplications.reduce((sum, a) => sum + a.matchScore, 0) / mockApplications.length
  );

  return (
    <DashboardLayout role="company" userName="TechCorp Recruiter">
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Company Dashboard</h1>
          <p className="text-gray-600">Manage your internships and review applicants</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Posted Internships"
            value={postedInternships}
            icon={Briefcase}
            color="blue"
          />
          <StatCard
            title="Total Applications"
            value={totalApplications}
            icon={Users}
            color="green"
            trend={{ value: 15, isPositive: true }}
          />
          <StatCard
            title="Pending Review"
            value={pendingReview}
            icon={TrendingUp}
            color="orange"
          />
          <StatCard
            title="Avg Match Score"
            value={`${avgMatchScore}%`}
            icon={CheckCircle}
            color="purple"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white">
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link 
              to="/company/post-internship"
              className="bg-white/20 backdrop-blur-sm rounded-lg p-4 hover:bg-white/30 transition-colors border border-white/30"
            >
              <Briefcase className="w-8 h-8 mb-2" />
              <p className="font-semibold">Post New Internship</p>
              <p className="text-sm text-blue-100">Create a new position</p>
            </Link>
            <Link 
              to="/company/applications"
              className="bg-white/20 backdrop-blur-sm rounded-lg p-4 hover:bg-white/30 transition-colors border border-white/30"
            >
              <Users className="w-8 h-8 mb-2" />
              <p className="font-semibold">Review Applications</p>
              <p className="text-sm text-blue-100">{pendingReview} pending</p>
            </Link>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 border border-white/30">
              <CheckCircle className="w-8 h-8 mb-2" />
              <p className="font-semibold">Manage Team</p>
              <p className="text-sm text-blue-100">Add team members</p>
            </div>
          </div>
        </div>

        {/* Posted Internships */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Your Posted Internships</h2>
            <Link 
              to="/company/post-internship"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
            >
              Post New <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {mockInternships.slice(0, 3).map((internship) => (
              <div 
                key={internship.id}
                className="p-5 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{internship.title}</h3>
                    <div className="flex gap-4 text-sm text-gray-600">
                      <span>{internship.location}</span>
                      <span>•</span>
                      <span>{internship.duration}</span>
                      <span>•</span>
                      <span>{internship.stipend}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                      Active
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {Math.floor(Math.random() * 10) + 5} Applicants
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {internship.requiredSkills.slice(0, 4).map((skill, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Applications */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Applications</h2>
            <Link 
              to="/company/applications"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {mockApplications.map((application) => (
              <div 
                key={application.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{application.studentName}</h3>
                    <p className="text-sm text-gray-600">{application.internshipTitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-600">{application.matchScore}% Match</p>
                    <p className="text-xs text-gray-500">{new Date(application.appliedDate).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    application.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    application.status === 'reviewed' ? 'bg-blue-100 text-blue-700' :
                    application.status === 'accepted' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {application.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hiring Analytics */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Hires</h3>
            <p className="text-3xl font-bold text-gray-900">12</p>
            <p className="text-sm text-green-600 mt-1">+3 this month</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Response Rate</h3>
            <p className="text-3xl font-bold text-gray-900">94%</p>
            <p className="text-sm text-green-600 mt-1">Above average</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Time to Hire</h3>
            <p className="text-3xl font-bold text-gray-900">14d</p>
            <p className="text-sm text-blue-600 mt-1">Average</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
