"use client";

import { useState } from "react";
import { INTERESTS_OPTIONS, STRENGTHS_OPTIONS } from "@/lib/careerData";
import type { StudentProfile } from "@/types";

interface StudentFormProps {
  onSubmit: (profile: StudentProfile) => void;
}

export default function StudentForm({ onSubmit }: StudentFormProps) {
  const [formData, setFormData] = useState<StudentProfile>({
    name: "",
    educationLevel: "",
    stream: "",
    interests: [],
    strengths: [],
    preferredDomain: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [progress, setProgress] = useState(0);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.educationLevel) {
      newErrors.educationLevel = "Education level is required";
    }

    if (!formData.stream) {
      newErrors.stream = "Stream is required";
    }

    if (formData.interests.length === 0) {
      newErrors.interests = "Please select at least one interest";
    }

    if (formData.strengths.length === 0) {
      newErrors.strengths = "Please select at least one strength";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateProgress = () => {
    let completed = 0;
    if (formData.name.trim()) completed += 20;
    if (formData.educationLevel) completed += 20;
    if (formData.stream) completed += 20;
    if (formData.interests.length > 0) completed += 20;
    if (formData.strengths.length > 0) completed += 20;
    setProgress(completed);
  };

  const handleInputChange = (field: keyof StudentProfile, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: "" }));
    setTimeout(calculateProgress, 0);
  };

  const handleCheckboxChange = (field: "interests" | "strengths", value: string) => {
    setFormData(prev => {
      const currentArray = prev[field];
      const newArray = currentArray.includes(value)
        ? currentArray.filter(item => item !== value)
        : [...currentArray, value];
      return { ...prev, [field]: newArray };
    });
    setErrors(prev => ({ ...prev, [field]: "" }));
    setTimeout(calculateProgress, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const isFormValid = formData.name.trim() && formData.educationLevel && formData.stream && 
                      formData.interests.length > 0 && formData.strengths.length > 0;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Tell Us About Yourself
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Fill in your details to get personalized career recommendations
        </p>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.name ? "border-red-500" : "border-gray-300 dark:border-gray-600"
              } bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
              placeholder="Enter your full name"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Education Level */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Education Level *
            </label>
            <select
              value={formData.educationLevel}
              onChange={(e) => handleInputChange("educationLevel", e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.educationLevel ? "border-red-500" : "border-gray-300 dark:border-gray-600"
              } bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value="">Select your education level</option>
              <option value="School">School</option>
              <option value="Undergraduate">Undergraduate</option>
              <option value="Postgraduate">Postgraduate</option>
            </select>
            {errors.educationLevel && <p className="text-red-500 text-sm mt-1">{errors.educationLevel}</p>}
          </div>

          {/* Stream */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Stream *
            </label>
            <select
              value={formData.stream}
              onChange={(e) => handleInputChange("stream", e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.stream ? "border-red-500" : "border-gray-300 dark:border-gray-600"
              } bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value="">Select your stream</option>
              <option value="Science">Science</option>
              <option value="Commerce">Commerce</option>
              <option value="Arts">Arts</option>
              <option value="Engineering">Engineering</option>
              <option value="Other">Other</option>
            </select>
            {errors.stream && <p className="text-red-500 text-sm mt-1">{errors.stream}</p>}
          </div>

          {/* Interests */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Interests * (Select all that apply)
            </label>
            <div className="grid grid-cols-2 gap-3">
              {INTERESTS_OPTIONS.map(interest => (
                <label key={interest} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.interests.includes(interest)}
                    onChange={() => handleCheckboxChange("interests", interest)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{interest}</span>
                </label>
              ))}
            </div>
            {errors.interests && <p className="text-red-500 text-sm mt-1">{errors.interests}</p>}
          </div>

          {/* Strengths */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Strengths * (Select all that apply)
            </label>
            <div className="grid grid-cols-2 gap-3">
              {STRENGTHS_OPTIONS.map(strength => (
                <label key={strength} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.strengths.includes(strength)}
                    onChange={() => handleCheckboxChange("strengths", strength)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{strength}</span>
                </label>
              ))}
            </div>
            {errors.strengths && <p className="text-red-500 text-sm mt-1">{errors.strengths}</p>}
          </div>

          {/* Preferred Domain */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Preferred Career Domain (Optional)
            </label>
            <input
              type="text"
              value={formData.preferredDomain}
              onChange={(e) => handleInputChange("preferredDomain", e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Technology, Marketing, Design"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isFormValid}
            className={`w-full py-4 rounded-lg font-bold text-lg transition-all ${
              isFormValid
                ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
                : "bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
            }`}
          >
            {isFormValid ? "Get My Career Plan →" : "Complete All Required Fields"}
          </button>
        </form>
      </div>
    </div>
  );
}
