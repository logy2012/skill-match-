import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockInternships } from '../../data/mockData';
import { Briefcase, MapPin, Clock, DollarSign, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export function InternshipsPage() {
  const [appliedIds, setAppliedIds] = useState<string[]>([]);

  const handleApply = (id: string) => {
    setAppliedIds([...appliedIds, id]);
  };

  return (
    <DashboardLayout role="student" userName="Alex Smith">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Internship Matching</h1>
            <p className="text-gray-600">AI-powered matches based on your skills and persona</p>
          </div>
          <div className="flex gap-3">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Locations</option>
              <option>Remote</option>
              <option>On-site</option>
              <option>Hybrid</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Sort by Match</option>
              <option>Sort by Date</option>
              <option>Sort by Stipend</option>
            </select>
          </div>
        </div>

        {/* Match Summary */}
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Your Match Overview</h2>
              <p className="text-blue-100">We found {mockInternships.length} internships that match your profile</p>
            </div>
            <div className="text-center bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <p className="text-4xl font-bold">{mockInternships.filter(i => (i.matchScore || 0) >= 85).length}</p>
              <p className="text-sm text-blue-100">High Matches</p>
            </div>
          </div>
        </div>

        {/* Applications Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Available</p>
            <p className="text-2xl font-bold text-gray-900">{mockInternships.length}</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Applied</p>
            <p className="text-2xl font-bold text-gray-900">{appliedIds.length}</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Avg Match</p>
            <p className="text-2xl font-bold text-gray-900">
              {Math.round(mockInternships.reduce((sum, i) => sum + (i.matchScore || 0), 0) / mockInternships.length)}%
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Interviews</p>
            <p className="text-2xl font-bold text-gray-900">2</p>
          </div>
        </div>

        {/* Internships List */}
        <div className="space-y-6">
          {mockInternships.map((internship) => {
            const isApplied = appliedIds.includes(internship.id);
            const matchScore = internship.matchScore || 0;
            const matchColor = matchScore >= 85 ? 'bg-green-100 text-green-700' :
                              matchScore >= 70 ? 'bg-blue-100 text-blue-700' :
                              'bg-gray-100 text-gray-700';

            return (
              <div 
                key={internship.id}
                className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4 flex-1">
                      {/* Company Logo */}
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-8 h-8 text-white" />
                      </div>

                      {/* Job Info */}
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">{internship.title}</h3>
                        <p className="text-lg text-gray-700 mb-2">{internship.company}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {internship.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {internship.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {internship.stipend}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Match Score Badge */}
                    <div className={`px-4 py-2 rounded-lg font-semibold ${matchColor}`}>
                      {matchScore}% Match
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 mb-4">{internship.description}</p>

                  {/* Required Skills */}
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Required Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {internship.requiredSkills.map((skill, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    {isApplied ? (
                      <button 
                        disabled
                        className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-medium flex items-center justify-center gap-2 cursor-not-allowed"
                      >
                        <CheckCircle className="w-5 h-5" />
                        Applied
                      </button>
                    ) : (
                      <>
                        <button className="flex-1 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium">
                          View Details
                        </button>
                        <button 
                          onClick={() => handleApply(internship.id)}
                          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                        >
                          Apply Now
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Match Breakdown */}
                {matchScore >= 85 && (
                  <div className="bg-green-50 px-6 py-3 border-t border-green-200">
                    <p className="text-sm text-green-800">
                      <strong>Great match!</strong> Your skills align well with this position. You have all the required skills.
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-3">💡 Application Tips</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Focus on internships with 80%+ match scores for better success rates</li>
            <li>• Complete more micro-tasks to improve your match scores</li>
            <li>• Keep your portfolio updated with your latest projects</li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
}
