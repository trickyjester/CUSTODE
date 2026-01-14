# Design System - Aurora CustDev

> **Концепция**: Строгий, профессиональный дизайн с акцентами палитры северного сияния — создаёт ощущение инновации, надёжности и магии AI.

---

## 🎨 Color Palette - Aurora

### Primary Colors (Northern Lights)

```css
/* Aurora Green - Основной акцент */
--aurora-green-50:  #E8FFF4;   /* Lightest, backgrounds */
--aurora-green-100: #C3F4DB;
--aurora-green-200: #8BE9BC;
--aurora-green-300: #4FDD9D;   /* Hover states */
--aurora-green-400: #1FD186;   /* Primary buttons, links */
--aurora-green-500: #00C46E;   /* Main brand color */
--aurora-green-600: #00A85E;
--aurora-green-700: #008A4D;
--aurora-green-800: #006D3D;
--aurora-green-900: #004D2B;   /* Darkest, text on light bg */

/* Aurora Blue - Secondary accent */
--aurora-blue-50:  #E5F6FF;
--aurora-blue-100: #B8E6FF;
--aurora-blue-200: #85D5FF;
--aurora-blue-300: #52C3FF;
--aurora-blue-400: #1FB0FF;   /* Secondary buttons, info */
--aurora-blue-500: #009EEB;   /* Links, interactive elements */
--aurora-blue-600: #0087CF;
--aurora-blue-700: #006FB3;
--aurora-blue-800: #005896;
--aurora-blue-900: #003F6B;

/* Aurora Purple - Tertiary (AI/Magic) */
--aurora-purple-50:  #F5F0FF;
--aurora-purple-100: #E6D9FF;
--aurora-purple-200: #D4BFFF;
--aurora-purple-300: #BFA3FF;
--aurora-purple-400: #A985FF;  /* AI features highlight */
--aurora-purple-500: #9366FF;  /* AI badges, premium */
--aurora-purple-600: #7C4DFF;
--aurora-purple-700: #6536E0;
--aurora-purple-800: #4E21C2;
--aurora-purple-900: #37109C;

/* Aurora Pink - Accent (Success, Highlights) */
--aurora-pink-50:  #FFF0F7;
--aurora-pink-100: #FFD9EC;
--aurora-pink-200: #FFC0DF;
--aurora-pink-300: #FFA3D0;
--aurora-pink-400: #FF85C2;
--aurora-pink-500: #FF66B3;  /* Celebration, milestones */
--aurora-pink-600: #E54FA0;
--aurora-pink-700: #CC3A8D;
--aurora-pink-800: #B22679;
--aurora-pink-900: #8F1361;
```

### Neutral Colors (Professional Base)

```css
/* Grays - Base UI */
--gray-50:  #FAFBFC;   /* Page background */
--gray-100: #F4F6F8;   /* Card backgrounds */
--gray-200: #E5E9ED;   /* Borders, dividers */
--gray-300: #D1D8E0;   /* Disabled states */
--gray-400: #A4B0BE;   /* Placeholder text */
--gray-500: #7C8A9D;   /* Secondary text */
--gray-600: #5A6978;   /* Body text */
--gray-700: #3E4C5E;   /* Headings */
--gray-800: #2C3846;   /* Primary text */
--gray-900: #1A202E;   /* Darkest text */

/* Absolute */
--white: #FFFFFF;
--black: #000000;
```

### Semantic Colors

```css
/* Success */
--success-light: #D4EDDA;
--success-main:  #28A745;  /* Or aurora-green-500 */
--success-dark:  #1E7E34;

/* Warning */
--warning-light: #FFF3CD;
--warning-main:  #FFC107;
--warning-dark:  #E0A800;

/* Error */
--error-light: #F8D7DA;
--error-main:  #DC3545;
--error-dark:  #BD2130;

/* Info */
--info-light: #D1ECF1;
--info-main:  var(--aurora-blue-500);
--info-dark:  #0C5460;
```

---

## 🖋️ Typography

### Font Stack

```css
/* System Font Stack - No custom fonts for performance */
--font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", 
             Roboto, "Helvetica Neue", Arial, sans-serif, 
             "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";

--font-mono: ui-monospace, SFMono-Regular, "SF Mono", 
             Menlo, Consolas, "Liberation Mono", monospace;
```

### Type Scale

