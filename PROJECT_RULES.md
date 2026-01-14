# Project Rules - CustDev Service

## 🎯 Project Philosophy

> "Build fast, validate faster, sell profitably."

Этот проект создается как **соло-предприятие с целью exit**, поэтому все решения должны оцениваться через призму:
1. **Speed to Market** - скорость важнее идеальности
2. **Scalability** - код должен масштабироваться до 10K+ users
3. **Sellability** - чистая архитектура, документация, метрики

---

## 📐 Architecture Principles

### 1. Keep It Simple (KISS)
- ❌ Не создавать микросервисы пока < 1000 users
- ✅ Монолит с четкими модулями
- ✅ Использовать managed services (Supabase, Vercel)
- ✅ Избегать custom infrastructure

### 2. Data is Gold
- ✅ Все действия пользователей логируются
- ✅ Analytics встроена с первого дня
- ✅ Метрики для exit (MRR, churn, LTV, CAC)
- ✅ GDPR/privacy compliance с самого начала

### 3. AI First, But Cost-Conscious
- ✅ Кешировать AI responses где возможно
- ✅ Rate limiting по тарифам
- ✅ Мониторить AI costs per user
- ❌ Не давать unlimited AI на Free tier

### 4. Ship Features, Not Perfection
- **MVP Rule**: Если feature можно вырезать и продукт работает - вырезать
- **80/20 Rule**: 80% value за 20% effort
- **Weekly Shipping**: Хотя бы одна фича в production каждую неделю

---

## 💻 Code Standards

### Tech Stack (LOCKED)

```yaml
Frontend:
  Framework: Next.js 14+ (App Router)
  Language: TypeScript (strict mode)
  Styling: Tailwind CSS + shadcn/ui
  State: Zustand (minimize usage)
  Forms: React Hook Form + Zod
  
Backend:
  Database: Supabase (PostgreSQL)
  Auth: Supabase Auth
  Storage: Supabase Storage
  API: Next.js API Routes + Server Actions
  
AI:
  Primary: OpenAI GPT-4o
  Fallback: Claude 3.5 Sonnet
  Vector: Pinecone (only if needed)
  
Infrastructure:
  Hosting: Vercel
  Analytics: PostHog
  Monitoring: Sentry
  Email: Resend
  Payments: Stripe
  
Development:
  Package Manager: pnpm
  Version Control: Git + GitHub
  CI/CD: Vercel automatic deployments
  Testing: Vitest + Playwright (only critical paths)
```

### File Structure

```
/src
  /app                 # Next.js App Router
    /(auth)           # Auth routes
    /(dashboard)      # Protected routes
    /api              # API routes
  /components
    /ui               # shadcn components
    /features         # Feature components
    /layouts          # Layout components
  /lib
    /ai               # AI integrations
    /db               # Database helpers
    /utils            # Utilities
  /hooks              # Custom React hooks
  /types              # TypeScript types
  /config             # Configuration
  
/public
  /assets             # Static assets
  
/docs                 # Documentation for sale
```

### Naming Conventions

**Files & Folders:**
```typescript
// Components: PascalCase
HypothesisBuilder.tsx
SurveyCard.tsx

// Utilities: camelCase
formatDate.ts
validateEmail.ts

// Hooks: camelCase with 'use' prefix
useAuth.ts
useSurvey.ts

// Types: PascalCase with .types.ts
Survey.types.ts
User.types.ts
```

**Code:**
```typescript
// Interfaces: PascalCase with 'I' prefix (optional)
interface Survey { ... }
interface IUserProfile { ... }

// Types: PascalCase
type SurveyStatus = 'draft' | 'active' | 'completed';

// Enums: PascalCase
enum PlanTier {
  FREE = 'free',
  STARTER = 'starter',
  PRO = 'pro',
}

// Constants: UPPER_SNAKE_CASE
const MAX_SURVEYS_FREE = 1;
const API_TIMEOUT_MS = 5000;

// Functions: camelCase, verb-first
function createSurvey() { ... }
function validateHypothesis() { ... }
```

