# Copilot Instructions

## Project Overview

**Aurora CustDev** - AI-powered platform для проведения customer development интервью.

### Vision
Помочь предпринимателям и продакт-менеджерам профессионально проводить CustDev с помощью AI. Цель: Exit за $1M+ при достижении $200-500K MRR.

### Core Value Proposition
- 🤖 AI-driven adaptive questioning (10 вопросов → следующие 10 на основе ответов)
- 📊 Автоматическая валидация гипотез через AI анализ
- 🎯 Встроенная методология CustDev (Lean Startup, JTBD)
- 🎁 Incentive система для респондентов (QR-коды, бонусы)
- 📈 End-to-end: от гипотезы до решения

**Status**: 🚀 Pre-MVP Planning Phase

## Quick Start

### Tech Stack (LOCKED)
- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **AI**: OpenAI GPT-4o (primary), Claude 3.5 (fallback)
- **Hosting**: Vercel
- **Analytics**: PostHog
- **Payments**: Stripe

### Key Documents
- [ROADMAP.md](../ROADMAP.md) - Product roadmap и development phases
- [PROJECT_RULES.md](../PROJECT_RULES.md) - Code standards и best practices
- [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md) - Дизайн-система с палитрой северного сияния
- [BUSINESS_MODEL.md](../BUSINESS_MODEL.md) - Бизнес-модель и монетизация

## Architecture

### System Design Principles
1. **Monolith First** - До 10K users избегаем микросервисов
2. **AI First, Cost-Conscious** - Кешируем ответы, rate limiting, мониторим costs
3. **Ship Weekly** - Минимум 1 feature в production каждую неделю
4. **Data = Gold** - Логируем всё для metrics и exit preparation

### Core Features (MVP)
1. **Hypothesis Builder** - AI помогает сформулировать гипотезу
2. **Adaptive Questionnaire Engine** - Генерация вопросов с branching logic
3. **Survey Distribution** - Уникальные ссылки + incentive система
4. **AI Analysis** - Обработка ответов и вывод о валидации гипотезы
5. **Export** - CSV/Excel экспорт данных

### Database Schema Highlights
- **Row Level Security (RLS)** - Всегда включён
- **UUIDs** для primary keys
- **Soft deletes** - deleted_at вместо DELETE
- **Audit fields** на каждой таблице (created_at, updated_at, created_by)

## Development Workflow

### Project Setup
```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your keys

# Run development server
pnpm dev

# Open http://localhost:3000
```

### Building & Deployment
```bash
# Build for production
pnpm build

# Preview production build
pnpm start

# Deployment: Automatic via Vercel on push to main
```

### Testing Strategy
Смарт, не hard. Focus на critical paths:
- ✅ Authentication flows
- ✅ Payment processing
- ✅ AI integration (mock responses)
- ✅ Data export
- ⚠️ Complex business logic (if time)
- ❌ Skip: UI components, simple CRUD

```bash
# Run tests
pnpm test

# Run E2E tests
pnpm test:e2e
```

### Database Migrations
```bash
# Supabase migrations (never edit existing!)
# Create new migration
supabase migration new add_feature_name

# Apply migrations
supabase db push
```

## Code Conventions

### Project Structure
```
/src
  /app                 # Next.js App Router
    /(auth)           # Auth routes (login, signup)
    /(dashboard)      # Protected routes
    /api              # API routes
  /components
    /ui               # shadcn base components
    /features         # Feature-specific components
    /layouts          # Layout components
  /lib
    /ai               # AI integrations (OpenAI, Claude)
    /db               # Database helpers (Supabase)
    /utils            # Utilities
  /hooks              # Custom React hooks
  /types              # TypeScript types
  /config             # Configuration
```

### Naming Conventions
**Files:**
- Components: `HypothesisBuilder.tsx` (PascalCase)
- Utilities: `formatDate.ts` (camelCase)
- Hooks: `useAuth.ts` (camelCase with 'use' prefix)
- Types: `Survey.types.ts` (PascalCase + .types.ts)

**Code:**
- Interfaces: `Survey`, `IUserProfile` (PascalCase)
- Enums: `PlanTier` (PascalCase)
- Constants: `MAX_SURVEYS_FREE` (UPPER_SNAKE_CASE)
- Functions: `createSurvey()`, `validateHypothesis()` (camelCase, verb-first)

### TypeScript Rules
- ✅ Always strict mode: `"strict": true`
- ✅ Explicit return types for functions
- ✅ Use Zod for runtime validation
- ❌ AVOID 'any' - use 'unknown' if needed

### Common Patterns

**AI Integration:**
```typescript
// Cache AI responses
const cacheKey = `ai:hypothesis:${hash(input)}`;
const cached = await redis.get(cacheKey);
if (cached) return cached;

// Rate limiting
const { success } = await ratelimit.limit(userId);
if (!success) throw new Error('Rate limit exceeded');

// Cost monitoring
track('ai_request', { tokens: usage.total_tokens, cost: estimatedCost });
```

**Error Handling:**
```typescript
try {
  await riskyOperation();
} catch (error) {
  Sentry.captureException(error);
  toast.error('Something went wrong. Our team has been notified.');
}
```

