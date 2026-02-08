// AI simulation logic - deterministic career matching engine

import { CAREERS_DATABASE } from "./careerData";
import type { StudentProfile, CareerResult, Career } from "@/types";

export function generateCareerRecommendations(profile: StudentProfile): CareerResult {
  // Handle edge cases
  if (!profile.interests || profile.interests.length === 0) {
    return generateFallbackRecommendations(profile);
  }

  // Calculate match scores for each career
  const careerScores = Object.entries(CAREERS_DATABASE).map(([careerName, careerData]) => {
    let score = 0;

    // Stream matching (30 points)
    if (careerData.streams.includes(profile.stream)) {
      score += 30;
    }

    // Interest matching (40 points)
    const interestMatches = profile.interests.filter(interest => {
      const normalizedInterest = interest.toLowerCase().replace(/[^a-z]/g, "");
      return careerData.keywords.some(keyword => 
        normalizedInterest.includes(keyword.replace(/[^a-z]/g, ""))
      );
    });
    score += (interestMatches.length / profile.interests.length) * 40;

    // Strength matching (30 points)
    const strengthMatches = profile.strengths.filter(strength => {
      const normalizedStrength = strength.toLowerCase().replace(/[^a-z]/g, "");
      return careerData.keywords.some(keyword => 
        normalizedStrength.includes(keyword.replace(/[^a-z]/g, ""))
      );
    });
    score += (strengthMatches.length / profile.strengths.length) * 30;

    // Preferred domain bonus (10 points)
    if (profile.preferredDomain && careerName.toLowerCase().includes(profile.preferredDomain.toLowerCase())) {
      score += 10;
    }

    return {
      title: careerData.title,
      description: careerData.description,
      matchScore: Math.round(score),
      icon: careerData.icon
    };
  });

  // Sort by score and get top 3
  const topCareers = careerScores
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);

  // Get detailed information for top career
  const topCareerData = CAREERS_DATABASE[topCareers[0].title as keyof typeof CAREERS_DATABASE];

  return {
    studentName: profile.name,
    topCareers,
    skillRoadmap: topCareerData.skillRoadmap,
    recommendedCourses: topCareerData.courses,
    internshipIdeas: topCareerData.internships
  };
}

function generateFallbackRecommendations(profile: StudentProfile): CareerResult {
  // Default recommendations when no interests selected
  const defaultCareers: Career[] = [
    {
      title: "Software Developer",
      description: "Design, develop, and maintain software applications",
      matchScore: 70,
      icon: "💻"
    },
    {
      title: "Business Analyst",
      description: "Bridge the gap between business needs and technical solutions",
      matchScore: 65,
      icon: "💼"
    },
    {
      title: "Data Analyst",
      description: "Analyze data to extract insights and support decision-making",
      matchScore: 60,
      icon: "📊"
    }
  ];

  const defaultCareerData = CAREERS_DATABASE["Software Developer"];

  return {
    studentName: profile.name,
    topCareers: defaultCareers,
    skillRoadmap: defaultCareerData.skillRoadmap,
    recommendedCourses: defaultCareerData.courses,
    internshipIdeas: defaultCareerData.internships
  };
}
