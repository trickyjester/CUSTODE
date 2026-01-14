# Aurora CustDev - MVP

AI-powered platform для проведения customer development интервью.

## 🚀 Быстрый старт

### Установка

```bash
# Установка зависимостей
pnpm install

# Настройка environment variables
cp .env.example .env.local
# Отредактируйте .env.local и добавьте ваш OPENAI_API_KEY
```

### Запуск development сервера

```bash
pnpm dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## 📁 Структура проекта

```
/app                    # Next.js App Router
  /api                  # API routes
    /improve-hypothesis # AI улучшение гипотезы
    /generate-questions # Генерация вопросов
  layout.tsx           # Root layout
  page.tsx             # Главная страница
  globals.css          # Global styles

/components
  /ui                  # Base UI компоненты (Button, Input, Card)
  /features            # Feature компоненты (HypothesisBuilder)

/lib
  /ai                  # AI интеграции (OpenAI)
  utils.ts             # Утилиты

/types                 # TypeScript типы
  Survey.types.ts      # Типы для Survey, Hypothesis, Question

/public                # Статические файлы
```

## ✨ Функционал (MVP Phase 1)

### ✅ Реализовано

- **Hypothesis Builder** - AI помощник для формулировки гипотезы
  - Улучшение текста гипотезы
  - Определение CustDev framework (Lean Startup, JTBD, etc.)
  - Структурирование гипотезы

- **Question Generator** - Генерация 10 вопросов
  - AI создаёт вопросы на основе улучшенной гипотезы
  - Разные типы вопросов (text, multiple choice, scale, etc.)
  - Следование принципам "The Mom Test"

### 🔜 Следующие шаги

- [ ] Survey Distribution (уникальные ссылки)
- [ ] Response Collection (публичная страница опроса)
- [ ] AI Analysis результатов
- [ ] Dashboard для управления опросами
- [ ] Export в CSV/Excel

## 🎨 Дизайн-система

Используется палитра **Aurora** (северное сияние):
- **Aurora Green** (`aurora-green-500`) - Primary actions
- **Aurora Blue** (`aurora-blue-500`) - Secondary actions
- **Aurora Purple** (`aurora-purple-500`) - AI features
- **Aurora Pink** (`aurora-pink-500`) - Success states

См. [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **AI**: OpenAI GPT-4o
- **State**: React Hooks (будет Zustand при необходимости)
- **Forms**: React Hook Form + Zod (для следующих фаз)

## 📝 Roadmap

См. [ROADMAP.md](./ROADMAP.md) для детального плана развития.

## 🔑 Environment Variables

```env
OPENAI_API_KEY=your-openai-api-key-here
```

## 🤝 Contributing

Это соло-проект, но идеи и фидбек приветствуются!

## 📄 License

ISC

---

**Building in Public** 🚀  
Follow the journey: [@your-twitter-handle]
