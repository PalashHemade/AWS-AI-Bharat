# Design Document

## AI Career & Skill Path Planner

### 1. System Architecture

#### 1.1 Architecture Overview
```
┌─────────────────────────────────────────────────────────────┐
│                        User Browser                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │   Landing    │───▶│   Planner    │───▶│   Results    │  │
│  │     Page     │    │     Page     │    │  Dashboard   │  │
│  └──────────────┘    └──────────────┘    └──────────────┘  │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Next.js App Router                       │   │
│  │  - Client-side routing                                │   │
│  │  - Component rendering                                │   │
│  │  - State management                                   │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Business Logic Layer                        │   │
│  │  - Career matching engine (careerEngine.ts)           │   │
│  │  - Form validation                                    │   │
│  │  - Data processing                                    │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Data Layer                               │   │
│  │  - Hardcoded career database (careerData.ts)          │   │
│  │  - Type definitions (types/index.ts)                  │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

#### 1.2 Frontend-Only Architecture
- **No Backend**: All logic runs in the browser
- **No API Calls**: Data is hardcoded in TypeScript files
- **No Database**: No data persistence
- **Client-Side Rendering**: React components with Next.js
- **State Management**: React useState hooks

### 2. Component Breakdown

#### 2.1 Page Components

**Landing Page (`app/page.tsx`)**
- Purpose: Welcome users and explain the system
- Features:
  - Hero section with title and description
  - 3 feature cards
  - How it works (4 steps)
  - Get Started CTA button
  - Dark mode toggle
- State: Dark mode boolean
- Navigation: Links to `/planner`

**Planner Page (`app/planner/page.tsx`)**
- Purpose: Main application logic
- Features:
  - Conditional rendering (form vs results)
  - Dark mode toggle
  - State management for results
- State:
  - `results`: CareerResult | null
  - `darkMode`: boolean
- Child Components:
  - StudentForm
  - ResultsDashboard

#### 2.2 Feature Components

**StudentForm (`components/StudentForm.tsx`)**
- Purpose: Collect user input
- Features:
  - Text inputs (name, preferred domain)
  - Dropdowns (education level, stream)
  - Multi-select checkboxes (interests, strengths)
  - Real-time validation
  - Progress indicator
  - Submit button with disabled state
- State:
  - `formData`: StudentProfile
  - `errors`: Record<string, string>
  - `progress`: number (0-100)
- Validation:
  - Required field checks
  - Minimum selection checks
  - Inline error messages
- Props:
  - `onSubmit`: (profile: StudentProfile) => void

**ResultsDashboard (`components/ResultsDashboard.tsx`)**
- Purpose: Display career recommendations
- Features:
  - Top 3 career cards with match scores
  - Skill roadmap (3 phases)
  - Course recommendations (4 courses)
  - Internship ideas (3 internships)
  - Reset button
  - Print/PDF button
- Props:
  - `results`: CareerResult
  - `onReset`: () => void
- Layout: Grid-based responsive design

#### 2.3 Layout Components

**Root Layout (`app/layout.tsx`)**
- Purpose: Global layout wrapper
- Features:
  - HTML structure
  - Metadata
  - Global CSS imports
  - Font configuration

### 3. Data Flow

#### 3.1 User Journey Flow
```
1. User lands on homepage
   ↓
2. Clicks "Get Started"
   ↓
3. Fills out student form
   ↓
4. Form validates input
   ↓
5. Submits form
   ↓
6. Career engine processes data
   ↓
7. Results dashboard displays recommendations
   ↓
8. User can reset and start over
```

#### 3.2 Data Processing Flow
```
StudentProfile (Input)
   ↓
generateCareerRecommendations()
   ↓
Calculate match scores for each career
   │
   ├─ Stream matching (30%)
   ├─ Interest matching (40%)
   ├─ Strength matching (30%)
   └─ Preferred domain bonus (10%)
   ↓
Sort careers by score
   ↓
Select top 3 careers
   ↓
Fetch detailed data for #1 career
   ↓