### TypeScript Rules

```typescript
// ✅ ALWAYS use TypeScript strict mode
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitAny": true
  }
}

// ✅ Explicit return types for functions
function calculatePrice(plan: PlanTier): number {
  return prices[plan];
}

// ✅ Use type inference for variables
const userName = 'John'; // inferred as string

// ❌ AVOID 'any'
function process(data: any) { } // BAD

// ✅ Use 'unknown' if type is truly unknown
function process(data: unknown) { } // GOOD

// ✅ Use Zod for runtime validation
const SurveySchema = z.object({
  title: z.string().min(1).max(200),
  hypothesis: z.string().min(10),
});
```

---

## 🗄️ Database Design Principles

### Supabase Schema Rules

1. **Row Level Security (RLS) Always ON**
   ```sql
   ALTER TABLE surveys ENABLE ROW LEVEL SECURITY;
   
   CREATE POLICY "Users can view own surveys"
   ON surveys FOR SELECT
   USING (auth.uid() = user_id);
   ```

2. **Use UUIDs for Primary Keys**
   ```sql
   CREATE TABLE surveys (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

3. **Soft Deletes**
   ```sql
   ALTER TABLE surveys ADD COLUMN deleted_at TIMESTAMP WITH TIME ZONE;
   -- Don't actually DELETE, set deleted_at
   ```

4. **Audit Fields on Every Table**
   ```sql
   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
   updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
   created_by UUID REFERENCES auth.users(id),
   updated_by UUID REFERENCES auth.users(id)
   ```

5. **Indexes for Common Queries**
   ```sql
   CREATE INDEX idx_surveys_user_id ON surveys(user_id);
   CREATE INDEX idx_surveys_status ON surveys(status);
   ```

### Migration Strategy

- **Never edit migrations** - всегда создавать новые
- **Name migrations descriptively**: `20260114_add_survey_templates.sql`
- **Test migrations on staging first**
- **Keep migrations reversible** (include DOWN migration)

---

## 🔒 Security Rules

### Authentication
- ✅ Use Supabase Auth (OAuth + email)
- ✅ JWT tokens с коротким expiry (1 hour)
- ✅ Refresh token rotation
- ❌ Never store passwords ourselves

### API Security
```typescript
// ✅ Rate limiting on all public endpoints
import { ratelimit } from '@/lib/rate-limit';

export async function POST(req: Request) {
  const { success } = await ratelimit.limit(
    req.headers.get('x-forwarded-for') ?? 'anonymous'
  );
  
  if (!success) {
    return new Response('Too many requests', { status: 429 });
  }
  // ... rest of handler
}
```

### Data Protection
- ✅ Encrypt PII at rest (Supabase handles this)
- ✅ HTTPS только (enforced by Vercel)
- ✅ CORS configured properly
- ✅ Input validation на всех endpoints (Zod)
- ✅ SQL injection prevention (use Supabase client, не raw SQL)

### Environment Variables
```bash
# ❌ NEVER commit .env files
# ✅ Use Vercel Environment Variables
# ✅ Prefix public vars with NEXT_PUBLIC_

NEXT_PUBLIC_SUPABASE_URL=https://...
SUPABASE_SERVICE_ROLE_KEY=eyJ... # PRIVATE
OPENAI_API_KEY=sk-... # PRIVATE
```

---

## 📊 Analytics & Monitoring

### Events to Track

**User Actions:**
```typescript
// User auth events
track('user_signed_up', { method: 'google' | 'email' });
track('user_logged_in');

// Survey events
track('survey_created', { hypothesis_type: string });
track('survey_published');
track('survey_completed', { response_count: number });

// AI usage
track('ai_hypothesis_generated', { tokens_used: number });
track('ai_analysis_completed', { cost: number });

// Monetization
track('plan_upgraded', { from: PlanTier, to: PlanTier });
track('payment_completed', { amount: number, plan: PlanTier });
```

**Metrics to Monitor:**
```typescript
// Business metrics
gauge('mrr', currentMRR);
gauge('active_users', count);

