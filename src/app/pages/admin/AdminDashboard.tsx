import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/common/StatCard';
import { Users, Briefcase, ListChecks, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

export function AdminDashboard() {
  const userGrowthData = [
    { month: 'Jan', students: 120, companies: 15 },
    { month: 'Feb', students: 180, companies: 22 },
    { month: 'Mar', students: 250, companies: 28 },
    { month: 'Apr', students: 320, companies: 35 },
    { month: 'May', students: 410, companies: 42 },
    { month: 'Jun', students: 520, companies: 50 }
  ];

  const activityData = [
    { day: 'Mon', tasks: 45, applications: 32 },
    { day: 'Tue', tasks: 52, applications: 28 },
    { day: 'Wed', tasks: 48, applications: 35 },
    { day: 'Thu', tasks: 61, applications: 42 },
    { day: 'Fri', tasks: 55, applications: 38 },
    { day: 'Sat', tasks: 38, applications: 25 },
    { day: 'Sun', tasks: 30, applications: 18 }
  ];

  return (
    <DashboardLayout role="admin" userName="Admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">System overview and analytics</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Students"
            value="520"
            icon={Users}
            color="blue"
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Total Companies"
            value="50"
            icon={Briefcase}
            color="green"
            trend={{ value: 8, isPositive: true }}
          />
          <StatCard
            title="Active Internships"
            value="78"
            icon={Briefcase}
            color="purple"
          />
          <StatCard
            title="Tasks Completed"
            value="1,234"
            icon={ListChecks}
            color="orange"
            trend={{ value: 18, isPositive: true }}
          />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* User Growth */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">User Growth</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="students" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="companies" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly Activity */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Weekly Activity</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Bar dataKey="tasks" fill="#3b82f6" />
                <Bar dataKey="applications" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Metrics */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Avg Match Score</h3>
            <p className="text-3xl font-bold text-gray-900">85%</p>
            <p className="text-sm text-green-600 mt-1">+3% from last month</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Platform Engagement</h3>
            <p className="text-3xl font-bold text-gray-900">92%</p>
            <p className="text-sm text-green-600 mt-1">Above target</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Successful Matches</h3>
            <p className="text-3xl font-bold text-gray-900">156</p>
            <p className="text-sm text-blue-600 mt-1">This month</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-gray-900 font-medium">New company registered: TechStartup Inc.</p>
                <p className="text-sm text-gray-600">5 minutes ago</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-gray-900 font-medium">32 students completed micro-tasks today</p>
                <p className="text-sm text-gray-600">1 hour ago</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-gray-900 font-medium">15 new internship postings</p>
                <p className="text-sm text-gray-600">3 hours ago</p>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Health */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Top Skills in Demand</h3>
            <div className="space-y-3">
              {[
                { skill: 'React', count: 45 },
                { skill: 'Python', count: 38 },
                { skill: 'JavaScript', count: 42 },
                { skill: 'UI/UX Design', count: 28 }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-gray-700">{item.skill}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${(item.count / 45) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-8">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">System Alerts</h3>
            <div className="space-y-3">
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm font-medium text-yellow-900">12 tasks pending approval</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm font-medium text-green-900">System performance: Excellent</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm font-medium text-blue-900">Database backup completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
