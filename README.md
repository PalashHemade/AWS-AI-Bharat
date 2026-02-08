# AI Career & Skill Path Planner

A frontend-only web application that helps students plan their career paths based on their interests, strengths, and academic background.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
ai-career-skill-planner/
├── app/
│   ├── page.tsx              # Landing page
│   ├── planner/
│   │   └── page.tsx          # Career planner page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── StudentForm.tsx       # Input form component
│   └── ResultsDashboard.tsx  # Results display component
├── lib/
│   ├── careerData.ts         # Hardcoded career database
│   └── careerEngine.ts       # Career matching logic
├── types/
│   └── index.ts              # TypeScript type definitions
├── requirements.md           # Project requirements
├── design.md                 # System design documentation
└── PRESENTATION.md           # Presentation content
```

## 🎯 Features

- **Personalized Career Recommendations**: Get top 3 career suggestions based on your profile
- **Skill Roadmaps**: Step-by-step learning paths for each career
- **Free Course Recommendations**: Curated list of free online courses
- **Internship Ideas**: Practical opportunities to gain experience
- **Dark Mode**: Toggle between light and dark themes
- **Progress Tracking**: Visual progress indicator while filling the form
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Vercel (recommended)

## 📝 Documentation

- [Requirements Document](./requirements.md)
- [Design Document](./design.md)
- [Presentation Content](./PRESENTATION.md)

## 🔒 Data & Privacy

All data is hardcoded and processed entirely in the browser. No data is sent to any server or stored anywhere.

## 📄 License

This project is built for educational and hackathon purposes.