// Technical metrics
histogram('api_response_time_ms', duration);
counter('ai_requests_total', 1);
gauge('ai_cost_today', cost);

// Product metrics
gauge('surveys_active', count);
gauge('avg_survey_completion_rate', rate);
```

### Error Tracking

```typescript
// ✅ Use Sentry for production errors
import * as Sentry from '@sentry/nextjs';

try {
  await riskyOperation();
} catch (error) {
  Sentry.captureException(error, {
    tags: {
      feature: 'survey_creation',
      user_plan: user.plan,
    },
  });
  
  // Show friendly error to user
  toast.error('Something went wrong. Our team has been notified.');
}
```

---

## 🧪 Testing Strategy

> "Test смарт, не hard. Приоритет - критичным путям."

### Testing Pyramid (для соло dev)

```
       /\
      /  \  E2E (5%)
     /____\  - Critical user flows only
    /      \  - Signup, create survey, export
   / Unit   \ Integration (15%)
  /  Tests  \ - API endpoints
 /   (80%)  \ - AI integrations
/___________\
```

### What to Test

**✅ Must Test:**
- Authentication flows
- Payment processing
- AI integration (mock responses)
- Data export
- Email sending

**⚠️ Test if Time:**
- Complex business logic
- Edge cases in survey branching

**❌ Skip Testing:**
- UI components (visual QA instead)
- Simple CRUD operations
- Internal admin tools

### Example Test

```typescript
// tests/survey/create.test.ts
import { describe, it, expect } from 'vitest';
import { createSurvey } from '@/lib/surveys';

describe('Survey Creation', () => {
  it('should create survey with valid hypothesis', async () => {
    const result = await createSurvey({
      title: 'Test Survey',
      hypothesis: 'Users want feature X',
      userId: 'test-user-id',
    });
    
    expect(result.success).toBe(true);
    expect(result.survey.id).toBeDefined();
  });
  
  it('should reject survey on free plan if limit reached', async () => {
    // Mock user with 1 survey already
    const result = await createSurvey({
      ...validData,
      userId: 'free-user-with-max-surveys',
    });
    
    expect(result.success).toBe(false);
    expect(result.error).toContain('upgrade');
  });
});
```

---

## 🚀 Deployment & CI/CD

### Git Workflow

```bash
main (production)
  ├─ develop (staging)
      ├─ feature/hypothesis-builder
      ├─ feature/ai-analysis
      └─ bugfix/survey-export
```

**Branch Naming:**
- `feature/description` - новые фичи
- `bugfix/description` - баг фиксы
- `hotfix/description` - критичные продакшн фиксы
- `refactor/description` - рефакторинг

**Commit Messages:**
```bash
# ✅ Good commits
feat: add AI hypothesis generator
fix: resolve survey export timeout
refactor: optimize database queries
docs: update API documentation

# ❌ Bad commits
update stuff
fix bug
changes
WIP
```

### Deployment Strategy

1. **Feature branch** → автоматический preview (Vercel)
2. **Merge to develop** → деплой на staging
3. **Merge to main** → деплой на production
4. **Tagging releases**: `v1.0.0`, `v1.1.0`

### Pre-deployment Checklist

- [ ] All tests pass
- [ ] No TypeScript errors
- [ ] Database migrations applied
- [ ] Environment variables updated
- [ ] Feature flags configured
- [ ] Analytics events firing
- [ ] Error tracking working

---

## 💸 Cost Optimization Rules

### AI Costs (biggest variable cost)

```typescript
// ✅ Cache AI responses
const cacheKey = `ai:hypothesis:${hash(input)}`;
const cached = await redis.get(cacheKey);
if (cached) return cached;

// ✅ Use cheaper models for simple tasks
const model = task === 'simple' ? 'gpt-3.5-turbo' : 'gpt-4o';

