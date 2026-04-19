import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockCourses } from '../../data/mockData';
import { BookOpen, Clock, BarChart3, ExternalLink } from 'lucide-react';



export function CoursesPage() {
  return (
    <DashboardLayout role="student" userName="Alex Smith">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Recommended Courses
            </h1>
            <p className="text-gray-600">
              Curated courses to help you reach your goals
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <select className="px-4 py-2 border border-gray-200 rounded-lg bg-white
            focus:outline-none focus:ring-2 focus:ring-blue-500 transition">
            <option>All Levels</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>

          <select className="px-4 py-2 border border-gray-200 rounded-lg bg-white
            focus:outline-none focus:ring-2 focus:ring-blue-500 transition">
            <option>All Platforms</option>
            <option>Coursera</option>
            <option>Udemy</option>
            <option>Frontend Masters</option>
          </select>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {mockCourses.map((course) => (
            <div
              key={course.id}
              className="
                group relative bg-white rounded-2xl border border-gray-100
                overflow-hidden transition-all duration-300
                hover:-translate-y-2 hover:shadow-2xl hover:border-gray-200
              "
            >

              {/* Glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500
                bg-gradient-to-br from-blue-500/5 to-purple-500/5 pointer-events-none" />

              {/* Image */}
              <div className="h-44 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600" />

                {course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500
                      group-hover:scale-110 opacity-90 group-hover:opacity-100"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full relative z-10">
                    <BookOpen className="w-12 h-12 text-white opacity-80" />
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5 relative">

                {/* Badge */}
                <span
                  className={`
                    inline-block px-3 py-1 rounded-full text-xs font-medium mb-3
                    transition
                    ${course.difficulty === 'Beginner'
                      ? 'bg-green-100 text-green-700'
                      : course.difficulty === 'Intermediate'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-purple-100 text-purple-700'
                    }
                  `}
                >
                  {course.difficulty}
                </span>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-1
                  group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>

                {/* Platform */}
                <p className="text-sm text-gray-500 mb-4">
                  {course.platform}
                </p>

                {/* Info */}
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-5">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.hours}h</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <BarChart3 className="w-4 h-4" />
                    <span>{course.difficulty}</span>
                  </div>
                </div>

                {/* Button */}
                <button
                  className="
                    w-full px-4 py-2 rounded-xl
                    bg-gradient-to-r from-blue-600 to-blue-700
                    text-white font-medium
                    flex items-center justify-center gap-2
                    transition-all duration-300
                    hover:from-blue-700 hover:to-blue-800
                    hover:shadow-lg hover:shadow-blue-500/25
                    active:scale-95
                  "
                >
                  Start Course
                  <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </DashboardLayout>
  );
}