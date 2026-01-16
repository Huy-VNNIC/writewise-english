# WriteWise English - Complete Project Specification

## 📋 Project Overview

**WriteWise English** is an AI-powered English learning platform focused on improving writing skills through sentence-by-sentence translation, instant grammar feedback, vocabulary building, and gamification.

### Core Features
- ✍️ **Writing Practice**: IELTS Writing (Task 1/2) & Paragraph Writing (Emails, Diaries, Essays, Articles, Stories, Reports)
- 🎯 **Levels**: Beginner, Intermediate, Advanced
- 🤖 **AI Feedback**: Real-time spelling, grammar, vocabulary, and meaning analysis
- 📚 **Dictionary**: Contextual vocabulary with add-to-list functionality
- 🎮 **Gamification**: Points, streaks, achievements, leaderboard
- 📊 **Progress Tracking**: Exercise history, accuracy metrics

---

## 🏗️ Technology Stack

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: React Context / Zustand
- **Form Handling**: React Hook Form + Zod validation
- **HTTP Client**: fetch API / axios

### Backend
- **Runtime**: Node.js (via Next.js Route Handlers)
- **API**: RESTful API using Next.js Route Handlers (`app/api/**/route.ts`)
- **Authentication**: NextAuth.js v5 (Auth.js)
- **AI Integration**: OpenAI API / Anthropic API for feedback generation

### Database
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Hosting**: Neon (Postgres hosting via Vercel Marketplace)

### Deployment
- **Platform**: Vercel
- **Functions**: Vercel Serverless Functions (Node.js runtime)
- **Cron Jobs**: Vercel Cron (for daily streak checks, leaderboard snapshots)

---

## 📊 Database Schema (Prisma)

### Core Tables

#### 1. User & Authentication
```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  avatar        String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  profile       Profile?
  streak        Streak?
  attempts      Attempt[]
  vocabulary    UserVocab[]
  points        PointsLedger[]
  achievements  UserAchievement[]
}

model Profile {
  id            String   @id @default(cuid())
  userId        String   @unique
  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  totalPoints   Int      @default(0)
  levelStats    Json     // { beginner: 10, intermediate: 5, advanced: 0 }
  bio           String?
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model Streak {
  id              String   @id @default(cuid())
  userId          String   @unique
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  currentStreak   Int      @default(0)
  longestStreak   Int      @default(0)
  lastActiveDate  DateTime?
  
  updatedAt       DateTime @updatedAt
}
```

#### 2. Exercise Content
```prisma
model Exercise {
  id              String   @id @default(cuid())
  title           String
  skill           String   // "IELTS" | "Paragraph"
  level           String   // "Beginner" | "Intermediate" | "Advanced"
  taskType        String   // "Task1" | "Task2" | "Email" | "Diary" etc.
  
  questionEn      String?  @db.Text // IELTS prompt in English
  creditsCost     Int      @default(10)
  pointsReward    Int      @default(0)
  status          String   @default("active") // "active" | "draft"
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  sentences       ExerciseSentence[]
  dictionaryEntries DictionaryEntry[]
  attempts        Attempt[]
}

model ExerciseSentence {
  id              String   @id @default(cuid())
  exerciseId      String
  exercise        Exercise @relation(fields: [exerciseId], references: [id], onDelete: Cascade)
  
  order           Int      // 1, 2, 3...
  viText          String   @db.Text
  referenceEn     String?  @db.Text // Optional reference translation
  
  createdAt       DateTime @default(now())
  
  attemptSentences AttemptSentence[]
  
  @@unique([exerciseId, order])
}
```

#### 3. Attempts & Feedback
```prisma
model Attempt {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  exerciseId      String
  exercise        Exercise @relation(fields: [exerciseId], references: [id], onDelete: Cascade)
  
  startedAt       DateTime @default(now())
  completedAt     DateTime?
  totalScore      Float?
  pointsEarned    Int      @default(0)
  
  sentences       AttemptSentence[]
}

model AttemptSentence {
  id              String   @id @default(cuid())
  attemptId       String
  attempt         Attempt  @relation(fields: [attemptId], references: [id], onDelete: Cascade)
  sentenceId      String
  sentence        ExerciseSentence @relation(fields: [sentenceId], references: [id])
  
  sentenceOrder   Int
  userAnswerEn    String   @db.Text
  score           Float?
  feedbackJson    Json?    // { overallScore, errors, suggestedCorrection, explanationsVi, tips }
  
  submittedAt     DateTime @default(now())
  
  @@unique([attemptId, sentenceOrder])
}
```

