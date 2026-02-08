"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        {/* Header */}
        <header className="container mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            AI Career Planner
          </h1>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-white dark:bg-gray-700 shadow-md hover:shadow-lg transition-shadow"
            aria-label="Toggle dark mode"
          >
            {darkMode ? "🌞" : "🌙"}
          </button>
        </header>

        {/* Hero Section */}
        <main className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              AI Career & Skill Path Planner
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Discover your ideal career path based on your interests, strengths, and academic background
            </p>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Personalized Recommendations
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Get career suggestions tailored to your unique profile
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Skill Roadmaps
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Step-by-step learning paths for your chosen career
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Internship Ideas
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Practical opportunities to gain real-world experience
                </p>
              </div>
            </div>

            {/* How It Works */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg mb-12">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                How It Works
              </h3>
              <div className="grid md:grid-cols-4 gap-4 text-left">
                <div className="flex items-start">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white mb-1">
                      Fill Your Profile
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Share your education, interests, and strengths
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white mb-1">
                      AI Analysis
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Our system analyzes your profile
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white mb-1">
                      Get Recommendations
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Receive personalized career paths
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white mb-1">
                      Start Learning
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Follow your customized roadmap
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Link
              href="/planner"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-12 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Get Started →
            </Link>
          </div>
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-8 text-center text-gray-600 dark:text-gray-400">
          <p>© 2026 AI Career & Skill Path Planner. Built for students, by students.</p>
        </footer>
      </div>
    </div>
  );
}