CareerResult (Output)
```

#### 3.3 State Management
- **Local Component State**: React useState
- **No Global State**: No Redux/Context needed
- **Props Drilling**: Parent-to-child communication
- **Callback Props**: Child-to-parent communication

### 4. UI/UX Design Decisions

#### 4.1 Design Principles
- **Simplicity**: Clean, uncluttered interface
- **Clarity**: Clear labels and instructions
- **Feedback**: Immediate validation and progress indicators
- **Accessibility**: High contrast, readable fonts
- **Responsiveness**: Mobile-first design

#### 4.2 Color Scheme
- **Primary**: Blue (#3b82f6) - Trust, professionalism
- **Secondary**: Purple (#8b5cf6) - Creativity, innovation
- **Success**: Green - Positive feedback
- **Error**: Red - Validation errors
- **Neutral**: Gray - Text and backgrounds

#### 4.3 Typography
- **Headings**: Bold, large sizes (2xl-5xl)
- **Body**: Regular weight, readable size (sm-base)
- **Labels**: Semibold, small size
- **System Font**: Default sans-serif for performance

#### 4.4 Layout Patterns
- **Grid System**: Tailwind's responsive grid
- **Card Design**: Elevated cards with shadows
- **Spacing**: Consistent padding and margins
- **Breakpoints**: Mobile (320px), Tablet (768px), Desktop (1024px+)

#### 4.5 Interactive Elements
- **Buttons**: 
  - Primary: Blue with hover effects
  - Secondary: Gray with hover effects
  - Disabled: Grayed out with cursor-not-allowed
- **Forms**:
  - Focus states with ring
  - Error states with red border
  - Success states with green checkmarks
- **Progress Bar**: Animated width transition

### 5. Scalability Plan (Future Backend)

#### 5.1 Database Design

**MongoDB Collections:**

```javascript
// users collection
{
  _id: ObjectId,
  name: String,
  email: String,
  passwordHash: String,
  createdAt: Date,
  profiles: [
    {
      educationLevel: String,
      stream: String,
      interests: [String],
      strengths: [String],
      preferredDomain: String,
      createdAt: Date
    }
  ]
}

// careers collection
{
  _id: ObjectId,
  title: String,
  description: String,
  icon: String,
  keywords: [String],
  streams: [String],
  skillRoadmap: [
    {
      phase: String,
      duration: String,
      skills: [String]
    }
  ],
  courses: [
    {
      title: String,
      platform: String,
      url: String,
      duration: String,
      level: String
    }
  ],
  internships: [
    {
      role: String,
      company: String,
      description: String,
      applyUrl: String
    }
  ]
}

// recommendations collection
{
  _id: ObjectId,
  userId: ObjectId,
  profileId: ObjectId,
  topCareers: [
    {
      careerId: ObjectId,
      matchScore: Number
    }
  ],
  createdAt: Date
}
```

**PostgreSQL Tables:**

```sql
-- analytics table
CREATE TABLE analytics (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255),
  event_type VARCHAR(50),
  event_data JSONB,
  timestamp TIMESTAMP DEFAULT NOW()
);

-- career_stats table
CREATE TABLE career_stats (
  id SERIAL PRIMARY KEY,
  career_id VARCHAR(255),
  total_recommendations INT DEFAULT 0,
  avg_match_score DECIMAL(5,2),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- user_progress table
CREATE TABLE user_progress (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255),
  career_id VARCHAR(255),
  completed_courses INT DEFAULT 0,
  completed_skills INT DEFAULT 0,
  last_updated TIMESTAMP DEFAULT NOW()
);
```

#### 5.2 API Design (Future)

**Endpoints:**

```
POST   /api/auth/register        - Create new user
POST   /api/auth/login           - User login
GET    /api/auth/me              - Get current user

POST   /api/profiles             - Create student profile
GET    /api/profiles/:id         - Get profile by ID
PUT    /api/profiles/:id         - Update profile
DELETE /api/profiles/:id         - Delete profile

