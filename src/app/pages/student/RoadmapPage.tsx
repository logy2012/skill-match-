import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockRoadmap } from '../../data/mockData';
import { CheckCircle, Circle, BookOpen, Target, Clock } from 'lucide-react';

export function RoadmapPage() {
  return (
    <DashboardLayout role="student" userName="Alex Smith">
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Learning Roadmap</h1>
          <p className="text-gray-600">A personalized path to reach your career goals</p>
        </div>

        {/* Progress Overview */}
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Overall Progress</h2>
              <p className="text-blue-100">You're on Phase 2 of your journey</p>
            </div>
            <div className="text-center bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <p className="text-4xl font-bold">45%</p>
              <p className="text-sm text-blue-100">Complete</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>

          {/* Phases */}
          <div className="space-y-8">
            {mockRoadmap.map((phase, phaseIndex) => {
              const isCompleted = phaseIndex === 0;
              const isCurrent = phaseIndex === 1;
              const isUpcoming = phaseIndex > 1;

              return (
                <div key={phaseIndex} className="relative">
                  {/* Phase Marker */}
                  <div className="flex items-start gap-6">
                    <div className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isCompleted ? 'bg-green-500' : isCurrent ? 'bg-blue-600' : 'bg-gray-300'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="w-8 h-8 text-white" />
                      ) : isCurrent ? (
                        <Target className="w-8 h-8 text-white" />
                      ) : (
                        <Circle className="w-8 h-8 text-white" />
                      )}
                    </div>

                    {/* Phase Content */}
                    <div className="flex-1 pb-8">
                      <div className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">{phase.phase}</h3>
                            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                              phase.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                              phase.level === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                              'bg-purple-100 text-purple-700'
                            }`}>
                              {phase.level}
                            </span>
                          </div>
                          {isCompleted && (
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                              ✓ Completed
                            </span>
                          )}
                          {isCurrent && (
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                              In Progress
                            </span>
                          )}
                        </div>

                        {/* Skills */}
                        <div className="mb-4">
                          <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <Target className="w-4 h-4" />
                            Skills to Master
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {phase.skills.map((skill, skillIndex) => (
                              <span 
                                key={skillIndex}
                                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Courses */}
                        <div className="mb-4">
                          <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                            <BookOpen className="w-4 h-4" />
                            Recommended Courses
                          </h4>
                          <div className="space-y-2">
                            {phase.courses.map((course, courseIndex) => (
                              <div 
                                key={courseIndex}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                              >
                                <div className="flex-1">
                                  <p className="font-medium text-gray-900">{course.title}</p>
                                  <p className="text-sm text-gray-600">{course.platform}</p>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                  <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {course.hours}h
                                  </div>
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    course.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                                    course.difficulty === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                                    'bg-purple-100 text-purple-700'
                                  }`}>
                                    {course.difficulty}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tasks */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Practice Tasks</h4>
                          <ul className="space-y-2">
                            {phase.tasks.map((task, taskIndex) => (
                              <li key={taskIndex} className="flex items-start gap-2 text-gray-700">
                                <CheckCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                                  isCompleted ? 'text-green-500' : isCurrent && taskIndex === 0 ? 'text-blue-500' : 'text-gray-300'
                                }`} />
                                <span>{task}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-3">🎯 Your Next Steps</h3>
          <div className="space-y-2 text-sm text-blue-700">
            <p>• Complete the "React - The Complete Guide" course on Udemy</p>
            <p>• Build a weather app with API integration (Micro Task)</p>
            <p>• Practice responsive design principles</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
