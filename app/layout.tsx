import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Career & Skill Path Planner",
  description: "Plan your career path based on your interests, strengths, and academic background",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