POST   /api/recommendations      - Generate recommendations
GET    /api/recommendations/:id  - Get recommendation by ID

GET    /api/careers              - List all careers
GET    /api/careers/:id          - Get career details

GET    /api/courses              - List courses (with filters)
GET    /api/internships          - List internships (with filters)

POST   /api/analytics/track      - Track user events
GET    /api/analytics/stats      - Get analytics data
```

#### 5.3 Microservices Architecture (Future)

```
┌─────────────────────────────────────────────────────────┐
│                    API Gateway                           │
│                  (Load Balancer)                         │
└─────────────────────────────────────────────────────────┘
           │              │              │
           ▼              ▼              ▼
    ┌──────────┐   ┌──────────┐   ┌──────────┐
    │   Auth   │   │  Career  │   │Analytics │
    │ Service  │   │ Service  │   │ Service  │
    └──────────┘   └──────────┘   └──────────┘
           │              │              │
           ▼              ▼              ▼
    ┌──────────┐   ┌──────────┐   ┌──────────┐
    │PostgreSQL│   │ MongoDB  │   │PostgreSQL│
    └──────────┘   └──────────┘   └──────────┘
```

### 6. Database Usage Explanation

#### 6.1 Why MongoDB?
- **Flexible Schema**: Career data structure may evolve
- **Nested Documents**: Skill roadmaps, courses, internships
- **Fast Reads**: Optimized for recommendation queries
- **JSON-like**: Easy integration with JavaScript/TypeScript
- **Scalability**: Horizontal scaling for large user base

**Use Cases:**
- Store user profiles
- Store career information
- Store recommendation history
- Cache frequently accessed data

#### 6.2 Why PostgreSQL?
- **ACID Compliance**: Critical for analytics
- **Complex Queries**: Aggregations and joins
- **Data Integrity**: Referential integrity for relationships
- **Reporting**: Advanced analytics and reporting
- **Time-series Data**: Track user progress over time

**Use Cases:**
- Analytics and event tracking
- User progress tracking
- Career statistics
- A/B testing data
- Audit logs

#### 6.3 Hybrid Approach Benefits
- **Best of Both Worlds**: NoSQL flexibility + SQL reliability
- **Separation of Concerns**: Operational data vs analytical data
- **Performance**: Optimized for different query patterns
- **Scalability**: Scale each database independently

### 7. Security Considerations (Future)

- **Authentication**: JWT tokens with refresh mechanism
- **Authorization**: Role-based access control (RBAC)
- **Data Encryption**: HTTPS, encrypted passwords (bcrypt)
- **Input Validation**: Server-side validation
- **Rate Limiting**: Prevent abuse
- **CORS**: Restrict API access
- **SQL Injection**: Parameterized queries
- **XSS Protection**: Sanitize user input

### 8. Performance Optimization

#### 8.1 Current (Frontend)
- Next.js automatic code splitting
- Lazy loading of components
- Optimized images (future)
- Minimal dependencies
- Tailwind CSS purging

#### 8.2 Future (Backend)
- Database indexing
- Query optimization
- Caching (Redis)
- CDN for static assets
- Server-side rendering
- API response compression

### 9. Testing Strategy (Future)

- **Unit Tests**: Jest for business logic
- **Component Tests**: React Testing Library
- **Integration Tests**: API endpoint testing
- **E2E Tests**: Playwright or Cypress
- **Performance Tests**: Lighthouse CI
- **Accessibility Tests**: axe-core

### 10. Deployment Strategy

#### 10.1 Current
- **Platform**: Vercel (recommended)
- **Build**: `npm run build`
- **Deploy**: Automatic on git push
- **Domain**: Custom domain support

#### 10.2 Future
- **Frontend**: Vercel or Netlify
- **Backend**: AWS ECS, Google Cloud Run, or Railway
- **Databases**: MongoDB Atlas, AWS RDS
- **CI/CD**: GitHub Actions
- **Monitoring**: Sentry, LogRocket
- **Analytics**: Google Analytics, Mixpanel
