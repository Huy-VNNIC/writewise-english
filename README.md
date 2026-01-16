# WriteWise English 🚀

**AI-powered English writing practice platform** with sentence-by-sentence translation, instant grammar feedback, vocabulary building, and gamification.

![Next.js](https://img.shields.io/badge/Next.js-14+-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)

## 🎯 Features

### ✍️ Writing Practice
- **IELTS Writing**: Task 1 (charts/graphs) & Task 2 (essays)
- **Paragraph Writing**: Emails, Diaries, Essays, Articles, Stories, Reports
- **Three Levels**: Beginner, Intermediate, Advanced

### 🤖 AI-Powered Feedback
- Real-time spelling and grammar checks
- Vocabulary and word choice analysis
- Meaning accuracy evaluation
- Detailed explanations in Vietnamese

### 📚 Smart Dictionary
- Contextual vocabulary for each exercise
- Add words to personal vocabulary list
- Example sentences and meanings

### 🎮 Gamification
- Points system and leaderboard
- Daily streak tracking
- Achievements and badges
- Progress tracking

## 🏗️ Tech Stack

- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js Route Handlers (Node.js runtime)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js v5
- **AI**: OpenAI API / Anthropic API
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL database (or use Neon via Vercel Marketplace)

## 🚀 Getting Started

### 1. Clone the repository

\`\`\`bash
git clone https://github.com/Huy-VNNIC/writewise-english.git
cd writewise-english
\`\`\`

### 2. Install dependencies

\`\`\`bash
npm install
\`\`\`

### 3. Setup environment variables

Create a \`.env\` file based on \`.env.example\`:

\`\`\`bash
cp .env.example .env
\`\`\`

Then edit \`.env\` with your credentials:

\`\`\`env
DATABASE_URL="postgresql://user:password@localhost:5432/writewise?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key"
OPENAI_API_KEY="your-openai-api-key"
\`\`\`

### 4. Setup database

\`\`\`bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# (Optional) Seed sample data
npx prisma db seed
\`\`\`

### 5. Run development server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

\`\`\`
writewise-english/
├── app/                    # Next.js App Router pages
│   ├── writing/           # Writing practice pages
│   │   ├── ielts/        # IELTS writing mode
│   │   ├── paragraph/    # Paragraph writing mode
│   │   └── exercises/    # Exercise list & detail
│   ├── vocabulary/       # Vocabulary management
│   ├── rank/             # Leaderboard
│   ├── profile/          # User profile
│   └── api/              # API routes
├── lib/                   # Utilities and helpers
│   ├── prisma.ts         # Prisma client
│   ├── types.ts          # TypeScript types
│   └── ai/               # AI feedback logic
├── prisma/               # Database schema and migrations
│   └── schema.prisma     # Prisma schema
├── components/           # React components (to be added)
└── public/               # Static assets
\`\`\`

## 🗄️ Database Schema

Key models:
- **User**: User authentication and profile
- **Exercise**: Writing exercises with sentences
- **Attempt**: User attempts and feedback
- **DictionaryEntry**: Vocabulary with meanings
- **Streak**: Daily streak tracking
- **Achievement**: Gamification achievements

See [PROJECT_SPEC.md](./PROJECT_SPEC.md) for detailed schema.

## 🎨 Design System

**Color Palette**:
- Primary: `#4F46E5` (Indigo)
- Success: `#22C55E` (Emerald)
- Warning: `#F59E0B` (Amber)
- Error: `#EF4444` (Red)

**Typography**: System fonts (Arial, Helvetica, sans-serif)

## 🚢 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Setup PostgreSQL via Vercel Marketplace (Neon recommended)
5. Deploy!

\`\`\`bash
# Or use Vercel CLI
npx vercel
\`\`\`

## 📚 Documentation

- [Complete Project Specification](./PROJECT_SPEC.md)
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## 🛣️ Roadmap

### Phase 1: MVP ✅ (In Progress)
- [x] Project setup
- [x] Database schema
- [x] Landing page
- [x] Writing mode selection
- [ ] Exercise list with filters
- [ ] Exercise detail (sentence-by-sentence)
- [ ] AI feedback integration
- [ ] Dictionary drawer

### Phase 2: Gamification
- [ ] Points and streak system
- [ ] Leaderboard
- [ ] Achievements
- [ ] User profile

### Phase 3: Enhancement
- [ ] Speaking practice
- [ ] Vocabulary review (SRS)
- [ ] Social features
- [ ] Mobile app

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 📞 Contact

- **GitHub**: [@Huy-VNNIC](https://github.com/Huy-VNNIC)
- **Project Link**: [https://github.com/Huy-VNNIC/writewise-english](https://github.com/Huy-VNNIC/writewise-english)

---

**Built with ❤️ using Next.js, TypeScript, and AI**
