# Requirements Document

## AI Career & Skill Path Planner

### 1. Problem Statement

Students often struggle to identify suitable career paths that align with their interests, strengths, and academic background. The lack of personalized guidance leads to:
- Poor career choices
- Wasted time and resources
- Lack of clarity on skill development
- Difficulty finding relevant learning resources

### 2. Objectives

- Provide personalized career recommendations based on student profiles
- Offer clear skill development roadmaps for each career path
- Recommend free learning resources and courses
- Suggest practical internship opportunities
- Create an intuitive, user-friendly interface accessible to all students

### 3. Scope

#### In Scope (Current Implementation)
- Frontend-only web application
- Student profile input form with validation
- Hardcoded career matching logic
- Career recommendations (top 3)
- Skill roadmaps with phased learning paths
- Free course recommendations
- Internship ideas
- Responsive UI with dark mode
- Progress tracking
- Error handling and edge cases

#### Out of Scope (Future Enhancements)
- Backend API integration
- Database storage
- User authentication
- Real-time AI/ML models
- Payment processing
- Course enrollment integration
- Internship application system

### 4. Functional Requirements

#### 4.1 Landing Page
- Display project title and description
- Show "Get Started" call-to-action button
- Explain how the system works (4-step process)
- Display key features (3 feature cards)
- Responsive design for all screen sizes
- Dark mode toggle

#### 4.2 Student Input Form
**Required Fields:**
- Name (text input)
- Education Level (dropdown: School, Undergraduate, Postgraduate)
- Stream (dropdown: Science, Commerce, Arts, Engineering, Other)
- Interests (multi-select checkboxes - 10 options)
- Strengths (multi-select checkboxes - 10 options)

**Optional Fields:**
- Preferred Career Domain (text input)

**Validation Rules:**
- All required fields must be filled
- At least one interest must be selected
- At least one strength must be selected
- Show inline error messages
- Disable submit button until form is valid
- Display progress indicator (0-100%)

#### 4.3 Career Matching Logic
**Algorithm:**
- Stream matching: 30% weight
- Interest matching: 40% weight
- Strength matching: 30% weight
- Preferred domain bonus: 10% additional

**Careers Supported:**
1. Software Developer
2. Data Analyst
3. UI/UX Designer
4. Digital Marketer
5. Business Analyst
6. Cybersecurity Analyst

**Matching Process:**
- Calculate match score for each career (0-100%)
- Sort careers by match score
- Return top 3 recommendations
- Provide detailed information for #1 recommendation

#### 4.4 Results Dashboard
**Display Components:**
- Welcome message with student name
- Top 3 career suggestions with match scores
- Crown icon for #1 recommendation
- Skill roadmap (3 phases: Foundation, Intermediate, Advanced)
- Recommended free courses (4 per career)
- Internship ideas (3 per career)
- "Start Over" button
- "Save as PDF" button

#### 4.5 Edge Case Handling
- No interests selected → Show default recommendations
- Conflicting interests → Use weighted scoring
- Unknown stream → Match with "Other" category
- Partial form submission → Show validation errors
- Page reload → Reset form (no data persistence)
- Empty results → Show fallback careers

### 5. Non-Functional Requirements

#### 5.1 Performance
- Page load time < 2 seconds
- Form submission instant (no API calls)
- Smooth animations and transitions

#### 5.2 Usability
- Intuitive navigation
- Clear error messages
- Accessible color contrast
- Mobile-responsive design
- Touch-friendly controls

#### 5.3 Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Desktop and mobile devices
- Screen sizes from 320px to 4K

#### 5.4 Maintainability
- Clean, modular code structure
- TypeScript for type safety
- Reusable components
- Well-commented code
- Consistent naming conventions

### 6. Limitations

- No real AI/ML - uses deterministic logic
- No data persistence - all data lost on refresh
- No user accounts or authentication
- No backend integration
- Limited to 6 predefined careers
- Course links are generic (no real API integration)
- No email or notification system

### 7. Future Enhancements

#### Phase 2 (Backend Integration)
- MongoDB for user profiles and career data
- PostgreSQL for analytics and reporting
- User authentication system
- Save and retrieve career plans
- Track user progress

#### Phase 3 (AI/ML Integration)
- Real machine learning models
- Natural language processing for interests
- Collaborative filtering for recommendations
- Sentiment analysis on user feedback

#### Phase 4 (Advanced Features)
- Course enrollment integration
- Internship application system
- Mentor matching
- Community forums
- Career counselor chat
- Video tutorials
- Certification tracking

### 8. Technology Stack

#### Frontend
- **Framework**: Next.js 14 (App Router)
  - Server-side rendering
  - File-based routing
  - Optimized performance
  
- **Styling**: Tailwind CSS
  - Utility-first CSS
  - Responsive design
  - Dark mode support
  
- **Language**: TypeScript
  - Type safety
  - Better IDE support
  - Reduced runtime errors

#### Future Backend (Not Implemented)
- **Databases**: 
  - MongoDB (NoSQL) - User profiles, career data
  - PostgreSQL (SQL) - Analytics, reporting
  
- **API**: Node.js with Express or Next.js API routes
- **Authentication**: NextAuth.js or Auth0
- **Hosting**: Vercel (frontend), AWS/GCP (backend)

### 9. Success Metrics

- User completes form successfully
- Receives relevant career recommendations
- Clear skill roadmap displayed
- All courses and internships visible
- No crashes or errors
- Responsive on all devices
- Positive user feedback

### 10. Assumptions

- Users have basic internet access
- Users can read and understand English
- Users have modern web browsers
- Users are students or career seekers
- Users understand their own interests and strengths