#### 4. Dictionary & Vocabulary
```prisma
model DictionaryEntry {
  id              String   @id @default(cuid())
  term            String
  pos             String   // "Word" | "Noun phrase" | "Verb phrase" etc.
  meaningVi       String   @db.Text
  exampleEn       String   @db.Text
  
  exerciseId      String?
  exercise        Exercise? @relation(fields: [exerciseId], references: [id], onDelete: Cascade)
  
  createdAt       DateTime @default(now())
  
  userVocabs      UserVocab[]
}

model UserVocab {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  entryId         String
  entry           DictionaryEntry @relation(fields: [entryId], references: [id], onDelete: Cascade)
  
  status          String   @default("learning") // "learning" | "mastered"
  nextReviewAt    DateTime?
  
  addedAt         DateTime @default(now())
  
  @@unique([userId, entryId])
}
```

#### 5. Gamification
```prisma
model PointsLedger {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  points          Int
  reason          String   // "exercise_completed" | "daily_login" | "achievement"
  attemptId       String?
  
  createdAt       DateTime @default(now())
}

model Achievement {
  id              String   @id @default(cuid())
  code            String   @unique // "first_exercise" | "10_day_streak"
  title           String
  descriptionEn   String
  descriptionVi   String
  iconUrl         String?
  
  createdAt       DateTime @default(now())
  
  userAchievements UserAchievement[]
}

model UserAchievement {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  achievementId   String
  achievement     Achievement @relation(fields: [achievementId], references: [id])
  
  unlockedAt      DateTime @default(now())
  
  @@unique([userId, achievementId])
}
```

---

