"use client";

import { useState } from "react";
import StudentForm from "@/components/StudentForm";
import ResultsDashboard from "@/components/ResultsDashboard";
import { generateCareerRecommendations } from "@/lib/careerEngine";
import type { StudentProfile, CareerResult } from "@/types";

export default function PlannerPage() {
  const [results, setResults] = useState<CareerResult | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const handleFormSubmit = (profile: StudentProfile) => {
    const recommendations = generateCareerRecommendations(profile);
    setResults(recommendations);
  };

  const handleReset = () => {
    setResults(null);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        {/* Header */}
        <header className="container mx-auto px-4 py-6 flex justify-between items-center">
          <a href="/" className="text-2xl font-bold text-gray-800 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
            ← AI Career Planner
          </a>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-white dark:bg-gray-700 shadow-md hover:shadow-lg transition-shadow"
            aria-label="Toggle dark mode"
          >
            {darkMode ? "🌞" : "🌙"}
          </button>
        </header>

        <main className="container mx-auto px-4 py-8">
          {!results ? (
            <StudentForm onSubmit={handleFormSubmit} />
          ) : (
            <ResultsDashboard results={results} onReset={handleReset} />
          )}
        </main>
      </div>
    </div>
  );
}
