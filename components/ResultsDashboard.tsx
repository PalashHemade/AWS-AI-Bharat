"use client";

import type { CareerResult } from "@/types";

interface ResultsDashboardProps {
  results: CareerResult;
  onReset: () => void;
}

export default function ResultsDashboard({ results, onReset }: ResultsDashboardProps) {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
              Your Career Plan, {results.studentName}! 🎉
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Based on your profile, here are your personalized recommendations
            </p>
          </div>
          <button
            onClick={onReset}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-lg font-semibold transition-colors"
          >
            ← Start Over
          </button>
        </div>
      </div>

      {/* Top Career Suggestions */}
      <section className="mb-8">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          🎯 Top Career Suggestions
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {results.topCareers.map((career, index) => (
            <div
              key={career.title}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{career.icon}</span>
                <div className="text-right">
                  <div className="text-sm text-gray-500 dark:text-gray-400">Match Score</div>
                  <div className="text-2xl font-bold text-blue-600">{career.matchScore}%</div>
                </div>
              </div>
              <div className="flex items-center mb-2">
                {index === 0 && <span className="text-yellow-500 mr-2">👑</span>}
                <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                  {career.title}
                </h4>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {career.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Skill Roadmap */}
      <section className="mb-8">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          📚 Skill Roadmap for {results.topCareers[0].title}
        </h3>
        <div className="space-y-4">
          {results.skillRoadmap.map((phase, index) => (
            <div
              key={phase.phase}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            >
              <div className="flex items-start">
                <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                      {phase.phase}
                    </h4>
                    <span className="text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full">
                      {phase.duration}
                    </span>
                  </div>
                  <div className="grid md:grid-cols-2 gap-2">
                    {phase.skills.map(skill => (
                      <div
                        key={skill}
                        className="flex items-center text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Courses */}
      <section className="mb-8">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          🎓 Recommended Free Courses
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {results.recommendedCourses.map(course => (
            <div
              key={course.title}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-bold text-gray-800 dark:text-white flex-1">
                  {course.title}
                </h4>
                <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded-full ml-2">
                  FREE
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <span className="mr-2">🏫</span>
                  <span>{course.platform}</span>
                </div>
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <span className="mr-2">⏱️</span>
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <span className="mr-2">📊</span>
                  <span>{course.level}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Internship Ideas */}
      <section className="mb-8">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          💼 Internship Ideas
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {results.internshipIdeas.map(internship => (
            <div
              key={internship.role}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
                {internship.role}
              </h4>
              <p className="text-sm text-blue-600 dark:text-blue-400 mb-3">
                {internship.company}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {internship.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Next Steps */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">🚀 Ready to Start Your Journey?</h3>
        <p className="mb-6">
          Follow your personalized roadmap, enroll in recommended courses, and start building your skills today!
        </p>
        <div className="flex gap-4">
          <button
            onClick={() => window.print()}
            className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            📄 Save as PDF
          </button>
          <button
            onClick={onReset}
            className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-lg font-semibold transition-colors"
          >
            🔄 Try Another Profile
          </button>
        </div>
      </div>
    </div>
  );
}
