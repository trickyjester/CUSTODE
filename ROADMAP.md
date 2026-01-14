# Aurora CustDev - Product Roadmap

## 🎯 Видение проекта

**Цель**: AI-powered платформа для проведения customer development интервью, которая помогает предпринимателям валидировать гипотезы быстро и профессионально.

**Ключевая фича**: Адаптивные вопросы — AI генерирует следующие 10 вопросов на основе ответов на предыдущие 10.

---

## 🗺️ Roadmap развития функций

### 🌟 Phase 0: Foundation (Месяц 1-2)
**Подготовка к разработке**

**Deliverables:**
- [x] Дизайн-система с палитрой Aurora
- [x] Архитектура и tech stack
- [ ] Landing page с waitlist
- [ ] Базовая инфраструктура (Vercel + Supabase)

---

### 🚀 Phase 1: MVP Core (Месяц 3-4)
**Основной функционал для валидации идеи**

#### 1. **Authentication & Onboarding**
- [ ] Email/password регистрация (Supabase Auth)
- [ ] OAuth (Google, GitHub)
- [ ] Onboarding flow (3 шага)
- [ ] User profile setup

#### 2. **Hypothesis Builder** 🧠
- [ ] Форма ввода гипотезы (textarea)
- [ ] AI помощник для улучшения формулировки
  - Анализ гипотезы
  - Предложения по улучшению
  - 3-5 вариантов переформулировки
- [ ] Template library
  - Lean Startup template
  - Jobs-to-be-Done template
  - Problem-Solution Fit template
- [ ] Сохранение гипотез в проекты

#### 3. **Adaptive Questionnaire Engine** ⚙️
- [ ] **Первая волна вопросов**
  - AI генерирует первые 10 вопросов на основе гипотезы
  - Выбор типа вопросов (открытые/закрытые/шкала)
  - Редактирование сгенерированных вопросов
  
- [ ] **Адаптивная логика**
  - После получения 10 ответов → генерация следующих 10
  - Branching на основе предыдущих ответов
  - Максимум 30 вопросов на опрос
  
- [ ] **Типы вопросов**
  - Текстовые (short/long)
  - Multiple choice
  - Rating scale (1-5, 1-10)
  - Yes/No
  - Email/Phone (для contact info)

#### 4. **Survey Distribution** 📤
- [ ] Генерация уникальной ссылки на опрос
- [ ] Публичная страница опроса (без auth)
- [ ] Responsive дизайн для mobile
- [ ] Progress bar для респондентов
- [ ] Thank you page с incentive

#### 5. **Incentive System** 🎁
- [ ] QR-код с бесплатными материалами
- [ ] Настройка bonus материалов (PDF, ссылки)
- [ ] Автоматическая отправка после завершения опроса

#### 6. **Basic Dashboard** 📊
- [ ] Список моих опросов
- [ ] Статус опроса (draft/active/completed)
- [ ] Счетчик ответов
- [ ] Quick actions (share, view results, export)

#### 7. **Data Export** 💾
- [ ] Export в CSV
- [ ] Export в Excel
- [ ] Все ответы + metadata (timestamp, IP, user agent)

#### 8. **Free Tier** 
- [ ] Лимиты: 1 активный опрос, до 50 ответов
- [ ] Watermark "Powered by Aurora CustDev"

**Tech Stack:**
- Frontend: Next.js 14 (App Router) + TypeScript + Tailwind + shadcn/ui
- Backend: Supabase (PostgreSQL + Auth + Storage)
- AI: OpenAI GPT-4o
- Hosting: Vercel
- Analytics: PostHog

---

### 💎 Phase 2: AI Analysis & Monetization (Месяц 5-6)
**Ключевая ценность: AI обработка результатов**

#### 1. **AI Results Analysis** 🤖
- [ ] **Автоматический анализ всех ответов**
  - Сбор всех ответов после завершения опроса
  - AI обрабатывает текстовые ответы
  - Извлечение ключевых insights
  
- [ ] **Вывод о гипотезе**
  - ✅ Гипотеза подтверждена
  - ❌ Гипотеза не подтверждена
  - ⚠️ Требуется больше данных
  - Confidence score (0-100%)
  
- [ ] **Insights & Recommendations**
  - Что узнали о target audience
  - Неожиданные findings
  - Рекомендации по следующим шагам
  - Цитаты из ответов (highlights)

#### 2. **Enhanced Questionnaire** 📝
- [ ] Multi-level adaptive questioning (до 30 вопросов)
- [ ] Advanced branching logic
  - If answer X → show questions A, B, C
  - If answer Y → skip to question D
- [ ] Conditional logic builder (visual)
- [ ] Question dependencies

#### 3. **Dashboard v2** 📈
- [ ] Real-time response tracking
- [ ] Response rate chart
- [ ] Completion funnel
- [ ] Answer distribution (для multiple choice)
- [ ] Word clouds (для text answers)
- [ ] Sentiment analysis visualization

#### 4. **Pricing Tiers** 💰
- [ ] Stripe integration
- [ ] Subscription management
- [ ] Plan upgrade/downgrade flow
- [ ] Usage tracking per plan
  