**Database Queries:**
```typescript
// Always use RLS + specific columns
const surveys = await supabase
  .from('surveys')
  .select('id, title, status')
  .eq('user_id', userId)
  .range(0, 9); // Paginate
```

## Design System

### Color Palette - Aurora (Northern Lights)
```css
/* Primary - Aurora Green */
--aurora-green-400: #1FD186;  /* Primary buttons, links */
--aurora-green-500: #00C46E;  /* Main brand color */

/* Secondary - Aurora Blue */
--aurora-blue-500: #009EEB;   /* Secondary actions, info */

/* AI/Magic - Aurora Purple */
--aurora-purple-500: #9366FF; /* AI features, premium badges */

/* Accent - Aurora Pink */
--aurora-pink-500: #FF66B3;   /* Success, celebrations */

/* Neutrals */
--gray-50 to --gray-900       /* Professional base */
```

### Typography
- **Font**: System font stack (no custom fonts для performance)
- **Scale**: Tailwind default (text-xs to text-6xl)
- **Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Components
- **Library**: shadcn/ui (customized с aurora theme)
- **Buttons**: Aurora green primary, blue secondary, purple для AI features
- **Cards**: Clean white с subtle shadows, gradient accents для premium
- **Inputs**: Focus states с aurora-blue-500 ring

Детали: [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md)

## Business Model

### Revenue Streams
- **Free**: 1 survey/month, no AI analysis ($0)
- **Starter**: 5 surveys/month, basic AI ($29/mo)
- **Pro**: 20 surveys/month, advanced AI ($99/mo) ⭐ Most Popular
- **Business**: Unlimited, white-label ($299/mo)

### Target Metrics (Month 12)
- 2000 users (800 paid)
- $60K MRR
- <5% churn
- LTV/CAC > 3x

### Go-to-Market
- **Phase 1**: Twitter building in public (organic growth)
- **Phase 2**: ProductHunt launch + SEO
- **Phase 3**: Paid acquisition (Twitter/LinkedIn ads)

Детали: [BUSINESS_MODEL.md](../BUSINESS_MODEL.md)

## Dependencies & Integration

### Core Dependencies
- Next.js 14+
- Supabase (database, auth, storage)
- OpenAI API / Anthropic Claude
- Stripe (payments)
- PostHog (analytics)
- Resend (email)

### Planned Integrations
- Zapier
- Notion sync
- Calendly/Cal.com
- Slack notifications

### Related Projects
- **[CUSTODE](https://github.com/trickyjester/CUSTODE)** - Reference architecture

## Key Files

- `next.config.js` - Next.js configuration
- `tailwind.config.ts` - Design system colors & theme
- `supabase/migrations/` - Database schema (NEVER edit existing!)
- `.env.local` - Environment variables (NOT committed)
- `package.json` - Dependencies & scripts

## Roadmap Highlights

### Phase 0: Foundation (Q1 2026) - Current
- ✅ Design system created
- ✅ Business model defined
- 🚧 Landing page + waitlist
- 🚧 Twitter storytelling начало

### Phase 1: MVP (Q2 2026)
- Hypothesis Builder
- Adaptive Questionnaire Engine
- Survey Distribution + Incentives
- Basic Export (CSV/Excel)
- Free tier launch

### Phase 2: AI Analysis (Q2-Q3 2026)
- AI результаты анализ
- Premium tiers ($29/$99/$299)
- Enhanced questionnaire logic
- Dashboard improvements

### Phase 3-5: Scale & Exit (Q3 2026 - 2027)
- Enterprise features
- Advanced analytics
- API access
- $200-500K MRR target
- Exit за $1M+

Полный roadmap: [ROADMAP.md](../ROADMAP.md)

---

## Instructions for AI Agents

### When Working on This Codebase:

**ALWAYS:**
- ✅ Follow TypeScript strict mode
- ✅ Use existing shadcn/ui components (don't create custom UI components)
- ✅ Implement Row Level Security на database queries
- ✅ Add analytics events для user actions
- ✅ Cache AI responses where possible
- ✅ Test critical paths (auth, payments, AI integration)
- ✅ Update relevant documentation при архитектурных изменениях

**NEVER:**
- ❌ Use 'any' type в TypeScript
- ❌ Edit existing database migrations (create new ones)
- ❌ Commit .env files
- ❌ Skip error handling на AI/external API calls
- ❌ Create unlimited AI usage на Free tier
- ❌ Overcomplicate - prefer simple solutions

### Before Implementing Major Features:
1. Check [ROADMAP.md](../ROADMAP.md) - Is this feature planned?
2. Check [PROJECT_RULES.md](../PROJECT_RULES.md) - What are the standards?
3. Check [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md) - Does a component exist?
4. Ask for clarification if architecture decision needed

### When Adding New Code:
- Follow existing file structure
- Add TypeScript types
- Include error handling + Sentry tracking
- Add analytics events
- Update documentation if needed
- Keep it simple (MVP mindset)

### Cost Awareness (для exit preparedness):
- Monitor AI costs per user
- Optimize database queries (use indexes)
- Cache aggressively
- Target: 75-80% gross margin

**This project is being built for exit. Clean code, good documentation, and solid metrics are critical.**