## 🔌 API Design (Next.js Route Handlers)

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/signin` - Login
- `POST /api/auth/signout` - Logout
- `GET /api/auth/me` - Get current user

### Exercises
- `GET /api/exercises` - List exercises (with filters: skill, level, taskType, status, page)
- `GET /api/exercises/[id]` - Get exercise details with sentences
- `POST /api/exercises` - Create exercise (admin)

### Attempts
- `POST /api/attempts` - Create new attempt when user starts exercise
- `GET /api/attempts/[id]` - Get attempt details
- `POST /api/attempts/[id]/sentences/[order]/submit` - Submit sentence translation
  - **Input**: `{ userAnswerEn: string }`
  - **Output**: `{ score, feedback, progress }`

### Dictionary & Vocabulary
- `GET /api/exercises/[id]/dictionary` - Get vocabulary for exercise
- `GET /api/vocabulary` - Get user's saved vocabulary list
- `POST /api/vocabulary` - Add word to vocabulary
- `DELETE /api/vocabulary/[id]` - Remove from vocabulary

### Leaderboard & Profile
- `GET /api/leaderboard` - Get top users (with filters: skill, period)
- `GET /api/profile` - Get user profile
- `PATCH /api/profile` - Update profile

---

## 🎨 UI Design & Pages

### Pages Structure

```
/                           # Landing page
/writing                    # Writing mode selector (IELTS/Paragraph)
/writing/ielts              # IELTS level & task selector
/writing/paragraph          # Paragraph level & content type selector
/writing/exercises          # Exercise list (with filters)
/writing/exercises/[id]     # Exercise detail (sentence-by-sentence)
/vocabulary                 # User's vocabulary list
/rank                       # Leaderboard
/profile                    # User profile
```

### Key Components

1. **Layout Components**
   - `Navbar` - Navigation with Writing/Vocabulary/Rank/Profile
   - `Footer` - Social links, copyright
   - `Sidebar` - (optional for mobile)

2. **Writing Components**
   - `LevelSelector` - 3 cards: Beginner/Intermediate/Advanced
   - `TaskSelector` - IELTS: Task1/Task2; Paragraph: 6 content types
   - `ExerciseCard` - Shows title, attempts, status
   - `FilterBar` - Filter by type, status
   - `Pagination` - Page navigation

3. **Exercise Detail Components**
   - `QuestionDisplay` - Show IELTS question (if applicable)
   - `SentenceHighlighter` - Vietnamese text with current sentence highlighted
   - `ProgressBar` - "0/11 sentences"
   - `AnswerInput` - Textarea for English translation
   - `SubmitButton` - Shows credit cost, submit action
   - `FeedbackPanel` - Accuracy circle, suggestions, detailed feedback
   - `DictionaryDrawer` - Side panel with vocabulary list

4. **Gamification Components**
   - `StreakBadge` - Show current streak
   - `AchievementToast` - Popup when unlocking achievement
   - `PointsDisplay` - Show total points
   - `LeaderboardTable` - Top users with avatar, name, points, level

---

## 🤖 AI Feedback System

### Feedback Generation Flow

1. **User submits sentence** → API receives `userAnswerEn` + `viText` + (optional) `referenceEn`
2. **Rule-based checks** (fast):
   - Spelling errors (using library like `nspell`)
   - Capitalization
   - Punctuation
3. **AI-powered analysis** (OpenAI/Anthropic):
   - Grammar correctness
   - Vocabulary appropriateness
   - Meaning accuracy compared to Vietnamese source
   - Natural expression
4. **Generate structured feedback** (JSON):
```json
{
  "overallScore": 86.54,
  "errors": [
    { "type": "spelling", "word": "specail", "suggestion": "special" },
    { "type": "capitalization", "word": "year", "suggestion": "Year" }
  ],
  "suggestedCorrection": "New Year's Eve is a special holiday for many people.",
  "explanationsVi": [
    "Bạn cần sửa lỗi chính tả từ 'specail' thành 'special'.",
    "Bạn cần viết hoa chữ cái đầu của các từ chính trong cụm từ 'New Year's Eve'."
  ],
  "tips": [
    "Chú ý đến việc viết hoa các ngày lễ và sự kiện đặc biệt.",
    "Sử dụng dấu nháy đơn (') trong các từ sở hữu như 'Year's'."
  ]
}
```

### AI Prompt Template Example

```
You are an English writing tutor. A student translated a Vietnamese sentence to English.

Vietnamese: {viText}
Student's English: {userAnswerEn}
Reference English (optional): {referenceEn}

Evaluate the translation and provide:
1. Overall accuracy score (0-100)
2. Specific errors (spelling, grammar, vocabulary, meaning)
3. A corrected version
4. Explanations in Vietnamese
5. Tips for improvement