**Plans:**
- **Starter ($29/mo)**: 5 опросов, AI analysis, до 200 ответов
- **Pro ($99/mo)**: 20 опросов, advanced AI, team (3 seats)
- **Business ($299/mo)**: Unlimited, white-label, API

#### 5. **Team Collaboration** (Pro+)
- [ ] Invite team members
- [ ] Role-based access (owner/editor/viewer)
- [ ] Shared projects
- [ ] Comments на результатах

---

### 🔥 Phase 3: Advanced Features (Месяц 7-9)
**Масштабирование и интеграции**

#### 1. **Multi-Hypothesis Testing** 🔬
- [ ] Несколько гипотез в одном проекте
- [ ] Связь вопросов с гипотезами
- [ ] Comparative analysis между гипотезами

#### 2. **A/B Testing** ⚖️
- [ ] Создание двух версий опроса
- [ ] Random distribution респондентов
- [ ] Comparison dashboard
- [ ] Statistical significance calculator

#### 3. **Historical Insights** 📚
- [ ] Анализ всех прошлых опросов
- [ ] Patterns и trends
- [ ] Learning от предыдущих CustDev
- [ ] Recommendations на основе истории

#### 4. **Integrations** 🔌
- [ ] **Zapier**
  - Trigger: Survey completed
  - Actions: Create task, send to Slack, etc.
  
- [ ] **Notion**
  - Sync results to Notion database
  - Auto-create pages для каждого опроса
  
- [ ] **Slack**
  - Notifications о новых ответах
  - Daily summary
  
- [ ] **Calendar (Calendly/Cal.com)**
  - Schedule follow-up interviews
  - Auto-book slots для заинтересованных respondents

#### 5. **Enhanced Incentive System** 🎯
- [ ] Multiple bonus types
  - PDF materials
  - Video courses
  - Discount codes
  - Gift cards (интеграция)
- [ ] Custom branded materials
- [ ] Automated email delivery

#### 6. **Mobile App** (PWA) 📱
- [ ] Progressive Web App
- [ ] Offline support для заполнения
- [ ] Push notifications
- [ ] Mobile-optimized dashboard

#### 7. **Advanced Export** 📤
- [ ] JSON export (для developers)
- [ ] PDF report generation
  - Executive summary
  - Charts & visualizations
  - Key quotes
- [ ] Scheduled exports (email daily/weekly)

---

### 🏢 Phase 4: Enterprise (Месяц 10-12)
**Готовность к корпоративным клиентам**

#### 1. **Enterprise Features** 🔐
- [ ] SSO/SAML authentication
- [ ] Custom domains (surveys.yourcompany.com)
- [ ] Advanced security & compliance
  - SOC 2 Type II
  - GDPR compliance tools
  - Data residency options
- [ ] Audit logs
- [ ] Advanced permissions

#### 2. **White-label** 🎨
- [ ] Custom branding (logo, colors)
- [ ] Remove all Aurora branding
- [ ] Custom email templates
- [ ] Custom thank you pages

#### 3. **API & Webhooks** 🔧
- [ ] RESTful API
  - Create surveys
  - Get responses
  - Trigger AI analysis
- [ ] Webhooks
  - Survey completed
  - New response received
  - Analysis ready
- [ ] API documentation
- [ ] Rate limiting
- [ ] API keys management

#### 4. **Advanced Analytics** 📊
- [ ] Cross-project insights
- [ ] Industry benchmarks
- [ ] Predictive analytics
  - Forecast response rate
  - Predict hypothesis validation probability
- [ ] Custom reports builder
- [ ] Data warehouse integration

#### 5. **CustDev Academy** 🎓
- [ ] Template marketplace
- [ ] Best practices library
- [ ] Video tutorials
- [ ] CustDev certification course
- [ ] Community forum

#### 6. **AI Improvements** 🧠
- [ ] Custom AI model fine-tuning (per company)
- [ ] Industry-specific question generation
- [ ] Multi-language support
- [ ] Voice transcription (для interviews)

---

### 🚀 Phase 5: Scale & Innovation (Месяц 13-18)
**Новые горизонты**

#### 1. **Interview Scheduler** 📅
- [ ] Автоматический отбор respondents для deep dive
- [ ] Встроенный video call (или интеграция с Zoom)
- [ ] AI interview assistant
- [ ] Automated transcription
- [ ] AI summary генерация

#### 2. **Live Surveys** ⚡
- [ ] Real-time polls
- [ ] Live results dashboard
- [ ] QR codes для event surveys
- [ ] Kiosk mode (iPad surveys)

#### 3. **AI Co-pilot** 🤖
- [ ] Chat interface для работы с results
  - "Show me all negative feedback"
  - "What's the main concern?"
  - "Suggest next hypothesis"
- [ ] Natural language queries
- [ ] Automated follow-up questions

#### 4. **Marketplace** 🏪
- [ ] User-created templates
- [ ] Sell/buy survey templates
- [ ] Revenue share model
- [ ] Rating & reviews