// ✅ Limit tokens
const response = await openai.chat.completions.create({
  model: 'gpt-4o',
  max_tokens: 500, // Don't let it run wild
  temperature: 0.7,
});

// ✅ Batch requests when possible
const results = await Promise.all(
  hypotheses.map(h => generateQuestions(h))
);
```

### Database Costs

```typescript
// ✅ Use indexes
// ✅ Paginate large queries
// ✅ Archive old data (soft delete → hard delete after 90 days)
// ❌ Don't SELECT * (specify columns)

// Good
const surveys = await supabase
  .from('surveys')
  .select('id, title, status')
  .eq('user_id', userId)
  .range(0, 9); // Paginate

// Bad
const surveys = await supabase
  .from('surveys')
  .select('*'); // Returns everything for everyone
```

### Infrastructure Costs

**Target Monthly Costs (at scale):**
- Vercel: $20 (Pro plan)
- Supabase: $25-100 (based on usage)
- OpenAI: $0.10 per survey × volume
- Sentry: $26 (Team plan)
- PostHog: $0 (self-hosted) or $20
- Domain/SSL: $4
- **Total**: ~$100-200 + AI variable costs

**AI Cost Per User:**
- Free: $0
- Starter: ~$2/month
- Pro: ~$5/month
- Target AI margin: 50%+ (charge 2x costs)

---

## 📝 Documentation Standards

### Code Comments

```typescript
// ✅ Comment WHY, not WHAT
// We use exponential backoff because OpenAI rate limits are aggressive
const delay = Math.pow(2, retries) * 1000;

// ❌ Don't comment obvious code
// Set userName to user's name
const userName = user.name;
```

### API Documentation

```typescript
/**
 * Creates a new survey with AI-generated questions
 * 
 * @param userId - The user creating the survey
 * @param hypothesis - The hypothesis to test (min 10 chars)
 * @param targetResponses - Desired number of responses (default: 100)
 * 
 * @returns Survey object with generated questions
 * 
 * @throws {PaymentRequired} If user has reached plan limit
 * @throws {ValidationError} If hypothesis is invalid
 * 
 * @example
 * const survey = await createSurvey({
 *   userId: 'abc123',
 *   hypothesis: 'Users want dark mode',
 *   targetResponses: 50
 * });
 */
export async function createSurvey(params: CreateSurveyParams) {
  // ...
}
```

### README for Each Feature

```markdown
# Feature: AI Hypothesis Generator

## Purpose
Helps users formulate better hypotheses using AI

## How it Works
1. User enters rough idea
2. AI expands into structured hypothesis
3. Suggests CustDev framework (JTBD, Lean, etc.)

## Dependencies
- OpenAI GPT-4o
- Hypothesis templates in DB

## Costs
~$0.02 per generation (50 tokens avg)

## Testing
See `tests/features/hypothesis-generator.test.ts`
```

---

## 🎨 Design System Compliance

> Детали в [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)

**Quick Rules:**
- ✅ Use only design system colors (aurora palette)
- ✅ Use design system spacing (4px base)
- ✅ Use shadcn/ui components (don't create custom)
- ✅ Follow accessibility guidelines (WCAG AA)
- ❌ No custom fonts (use system font stack)
- ❌ No animations > 200ms (performance)

---

## 🤝 Collaboration Guidelines (если добавляем team)

### Code Review Checklist

**Reviewer:**
- [ ] Code follows TypeScript strict mode
- [ ] No security vulnerabilities
- [ ] Tests added for critical paths
- [ ] Performance considerations addressed
- [ ] UI matches design system
- [ ] Error handling implemented
- [ ] Analytics events added
- [ ] Documentation updated

**Developer:**
- [ ] Self-review before requesting review
- [ ] All tests pass locally
- [ ] No console.logs left in code
- [ ] Descriptive PR description with screenshots

### PR Template

```markdown
## What
Brief description of changes

## Why
Business context / user story

## How to Test
1. Step by step instructions
2. Edge cases to verify

## Screenshots
[If UI changes]

## Metrics Impact
Expected impact on MRR / engagement / costs

