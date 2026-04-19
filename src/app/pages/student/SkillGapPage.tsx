import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { SkillBar } from '../../components/common/SkillBar';
import { mockSkills } from '../../data/mockData';
import { BarChart3, Target, TrendingUp } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend } from 'recharts';

export function SkillGapPage() {
  const radarData = mockSkills.map(skill => ({
    skill: skill.name,
    current: skill.level,
    target: skill.target
  }));

  const avgGap = Math.round(
    mockSkills.reduce((sum, s) => sum + (s.target - s.level), 0) / mockSkills.length
  );

  return (
    <DashboardLayout role="student" userName="Alex Smith">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Skill Gap Analysis</h1>
          <p className="text-gray-600">Track your progress and identify areas for improvement</p>
        </div>

        {/* Summary Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Skills</p>
                <p className="text-2xl font-bold text-gray-900">{mockSkills.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg Current Level</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(mockSkills.reduce((sum, s) => sum + s.level, 0) / mockSkills.length)}%
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg Gap</p>
                <p className="text-2xl font-bold text-gray-900">{avgGap}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Skills Overview</h2>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="skill" tick={{ fill: '#6b7280', fontSize: 12 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#6b7280' }} />
              <Radar name="Current Level" dataKey="current" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} />
              <Radar name="Target Level" dataKey="target" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Skill Bars */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Detailed Breakdown</h2>
          <div className="space-y-6">
            {mockSkills.map((skill, index) => (
              <SkillBar key={index} name={skill.name} level={skill.level} target={skill.target} />
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-4">📚 Recommendations</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <p className="font-medium text-gray-900 mb-2">Priority Skills</p>
              <p className="text-sm text-gray-600">
                Focus on {mockSkills.sort((a, b) => (b.target - b.level) - (a.target - a.level))[0].name} - 
                it has the largest gap to close
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <p className="font-medium text-gray-900 mb-2">Learning Path</p>
              <p className="text-sm text-gray-600">
                Check your roadmap for curated courses and tasks to improve these skills
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