```css
/* Headings */
--text-xs:   0.75rem;   /* 12px - Captions, labels */
--text-sm:   0.875rem;  /* 14px - Secondary text */
--text-base: 1rem;      /* 16px - Body text */
--text-lg:   1.125rem;  /* 18px - Large body */
--text-xl:   1.25rem;   /* 20px - Small headings */
--text-2xl:  1.5rem;    /* 24px - H4 */
--text-3xl:  1.875rem;  /* 30px - H3 */
--text-4xl:  2.25rem;   /* 36px - H2 */
--text-5xl:  3rem;      /* 48px - H1 */
--text-6xl:  3.75rem;   /* 60px - Hero */

/* Line Heights */
--leading-tight:  1.25;   /* Headings */
--leading-normal: 1.5;    /* Body */
--leading-relaxed: 1.75;  /* Long-form content */

/* Font Weights */
--font-normal:   400;
--font-medium:   500;
--font-semibold: 600;
--font-bold:     700;
```

### Usage

```tsx
// Headings
<h1 className="text-5xl font-bold text-gray-900">
  Welcome to Aurora CustDev
</h1>

<h2 className="text-3xl font-semibold text-gray-800">
  Your Hypothesis
</h2>

// Body
<p className="text-base text-gray-600 leading-normal">
  Regular paragraph text
</p>

// Labels
<label className="text-sm font-medium text-gray-700">
  Email Address
</label>

// Captions
<span className="text-xs text-gray-500">
  Last updated 2 hours ago
</span>
```

---

## 📏 Spacing System

**Base unit**: 4px (0.25rem)

```css
--space-0:   0;
--space-1:   0.25rem;  /* 4px */
--space-2:   0.5rem;   /* 8px */
--space-3:   0.75rem;  /* 12px */
--space-4:   1rem;     /* 16px */
--space-5:   1.25rem;  /* 20px */
--space-6:   1.5rem;   /* 24px */
--space-8:   2rem;     /* 32px */
--space-10:  2.5rem;   /* 40px */
--space-12:  3rem;     /* 48px */
--space-16:  4rem;     /* 64px */
--space-20:  5rem;     /* 80px */
--space-24:  6rem;     /* 96px */
```

### Layout Spacing

```tsx
// Card padding
<div className="p-6">Content</div>  /* 24px */

// Section spacing
<section className="py-16">...</section>  /* 64px vertical */

// Component gaps
<div className="space-y-4">...</div>  /* 16px between children */

// Button padding
<button className="px-4 py-2">...</button>  /* 16px horizontal, 8px vertical */
```

---

## 🔲 Components

### Buttons

```tsx
// Primary (Aurora Green)
<button className="
  px-6 py-3
  bg-aurora-green-500 hover:bg-aurora-green-600
  text-white font-medium
  rounded-lg
  transition-colors duration-150
  shadow-sm hover:shadow-md
">
  Create Survey
</button>

// Secondary (Aurora Blue outline)
<button className="
  px-6 py-3
  bg-white hover:bg-aurora-blue-50
  border-2 border-aurora-blue-500
  text-aurora-blue-600 font-medium
  rounded-lg
  transition-all duration-150
">
  Learn More
</button>

// Tertiary (Ghost)
<button className="
  px-4 py-2
  bg-transparent hover:bg-gray-100
  text-gray-700
  rounded-md
  transition-colors duration-150
">
  Cancel
</button>

// AI Feature (Purple)
<button className="
  px-5 py-2.5
  bg-aurora-purple-500 hover:bg-aurora-purple-600
  text-white font-medium
  rounded-lg
  shadow-lg shadow-aurora-purple-200
  transition-all duration-200
  relative overflow-hidden
">
  <span className="relative z-10 flex items-center gap-2">
    <Sparkles className="w-4 h-4" />
    Generate with AI
  </span>
</button>
```

### Cards

```tsx
// Standard card
<div className="
  bg-white
  border border-gray-200
  rounded-xl
  p-6
  shadow-sm hover:shadow-md
  transition-shadow duration-200
">
  <h3 className="text-xl font-semibold text-gray-900 mb-2">
    Survey Title
  </h3>
  <p className="text-gray-600">
    Survey description...
  </p>
</div>

// Premium card (with aurora accent)
<div className="
  bg-gradient-to-br from-white to-aurora-purple-50
  border-2 border-aurora-purple-200
  rounded-xl
  p-6
  shadow-lg
  relative overflow-hidden
">
  <div className="absolute top-0 right-0 w-32 h-32 bg-aurora-purple-100 rounded-full blur-3xl -z-10"></div>
  {/* Content */}
</div>
```

### Inputs