## Checklist
- [ ] Tests added
- [ ] Analytics events added
- [ ] Documentation updated
```

---

## 🚨 Emergency Protocols

### Production Down

1. **Immediately**: Post status update (Twitter + status page)
2. **Check**: Vercel status, Supabase status
3. **Rollback**: If recent deploy, rollback via Vercel
4. **Debug**: Check Sentry for errors
5. **Communicate**: Update users every 30 mins

### Data Breach

1. **Isolate**: Revoke compromised API keys
2. **Assess**: What data was exposed?
3. **Notify**: Email affected users within 24h
4. **Report**: GDPR compliance (72h notification)
5. **Fix**: Patch vulnerability
6. **Post-mortem**: Document what happened

### AI Costs Spike

1. **Kill switch**: Disable AI features temporarily
2. **Investigate**: Which users/features causing spike?
3. **Rate limit**: Implement aggressive limits
4. **Communicate**: Notify users of temporary slowdown
5. **Optimize**: Fix root cause

---

## 🎯 Metrics for Exit

> Prepare these for acquisition

### Technical Metrics
- **Code quality**: TypeScript strict, <5% tech debt
- **Test coverage**: >60% on critical paths
- **Uptime**: >99.9%
- **Performance**: <2s page load, <500ms API response
- **Security**: No high/critical vulnerabilities

### Business Metrics
- **MRR**: $200K+ target
- **Growth**: 15%+ MoM
- **Churn**: <5% monthly
- **CAC**: <$100
- **LTV**: $500+
- **LTV/CAC**: >3x
- **Gross margin**: >70%

### Documentation for Sale
- ✅ Technical architecture docs
- ✅ API documentation
- ✅ Database schema & ERD
- ✅ User documentation
- ✅ Admin playbooks
- ✅ Analytics dashboards
- ✅ Financial models

---

## ⚡ Productivity Hacks for Solo Dev

### Time Management
- **Focus time**: 4-hour блоки для глубокой работы
- **No meetings**: Async communication только
- **Ship weekly**: Каждую пятницу - deploy

### Automation
```bash
# Daily standup (automated)
git log --since="1 day ago" --oneline

# Weekly metrics (automated)
node scripts/weekly-report.js # Emails MRR, users, costs

# Monthly investor update (semi-automated)
node scripts/investor-update.js # Generates template
```

### Tools
- **VS Code**: Cursor/GitHub Copilot for AI assistance
- **Linear**: Task tracking
- **Notion**: Documentation
- **Raycast**: Quick commands
- **Things**: Personal tasks

### Health
- 🏃 Take breaks every 90 mins
- 💤 Sleep > shipping (long term game)
- 🧘 Weekly review of priorities
- 🎯 Say NO to scope creep

---

## 📚 Learning Resources

### Must-Read for This Project
- [ ] "The Mom Test" - Rob Fitzpatrick (CustDev)
- [ ] "Obviously Awesome" - April Dunford (Positioning)
- [ ] "Traction" - Gabriel Weinberg (Marketing channels)
- [ ] "Zero to Sold" - Arvid Kahl (Bootstrapping)

### Tech Docs
- Next.js App Router: https://nextjs.org/docs
- Supabase: https://supabase.com/docs
- shadcn/ui: https://ui.shadcn.com
- OpenAI API: https://platform.openai.com/docs

---

## 🎉 Definition of Done

**Feature is DONE when:**
- ✅ Code merged to main
- ✅ Deployed to production
- ✅ Analytics events firing
- ✅ User documentation written
- ✅ Tested on staging by at least 1 user
- ✅ Announced on Twitter
- ✅ Metrics baseline established

**Project is DONE when:**
- ✅ $200K+ MRR achieved
- ✅ Acquisition offer accepted
- ✅ Deal closed
- ✅ Team transitioned (if applicable)
- ✅ Founder enjoys champagne 🥂

---

**Last Updated**: January 14, 2026
**Owner**: Founder
**Status**: 🟢 Active