#### 5. **Advanced Targeting** 🎯
- [ ] Demographic filters
- [ ] Respondent screening questions
- [ ] Panel integration (buy respondents)
- [ ] Geographic targeting

---

## �️ Техническая реализация

### Core Tech Stack
```yaml
Frontend:
  - Next.js 14 (App Router)
  - TypeScript (strict mode)
  - Tailwind CSS + shadcn/ui
  - React Hook Form + Zod

Backend:
  - Supabase (PostgreSQL + Auth + Storage)
  - Next.js API Routes
  - Server Actions

AI:
  - OpenAI GPT-4o (primary)
  - Claude 3.5 Sonnet (fallback)
  - Response caching (Redis)

Infrastructure:
  - Vercel (hosting)
  - PostHog (analytics)
  - Sentry (error tracking)
  - Resend (email)
  - Stripe (payments)
```

### Database Schema (Core Tables)

```sql
-- Users (managed by Supabase Auth)
users (
  id uuid PRIMARY KEY,
  email text,
  plan_tier text, -- free/starter/pro/business
  created_at timestamp
)

-- Projects (группировка опросов)
projects (
  id uuid PRIMARY KEY,
  user_id uuid REFERENCES users(id),
  name text,
  description text,
  created_at timestamp
)

-- Hypotheses
hypotheses (
  id uuid PRIMARY KEY,
  project_id uuid REFERENCES projects(id),
  original_text text,
  improved_text text, -- после AI улучшения
  framework text, -- lean_startup, jtbd, etc.
  status text, -- draft, testing, validated, rejected
  created_at timestamp
)

-- Surveys
surveys (
  id uuid PRIMARY KEY,
  hypothesis_id uuid REFERENCES hypotheses(id),
  unique_link text UNIQUE,
  status text, -- draft, active, closed
  max_responses integer,
  current_responses integer,
  incentive_type text,
  incentive_data jsonb,
  created_at timestamp
)

-- Questions (адаптивные)
questions (
  id uuid PRIMARY KEY,
  survey_id uuid REFERENCES surveys(id),
  wave integer, -- 1, 2, 3 (каждая волна = 10 вопросов)
  question_text text,
  question_type text, -- text, multiple_choice, scale, etc.
  options jsonb, -- для multiple choice
  order_index integer,
  conditional_logic jsonb, -- правила branching
  created_at timestamp
)

-- Responses
responses (
  id uuid PRIMARY KEY,
  survey_id uuid REFERENCES surveys(id),
  question_id uuid REFERENCES questions(id),
  respondent_id uuid, -- анонимный ID respondent
  answer_text text,
  answer_data jsonb, -- для structured answers
  created_at timestamp
)

-- AI Analysis Results
analysis_results (
  id uuid PRIMARY KEY,
  survey_id uuid REFERENCES surveys(id),
  hypothesis_validated boolean,
  confidence_score integer, -- 0-100
  key_insights jsonb,
  recommendations jsonb,
  quotes jsonb, -- highlighted responses
  created_at timestamp
)
```

---

## 📋 Feature Checklist (MVP Priority)

### ✅ Must Have (Phase 1)
- [ ] User authentication
- [ ] Hypothesis builder с AI
- [ ] Questionnaire generator (первые 10 вопросов)
- [ ] Survey link generation
- [ ] Public survey page
- [ ] Response collection
- [ ] Basic dashboard
- [ ] CSV export

### 🎯 Should Have (Phase 2)
- [ ] AI analysis результатов
- [ ] Adaptive questioning (2-3 волны)
- [ ] Pricing tiers & Stripe
- [ ] Enhanced dashboard
- [ ] Excel export
- [ ] Email notifications

### 💡 Nice to Have (Phase 3+)
- [ ] Team collaboration
- [ ] Integrations (Zapier, Notion)
- [ ] A/B testing
- [ ] Advanced analytics
- [ ] Mobile PWA
- [ ] API access

---

## 🎯 Success Metrics

### Phase 1 (MVP)
- 50+ active users
- 100+ completed surveys
- 5+ paying customers
- Survey completion rate > 60%

### Phase 2
- $5K MRR
- 200+ active users
- Free → Paid conversion > 25%
- AI analysis usage > 70%

### Phase 3
- $20K MRR
- 800+ active users
- Churn < 5%/month
- NPS > 40

---

## 🚀 Next Steps

### Эта неделя
1. ✅ Создать дизайн-систему
2. [ ] Setup Next.js + Supabase проект
3. [ ] Создать базовую структуру папок
4. [ ] Настроить CI/CD (Vercel)

### Месяц 1
1. [ ] Landing page с waitlist
2. [ ] Authentication flow
3. [ ] Database schema миграции
4. [ ] Hypothesis builder UI

### Месяц 2
1. [ ] AI integration (OpenAI)
2. [ ] Questionnaire generator
3. [ ] Survey distribution
4. [ ] Response collection

### Месяц 3
1. [ ] Dashboard v1
2. [ ] Export функциональность
3. [ ] Private beta запуск
4. [ ] Collect feedback & iterate

---

**Last Updated**: January 14, 2026  
**Status**: 🚀 Ready to Build