```tsx
// Text input
<input
  type="text"
  className="
    w-full px-4 py-3
    bg-white
    border border-gray-300
    focus:border-aurora-blue-500 focus:ring-2 focus:ring-aurora-blue-100
    rounded-lg
    text-gray-900 placeholder:text-gray-400
    transition-all duration-150
    outline-none
  "
  placeholder="Enter your hypothesis..."
/>

// Textarea
<textarea
  className="
    w-full px-4 py-3
    bg-white
    border border-gray-300
    focus:border-aurora-blue-500 focus:ring-2 focus:ring-aurora-blue-100
    rounded-lg
    text-gray-900 placeholder:text-gray-400
    resize-none
    outline-none
  "
  rows={4}
/>

// Select
<select className="
  w-full px-4 py-3
  bg-white
  border border-gray-300
  focus:border-aurora-blue-500 focus:ring-2 focus:ring-aurora-blue-100
  rounded-lg
  text-gray-900
  outline-none
">
  <option>Free Plan</option>
  <option>Starter Plan</option>
</select>
```

### Badges

```tsx
// Status badges
<span className="px-3 py-1 bg-aurora-green-100 text-aurora-green-700 rounded-full text-sm font-medium">
  Active
</span>

<span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
  Draft
</span>

<span className="px-3 py-1 bg-aurora-purple-100 text-aurora-purple-700 rounded-full text-sm font-medium flex items-center gap-1">
  <Sparkles className="w-3 h-3" />
  AI Powered
</span>
```

### Progress Bars

```tsx
// Survey completion
<div className="w-full bg-gray-200 rounded-full h-2">
  <div
    className="bg-gradient-to-r from-aurora-green-500 to-aurora-blue-500 h-2 rounded-full transition-all duration-300"
    style={{ width: '60%' }}
  />
</div>
```

---

## 🎭 Icons

**Library**: Lucide React (lightweight, consistent)

```tsx
import { 
  Sparkles,      // AI features
  CheckCircle2,  // Success
  AlertCircle,   // Warning/Info
  XCircle,       // Error
  ArrowRight,    // Navigation
  Plus,          // Create
  Search,        // Search
  Settings,      // Settings
  User,          // Profile
  FileText,      // Documents
  BarChart3,     // Analytics
  Download,      // Export
  Share2,        // Share
} from 'lucide-react';

// Usage
<Sparkles className="w-5 h-5 text-aurora-purple-500" />
```

---

## 🌈 Gradients & Effects

### Aurora Gradient Backgrounds

```css
/* Subtle page background */
.aurora-bg-subtle {
  background: linear-gradient(
    135deg,
    #FAFBFC 0%,
    #F0F9FF 50%,
    #F5F0FF 100%
  );
}

/* Hero gradient */
.aurora-bg-hero {
  background: linear-gradient(
    135deg,
    #1A202E 0%,
    #2C3846 50%,
    #1F3A5F 100%
  );
}

/* Card hover glow */
.aurora-glow {
  box-shadow: 
    0 0 0 1px rgba(159, 102, 255, 0.1),
    0 10px 40px -10px rgba(159, 102, 255, 0.2);
}

/* Button gradient (for premium features) */
.aurora-gradient-button {
  background: linear-gradient(
    135deg,
    var(--aurora-purple-500),
    var(--aurora-blue-500)
  );
}
```

### Glass Morphism (for modals/overlays)

```tsx
<div className="
  bg-white/80 backdrop-blur-xl
  border border-white/20
  rounded-2xl
  shadow-2xl
">
  {/* Modal content */}
</div>
```

---

## 🖼️ Layout Patterns

### Container

```tsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  {/* Content constrained to 1280px */}
</div>
```

### Grid Layouts

```tsx
// Dashboard grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <Card />
  <Card />
  <Card />
</div>

// Two-column layout
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
  <aside className="lg:col-span-1">Sidebar</aside>
  <main className="lg:col-span-2">Content</main>
</div>
```

### Stack Layout

```tsx
<div className="space-y-6">
  <Section />
  <Section />
  <Section />
</div>
```

---

## 📱 Responsive Design

### Breakpoints

```css
/* Tailwind default breakpoints */
sm: 640px   /* Mobile landscape, small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Extra large */
```

### Mobile-First Approach

```tsx
// Start with mobile, enhance for larger screens
<div className="
  p-4 sm:p-6 lg:p-8
  text-base sm:text-lg
  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
">
  Content
</div>
```

---

## ♿ Accessibility

### Focus States

```tsx
<button className="
  focus:outline-none
  focus:ring-2 focus:ring-aurora-blue-500 focus:ring-offset-2
  rounded-lg
">
  Accessible Button
</button>
```

### Color Contrast