Return JSON format: { overallScore, errors[], suggestedCorrection, explanationsVi[], tips[] }
```

---

## 🎮 Gamification System

### Points System
- **Exercise completion**: +50-200 points (based on level)
- **Perfect sentence** (95%+ accuracy): +10 bonus
- **Daily login**: +20 points
- **Streak milestone**: +100 points

### Streak Logic
- Track `lastActiveDate` in Streak table
- Compare with current date:
  - Same day: no change
  - Next day: increment `currentStreak`
  - Gap: reset to 1
- Update `longestStreak` if current > longest

### Achievements
- **First Exercise** - Complete your first exercise
- **Perfect Score** - Get 100% accuracy on a sentence
- **10 Day Streak** - Maintain streak for 10 days
- **Vocab Master** - Add 100 words to vocabulary
- **IELTS Champion** - Complete 50 IELTS exercises

### Leaderboard
- **Overall**: Total points (all time)
- **Weekly**: Points earned this week
- **IELTS**: Points from IELTS exercises only
- **Paragraph**: Points from Paragraph exercises only

---

## 🚀 Development Roadmap

### Phase 1: MVP (2-3 weeks)
1. ✅ Project setup (Next.js, Prisma, Tailwind)
2. ✅ Database schema & seed data
3. ✅ Authentication (NextAuth.js)
4. ✅ Exercise catalog pages
5. ✅ Exercise detail with sentence-by-sentence input
6. ✅ AI feedback integration
7. ✅ Dictionary drawer
8. ✅ Basic points & streak

### Phase 2: Gamification (1-2 weeks)
1. Achievements system
2. Leaderboard with filters
3. User profile with stats
4. Progress tracking & history

### Phase 3: Polish & Deploy (1 week)
1. UI/UX improvements
2. Performance optimization
3. Error handling & loading states
4. Deploy to Vercel
5. Connect Neon Postgres

### Phase 4: Future Features
- Speaking practice mode
- Vocabulary review with spaced repetition
- Social features (friends, challenges)
- Mobile app (React Native)

---

## 📦 Folder Structure

```
writewise-english/
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── signin/
│   │   │   └── signup/
│   │   ├── (main)/
│   │   │   ├── writing/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── ielts/
│   │   │   │   ├── paragraph/
│   │   │   │   └── exercises/
│   │   │   │       ├── page.tsx
│   │   │   │       └── [id]/page.tsx
│   │   │   ├── vocabulary/
│   │   │   ├── rank/
│   │   │   └── profile/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── exercises/
│   │   │   ├── attempts/
│   │   │   ├── vocabulary/
│   │   │   ├── leaderboard/
│   │   │   └── profile/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── writing/
│   │   │   ├── LevelSelector.tsx
│   │   │   ├── ExerciseCard.tsx
│   │   │   ├── SentenceHighlighter.tsx
│   │   │   ├── AnswerInput.tsx
│   │   │   ├── FeedbackPanel.tsx
│   │   │   └── DictionaryDrawer.tsx
│   │   └── gamification/
│   │       ├── StreakBadge.tsx
│   │       └── AchievementToast.tsx
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── auth.ts
│   │   └── ai/
│   │       └── feedback.ts
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       └── helpers.ts
├── public/
│   └── images/
├── .env
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 🎨 Color Scheme

### Light Theme
- Background: `#F8FAFC`
- Surface/Card: `#FFFFFF`
- Text primary: `#0F172A`
- Text muted: `#64748B`
- Border: `#E2E8F0`
- Primary: `#4F46E5` (indigo)
- Success: `#22C55E` (emerald)
- Warning: `#F59E0B` (amber)
- Error: `#EF4444` (red)

### Dark Theme
- Background: `#0B1220`
- Surface: `#111827`
- Text primary: `#E5E7EB`
- Text muted: `#94A3B8`
- Primary: `#6366F1`
- Success: `#22C55E`
- Warning: `#FBBF24`
- Error: `#F87171`

---

## 🔒 Security & Best Practices

1. **Authentication**
   - Use NextAuth.js with secure session handling
   - Implement CSRF protection
   - Rate limiting on API routes

2. **Data Validation**
   - Validate all user inputs with Zod
   - Sanitize user-generated content
   - Prevent SQL injection (Prisma handles this)

3. **API Security**
   - Authenticate all protected routes
   - Implement rate limiting (especially for AI endpoints)
   - Cache AI responses to reduce costs

4. **Environment Variables**
   - Store sensitive keys in `.env.local`
   - Never commit secrets to git
   - Use Vercel environment variables for production

---

## 📚 Resources & References

### Images (unDraw)
- Landing: https://undraw.co/illustration/studying_n5uj
- Writing: https://undraw.co/illustration/writing-online_x665
- Vocabulary: https://undraw.co/illustration/books_wxzz
- Feedback: https://undraw.co/illustration/feedback_ebmx
- Progress: https://undraw.co/illustration/progress-tracking_9m3o
- Achievements: https://undraw.co/illustration/awards_faq6
- Profile: https://undraw.co/illustration/profile_d7qw

### Documentation
- Next.js: https://nextjs.org/docs
- Prisma: https://www.prisma.io/docs
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com
- NextAuth.js: https://next-auth.js.org
- Vercel: https://vercel.com/docs

---

## 🎯 Success Metrics

- **User Engagement**: Daily active users, exercises completed per user
- **Learning Outcomes**: Average accuracy improvement over time
- **Retention**: 7-day and 30-day user retention
- **Gamification**: Streak retention, achievement unlock rate
- **Technical**: API response time, AI feedback quality, uptime

---

**Ready to build!** 🚀

This specification provides a complete blueprint for your English learning platform. The next steps are to initialize the Next.js project, set up Prisma, and start building the core features.