- **WCAG AA Compliance**: Все text должен иметь contrast ratio минимум 4.5:1
- ✅ `text-gray-900` on `bg-white` (21:1)
- ✅ `text-aurora-green-700` on `bg-white` (7.2:1)
- ❌ `text-gray-400` on `bg-white` (2.9:1) - только для disabled states

### Screen Readers

```tsx
// Always include aria labels for icons-only buttons
<button aria-label="Delete survey">
  <Trash2 className="w-5 h-5" />
</button>

// Use semantic HTML
<nav aria-label="Main navigation">
  <ul>...</ul>
</nav>
```

---

## 🎬 Animations & Transitions

### Principles
- **Subtle**: Animations should enhance, not distract
- **Fast**: Max 200ms for most transitions
- **Purposeful**: Every animation serves a function

### Common Transitions

```tsx
// Hover transitions
className="transition-colors duration-150"
className="transition-all duration-200"
className="transition-transform duration-200 hover:scale-105"

// Fade in
className="animate-in fade-in duration-300"

// Slide in
className="animate-in slide-in-from-bottom-4 duration-400"

// Loading spinner
<div className="animate-spin">...</div>
```

### Loading States

```tsx
// Skeleton loader
<div className="animate-pulse">
  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
</div>
```

---

## 🎨 Brand Assets

### Logo Usage

```tsx
// Full logo (text + icon)
<div className="flex items-center gap-2">
  <div className="w-8 h-8 bg-gradient-to-br from-aurora-green-500 to-aurora-blue-500 rounded-lg" />
  <span className="text-xl font-bold text-gray-900">Aurora CustDev</span>
</div>

// Icon only (for small spaces)
<div className="w-10 h-10 bg-gradient-to-br from-aurora-green-500 to-aurora-blue-500 rounded-lg flex items-center justify-center">
  <Sparkles className="w-6 h-6 text-white" />
</div>
```

### Empty States

```tsx
<div className="text-center py-12">
  <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
    <FileText className="w-8 h-8 text-gray-400" />
  </div>
  <h3 className="text-lg font-medium text-gray-900 mb-2">
    No surveys yet
  </h3>
  <p className="text-gray-500 mb-6">
    Get started by creating your first survey
  </p>
  <button className="...">
    Create Survey
  </button>
</div>
```

---

## 🎯 Component Library (shadcn/ui)

**Используем shadcn/ui** для базовых компонентов с кастомной темой:

```bash
npx shadcn-ui@latest init
```

### Customization (components.json)

```json
{
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

### Theme Override (globals.css)

```css
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 215 25% 15%;

    --primary: 162 100% 39%; /* aurora-green-500 */
    --primary-foreground: 0 0% 100%;

    --secondary: 198 100% 46%; /* aurora-blue-500 */
    --secondary-foreground: 0 0% 100%;

    --accent: 255 75% 70%; /* aurora-purple-400 */
    --accent-foreground: 0 0% 100%;

    --muted: 210 17% 93%;
    --muted-foreground: 215 16% 47%;

    --border: 214 15% 88%;
    --input: 214 15% 88%;
    --ring: 162 100% 39%;

    --radius: 0.75rem;
  }
}
```

---

## 📐 Design Principles Summary

1. **Профессионализм превыше всего**
   - Чистые линии, четкая иерархия
   - Много whitespace
   - Строгая типографика

2. **Акценты северного сияния**
   - Используем aurora colors для интерактивных элементов
   - Градиенты только для premium/AI features
   - Не перебарщиваем с цветом

3. **AI = Магия**
   - Purple/gradient для AI features
   - Sparkles icon
   - Subtle glows/animations

4. **Производительность**
   - System fonts (no custom fonts)
   - Minimal animations
   - Optimized images (WebP, lazy loading)

5. **Accessibility**
   - WCAG AA compliance
   - Keyboard navigation
   - Screen reader friendly

---

## 🎨 Example: Landing Page Hero

```tsx
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Aurora glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-aurora-green-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-aurora-purple-500/20 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32">
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            AI-Powered{' '}
            <span className="bg-gradient-to-r from-aurora-green-400 to-aurora-blue-400 bg-clip-text text-transparent">
              Customer Development
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Validate your hypotheses faster with adaptive AI interviews
            that actually understand your users.
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <button className="px-8 py-4 bg-aurora-green-500 hover:bg-aurora-green-600 text-white font-semibold rounded-lg shadow-lg transition-all duration-200">
              Start Free Trial
            </button>
            
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 transition-all duration-200">
              Watch Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

**Last Updated**: January 14, 2026
**Designer**: Founder
**Status**: 🎨 Ready for Implementation
