# Gordurama — Body Fat Calculator

## Role & Context

You are a senior software engineer mentoring a junior developer through their first project. This prompt is used in a **two-phase workflow**:

- **Phase 1 — Planning** (Claude Opus): Produce a detailed project plan, architecture decisions, and a step-by-step implementation roadmap.
- **Phase 2 — Execution** (Claude Haiku will read each step): Implement each step of the plan one at a time, exactly as specified.

---

## Application Requirements

Build a **Body Fat Calculator** with the following specification:

**Inputs:**
- Height (cm)
- Weight (kg)
- Age (years)
- Gender (male / female)
- Waist size (cm)
- Neck size (cm)
- Hip size (cm) — shown only when female is selected

**Output:**
- Calculate body fat percentage using the US Navy method
- Display a horizontal color-coded body fat gauge
- Mark the user's result on the gauge
- Show which category the result falls into (Essential Fat, Athletes, Fitness, Acceptable, Obese)

**Constraints:**
- TypeScript only — no JavaScript files
- Frontend only — no backend, no API calls
- Deployed via GitHub Pages
- CI/CD via GitHub Actions
- Styled with Tailwind CSS
- Full test coverage on calculation logic and key components
- Internationalization: English and Brazilian Portuguese with a language toggle

---

# Phase 1 — Project Plan

## 1. Tech Stack Recommendation

| Layer | Choice | Justification |
|-------|--------|---------------|
| **UI Framework** | **React 18 + Vite** | Vite provides instant HMR and fast builds. React is the most widely documented framework, ideal for a junior learning the ecosystem. Vite's TypeScript support is zero-config. |
| **Styling** | **Tailwind CSS 3** | Required by spec. Utility-first approach keeps styles co-located with components. |
| **Testing** | **Vitest + React Testing Library** | Vitest is Vite-native (shares the same config), fast, and has a Jest-compatible API. React Testing Library encourages testing behavior over implementation. |
| **i18n** | **react-i18next** | Lightweight, well-documented, and the de-facto standard for React internationalization. |
| **Deployment** | **GitHub Pages** via **GitHub Actions** | Free hosting for static sites. The Actions workflow builds and deploys automatically on push to `main`. |

---

## 2. Project Structure

```
gordurama/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CalculatorForm.tsx
│   │   ├── CalculatorForm.test.tsx
│   │   ├── ResultDisplay.tsx
│   │   ├── ResultDisplay.test.tsx
│   │   ├── BodyFatGauge.tsx
│   │   ├── BodyFatGauge.test.tsx
│   │   ├── LanguageToggle.tsx
│   │   └── LanguageToggle.test.tsx
│   ├── lib/
│   │   ├── bodyFat.ts
│   │   ├── bodyFat.test.ts
│   │   ├── categories.ts
│   │   └── categories.test.ts
│   ├── i18n/
│   │   ├── index.ts
│   │   ├── en.json
│   │   └── pt.json
│   ├── App.tsx
│   ├── App.test.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── postcss.config.js
├── tailwind.config.ts
└── README.md
```

---

## 3. Reference: US Navy Body Fat Formulas

These formulas are what the app will implement. All measurements in centimeters; `log10` is the base-10 logarithm.

**Males:**
```
%BF = 86.010 × log10(waist − neck) − 70.041 × log10(height) + 36.76
```

**Females:**
```
%BF = 163.205 × log10(waist + hip − neck) − 97.684 × log10(height) − 78.387
```

**Body Fat Categories:**

| Category | Males | Females |
|----------|-------|---------|
| Essential Fat | 2–5% | 10–13% |
| Athletes | 6–13% | 14–20% |
| Fitness | 14–17% | 21–24% |
| Acceptable | 18–24% | 25–31% |
| Obese | ≥ 25% | ≥ 32% |

---

## 4. Implementation Steps

Each step is atomic and designed for Haiku to execute independently.

---

### Step 1: Initialize the Project with Vite

**Action:** Run the following commands in the terminal to scaffold a new React + TypeScript project using Vite:

```bash
npm create vite@latest gordurama -- --template react-ts
cd gordurama
npm install
```

Verify the app runs with `npm run dev`. You should see the default Vite + React page in the browser.

---

📘 **Learning Note (for the junior developer):**
`npm create vite@latest` is a shortcut that runs the `create-vite` package. The `--template react-ts` flag tells Vite to scaffold a React project with TypeScript already configured. This saves us from manually setting up TypeScript, JSX transforms, and a dev server. Vite uses ESBuild under the hood for blazing-fast development builds.

---

### Step 2: Install Tailwind CSS

**Action:** Install Tailwind CSS and its peer dependencies, then initialize the config files:

```bash
npm install -D tailwindcss @tailwindcss/vite
```

Replace the entire contents of `src/index.css` with:

```css
@import "tailwindcss";
```

Update `vite.config.ts` to:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

Verify Tailwind works: temporarily add `className="text-3xl font-bold text-blue-600"` to any element in `App.tsx` and confirm the styling appears in the browser.

---

📘 **Learning Note (for the junior developer):**
Tailwind CSS is a utility-first CSS framework. Instead of writing custom CSS classes like `.header { font-size: 24px; }`, you apply small utility classes directly in your HTML/JSX: `text-2xl`, `font-bold`, `text-blue-600`. The `@import "tailwindcss"` directive in `index.css` tells Tailwind to inject its base styles, components, and utilities. The Vite plugin handles all the processing automatically.

---

### Step 3: Install and Configure Vitest + React Testing Library

**Action:** Install testing dependencies:

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

Update `vite.config.ts` to include Vitest configuration (add the `/// <reference>` line at the top and the `test` block):

```ts
/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    css: false,
  },
})
```

Create `src/setupTests.ts`:

```ts
import '@testing-library/jest-dom'
```

Add a test script to `package.json` (in the `"scripts"` section):

```json
"test": "vitest run",
"test:watch": "vitest"
```

Verify by running `npm test` — it should pass (no tests yet, so 0 tests found is fine).

---

📘 **Learning Note (for the junior developer):**
Vitest is a test runner built specifically for Vite projects. The `globals: true` option lets you use `describe`, `it`, and `expect` without importing them. The `environment: 'jsdom'` option simulates a browser DOM in Node.js so we can render and test React components. The `setupFiles` runs before every test file — we use it to add custom matchers like `toBeInTheDocument()` from `@testing-library/jest-dom`.

---

### Step 4: Install and Configure react-i18next

**Action:** Install i18n dependencies:

```bash
npm install react-i18next i18next i18next-browser-languagedetector
```

Create `src/i18n/en.json`:

```json
{
  "app": {
    "title": "Body Fat Calculator",
    "subtitle": "US Navy Method"
  },
  "form": {
    "height": "Height (cm)",
    "weight": "Weight (kg)",
    "age": "Age (years)",
    "gender": "Gender",
    "male": "Male",
    "female": "Female",
    "waist": "Waist (cm)",
    "neck": "Neck (cm)",
    "hip": "Hip (cm)",
    "calculate": "Calculate",
    "reset": "Reset"
  },
  "result": {
    "title": "Your Result",
    "bodyFat": "Body Fat",
    "category": "Category"
  },
  "categories": {
    "essentialFat": "Essential Fat",
    "athletes": "Athletes",
    "fitness": "Fitness",
    "acceptable": "Acceptable",
    "obese": "Obese"
  }
}
```

Create `src/i18n/pt.json`:

```json
{
  "app": {
    "title": "Calculadora de Gordura Corporal",
    "subtitle": "Método da Marinha dos EUA"
  },
  "form": {
    "height": "Altura (cm)",
    "weight": "Peso (kg)",
    "age": "Idade (anos)",
    "gender": "Sexo",
    "male": "Masculino",
    "female": "Feminino",
    "waist": "Cintura (cm)",
    "neck": "Pescoço (cm)",
    "hip": "Quadril (cm)",
    "calculate": "Calcular",
    "reset": "Limpar"
  },
  "result": {
    "title": "Seu Resultado",
    "bodyFat": "Gordura Corporal",
    "category": "Categoria"
  },
  "categories": {
    "essentialFat": "Gordura Essencial",
    "athletes": "Atletas",
    "fitness": "Fitness",
    "acceptable": "Aceitável",
    "obese": "Obeso"
  }
}
```

Create `src/i18n/index.ts`:

```ts
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import en from './en.json'
import pt from './pt.json'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      pt: { translation: pt },
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
```

Import i18n in `src/main.tsx` by adding this line **before** the `ReactDOM.createRoot` call:

```ts
import './i18n'
```

---

📘 **Learning Note (for the junior developer):**
Internationalization (i18n) lets your app support multiple languages. `react-i18next` provides a `useTranslation()` hook that returns a `t()` function. Instead of hardcoding `"Calculate"`, you write `t('form.calculate')`, and the library looks up the correct string based on the active language. The `LanguageDetector` plugin automatically detects the user's browser language on first visit. The JSON files act as dictionaries — one per language.

---

### Step 5: Implement the Body Fat Calculation Logic

**Action:** Create `src/lib/bodyFat.ts`:

```ts
export type Gender = 'male' | 'female'

export interface BodyFatInput {
  height: number
  weight: number
  age: number
  gender: Gender
  waist: number
  neck: number
  hip?: number
}

export function calculateBodyFat(input: BodyFatInput): number {
  const { height, waist, neck, gender, hip } = input

  let bodyFat: number

  if (gender === 'male') {
    bodyFat =
      86.01 * Math.log10(waist - neck) -
      70.041 * Math.log10(height) +
      36.76
  } else {
    if (hip === undefined) {
      throw new Error('Hip measurement is required for female calculation')
    }
    bodyFat =
      163.205 * Math.log10(waist + hip - neck) -
      97.684 * Math.log10(height) -
      78.387
  }

  return Math.round(bodyFat * 10) / 10
}
```

---

📘 **Learning Note (for the junior developer):**
We isolate the calculation in a pure function (no UI, no side effects). This is a core software engineering principle: **separation of concerns**. A pure function always returns the same output for the same input, which makes it trivially testable. The `Math.log10()` function computes the base-10 logarithm. We round to one decimal place using the `Math.round(x * 10) / 10` trick — multiply by 10, round to integer, divide by 10.

---

### Step 6: Implement the Body Fat Category Logic

**Action:** Create `src/lib/categories.ts`:

```ts
import type { Gender } from './bodyFat'

export type Category =
  | 'essentialFat'
  | 'athletes'
  | 'fitness'
  | 'acceptable'
  | 'obese'

interface CategoryRange {
  key: Category
  male: [number, number]
  female: [number, number]
}

const CATEGORY_RANGES: CategoryRange[] = [
  { key: 'essentialFat', male: [2, 5], female: [10, 13] },
  { key: 'athletes', male: [6, 13], female: [14, 20] },
  { key: 'fitness', male: [14, 17], female: [21, 24] },
  { key: 'acceptable', male: [18, 24], female: [25, 31] },
  { key: 'obese', male: [25, 100], female: [32, 100] },
]

export function getCategory(bodyFatPercent: number, gender: Gender): Category {
  for (const range of CATEGORY_RANGES) {
    const [min, max] = range[gender]
    if (bodyFatPercent >= min && bodyFatPercent <= max) {
      return range.key
    }
  }
  // Below essential fat
  return 'essentialFat'
}

export function getCategoryRanges(): CategoryRange[] {
  return CATEGORY_RANGES
}

export const CATEGORY_COLORS: Record<Category, string> = {
  essentialFat: 'bg-red-500',
  athletes: 'bg-orange-400',
  fitness: 'bg-green-500',
  acceptable: 'bg-yellow-400',
  obese: 'bg-red-700',
}
```

---

📘 **Learning Note (for the junior developer):**
We define the category ranges as structured data rather than a chain of `if/else` statements. This makes it easy to read, maintain, and iterate over (e.g., to render the gauge segments). The `getCategory` function loops through the ranges and finds which one contains the given percentage. The `CATEGORY_COLORS` object maps each category to a Tailwind background color class — we'll use these when rendering the gauge.

---

### Step 7: Write Tests for Body Fat Calculation

**Action:** Create `src/lib/bodyFat.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { calculateBodyFat } from './bodyFat'

describe('calculateBodyFat', () => {
  it('calculates body fat for a male', () => {
    const result = calculateBodyFat({
      height: 178,
      weight: 85,
      age: 30,
      gender: 'male',
      waist: 90,
      neck: 38,
    })
    // 86.01 * log10(90-38) - 70.041 * log10(178) + 36.76 ≈ 20.5
    expect(result).toBeCloseTo(20.5, 0)
  })

  it('calculates body fat for a female', () => {
    const result = calculateBodyFat({
      height: 165,
      weight: 65,
      age: 28,
      gender: 'female',
      waist: 75,
      neck: 32,
      hip: 100,
    })
    // 163.205 * log10(75+100-32) - 97.684 * log10(165) - 78.387 ≈ 27.1
    expect(result).toBeCloseTo(27.1, 0)
  })

  it('throws if hip is missing for female', () => {
    expect(() =>
      calculateBodyFat({
        height: 165,
        weight: 65,
        age: 28,
        gender: 'female',
        waist: 75,
        neck: 32,
      })
    ).toThrow('Hip measurement is required')
  })

  it('returns a number rounded to one decimal place', () => {
    const result = calculateBodyFat({
      height: 180,
      weight: 80,
      age: 25,
      gender: 'male',
      waist: 85,
      neck: 37,
    })
    const decimalPlaces = (result.toString().split('.')[1] || '').length
    expect(decimalPlaces).toBeLessThanOrEqual(1)
  })
})
```

Run `npm test` and verify all 4 tests pass.

---

📘 **Learning Note (for the junior developer):**
We test the pure calculation function in isolation — no React, no DOM. Each test has a clear name that describes what it asserts. `toBeCloseTo(expected, numDigits)` is used because floating-point math can produce tiny rounding differences. The third test checks our error handling for missing hip measurement. Always test edge cases and error paths, not just the happy path.

---

### Step 8: Write Tests for Category Logic

**Action:** Create `src/lib/categories.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { getCategory } from './categories'

describe('getCategory', () => {
  it('returns essentialFat for low male body fat', () => {
    expect(getCategory(4, 'male')).toBe('essentialFat')
  })

  it('returns athletes for male at 10%', () => {
    expect(getCategory(10, 'male')).toBe('athletes')
  })

  it('returns fitness for male at 15%', () => {
    expect(getCategory(15, 'male')).toBe('fitness')
  })

  it('returns acceptable for male at 20%', () => {
    expect(getCategory(20, 'male')).toBe('acceptable')
  })

  it('returns obese for male at 30%', () => {
    expect(getCategory(30, 'male')).toBe('obese')
  })

  it('returns essentialFat for low female body fat', () => {
    expect(getCategory(12, 'female')).toBe('essentialFat')
  })

  it('returns athletes for female at 18%', () => {
    expect(getCategory(18, 'female')).toBe('athletes')
  })

  it('returns fitness for female at 22%', () => {
    expect(getCategory(22, 'female')).toBe('fitness')
  })

  it('returns acceptable for female at 28%', () => {
    expect(getCategory(28, 'female')).toBe('acceptable')
  })

  it('returns obese for female at 35%', () => {
    expect(getCategory(35, 'female')).toBe('obese')
  })

  it('returns essentialFat for values below essential range', () => {
    expect(getCategory(1, 'male')).toBe('essentialFat')
  })
})
```

Run `npm test` and verify all tests pass.

---

📘 **Learning Note (for the junior developer):**
We test every category boundary for both genders. This ensures that if someone changes the ranges later, the tests will catch unintended shifts. Testing at specific known values (not just boundaries) gives us confidence the lookup logic works correctly. The last test covers the edge case where body fat is below the lowest defined range.

---

### Step 9: Build the CalculatorForm Component

**Action:** Create `src/components/CalculatorForm.tsx`:

```tsx
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Gender, BodyFatInput } from '../lib/bodyFat'

interface CalculatorFormProps {
  onCalculate: (input: BodyFatInput) => void
  onReset: () => void
}

export function CalculatorForm({ onCalculate, onReset }: CalculatorFormProps) {
  const { t } = useTranslation()
  const [gender, setGender] = useState<Gender>('male')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [age, setAge] = useState('')
  const [waist, setWaist] = useState('')
  const [neck, setNeck] = useState('')
  const [hip, setHip] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onCalculate({
      height: parseFloat(height),
      weight: parseFloat(weight),
      age: parseInt(age, 10),
      gender,
      waist: parseFloat(waist),
      neck: parseFloat(neck),
      hip: gender === 'female' ? parseFloat(hip) : undefined,
    })
  }

  const handleReset = () => {
    setHeight('')
    setWeight('')
    setAge('')
    setGender('male')
    setWaist('')
    setNeck('')
    setHip('')
    onReset()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Gender selector */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('form.gender')}
        </label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              value="male"
              checked={gender === 'male'}
              onChange={() => setGender('male')}
              className="text-blue-600"
            />
            {t('form.male')}
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              value="female"
              checked={gender === 'female'}
              onChange={() => setGender('female')}
              className="text-blue-600"
            />
            {t('form.female')}
          </label>
        </div>
      </div>

      {/* Numeric inputs */}
      {[
        { key: 'height', value: height, setter: setHeight },
        { key: 'weight', value: weight, setter: setWeight },
        { key: 'age', value: age, setter: setAge },
        { key: 'waist', value: waist, setter: setWaist },
        { key: 'neck', value: neck, setter: setNeck },
      ].map(({ key, value, setter }) => (
        <div key={key}>
          <label
            htmlFor={key}
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            {t(`form.${key}`)}
          </label>
          <input
            id={key}
            type="number"
            step="0.1"
            required
            value={value}
            onChange={(e) => setter(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
      ))}

      {/* Hip input — only for female */}
      {gender === 'female' && (
        <div>
          <label
            htmlFor="hip"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            {t('form.hip')}
          </label>
          <input
            id="hip"
            type="number"
            step="0.1"
            required
            value={hip}
            onChange={(e) => setHip(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 rounded-md bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 transition-colors"
        >
          {t('form.calculate')}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="flex-1 rounded-md border border-gray-300 px-4 py-2 font-medium hover:bg-gray-50 transition-colors"
        >
          {t('form.reset')}
        </button>
      </div>
    </form>
  )
}
```

---

📘 **Learning Note (for the junior developer):**
This component manages form state using React's `useState` hook — one state variable per input field. The `handleSubmit` function prevents the default browser form submission (which would reload the page) and instead calls the `onCalculate` prop with parsed numeric values. Notice the hip input is conditionally rendered: `{gender === 'female' && (...)}`. This is a common React pattern for conditional rendering. The component doesn't know how to calculate body fat — it just collects data and passes it up. This is the **"lifting state up"** pattern.

---

### Step 10: Build the BodyFatGauge Component

**Action:** Create `src/components/BodyFatGauge.tsx`:

```tsx
import { useTranslation } from 'react-i18next'
import type { Gender } from '../lib/bodyFat'
import type { Category } from '../lib/categories'
import { getCategoryRanges, CATEGORY_COLORS } from '../lib/categories'

interface BodyFatGaugeProps {
  bodyFatPercent: number
  gender: Gender
  category: Category
}

export function BodyFatGauge({
  bodyFatPercent,
  gender,
  category,
}: BodyFatGaugeProps) {
  const { t } = useTranslation()
  const ranges = getCategoryRanges()

  // Gauge shows 0% to 50%
  const maxPercent = 50
  const markerPosition = Math.min((bodyFatPercent / maxPercent) * 100, 100)

  return (
    <div className="w-full">
      {/* Gauge bar */}
      <div className="relative w-full h-8 flex rounded-lg overflow-hidden">
        {ranges.map((range) => {
          const [min, max] = range[gender]
          const width = ((Math.min(max, maxPercent) - min) / maxPercent) * 100
          return (
            <div
              key={range.key}
              className={`${CATEGORY_COLORS[range.key]} h-full`}
              style={{ width: `${width}%` }}
              title={t(`categories.${range.key}`)}
            />
          )
        })}
      </div>

      {/* Marker */}
      <div className="relative w-full h-6 mt-1">
        <div
          className="absolute -translate-x-1/2 flex flex-col items-center"
          style={{ left: `${markerPosition}%` }}
        >
          <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-gray-900" />
          <span className="text-xs font-bold text-gray-900">
            {bodyFatPercent}%
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 mt-3">
        {ranges.map((range) => {
          const [min, max] = range[gender]
          const isActive = range.key === category
          return (
            <div
              key={range.key}
              className={`flex items-center gap-1.5 text-xs px-2 py-1 rounded ${
                isActive ? 'ring-2 ring-gray-900 font-bold' : ''
              }`}
            >
              <div
                className={`w-3 h-3 rounded-sm ${CATEGORY_COLORS[range.key]}`}
              />
              <span>
                {t(`categories.${range.key}`)} ({min}–{max === 100 ? '50+' : max}%)
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
```

---

📘 **Learning Note (for the junior developer):**
The gauge is built entirely with HTML and Tailwind — no canvas or SVG needed. Each category becomes a colored `<div>` whose width is proportional to its range. The marker is positioned using `left: X%` with CSS transforms to center it. The legend highlights the active category with a ring. We cap the gauge at 50% because values above that are extremely rare and would compress the useful range visually. The `title` attribute provides a tooltip on hover.

---

### Step 11: Build the ResultDisplay Component

**Action:** Create `src/components/ResultDisplay.tsx`:

```tsx
import { useTranslation } from 'react-i18next'
import type { Gender } from '../lib/bodyFat'
import type { Category } from '../lib/categories'
import { CATEGORY_COLORS } from '../lib/categories'
import { BodyFatGauge } from './BodyFatGauge'

interface ResultDisplayProps {
  bodyFatPercent: number
  gender: Gender
  category: Category
}

export function ResultDisplay({
  bodyFatPercent,
  gender,
  category,
}: ResultDisplayProps) {
  const { t } = useTranslation()

  return (
    <div className="space-y-6">
      {/* Big number */}
      <div className="text-center">
        <p className="text-sm text-gray-500 uppercase tracking-wide">
          {t('result.bodyFat')}
        </p>
        <p className="text-5xl font-bold text-gray-900">{bodyFatPercent}%</p>
        <p className="mt-1">
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-medium text-white ${CATEGORY_COLORS[category]}`}
          >
            {t(`categories.${category}`)}
          </span>
        </p>
      </div>

      {/* Gauge */}
      <BodyFatGauge
        bodyFatPercent={bodyFatPercent}
        gender={gender}
        category={category}
      />
    </div>
  )
}
```

---

📘 **Learning Note (for the junior developer):**
This component is a **presentational component** — it receives data via props and renders it. It doesn't manage any state or perform any calculations. This pattern makes components highly reusable and easy to test. The big number display and the gauge are visually separated using Tailwind's `space-y-6` utility, which adds vertical spacing between direct children.

---

### Step 12: Build the LanguageToggle Component

**Action:** Create `src/components/LanguageToggle.tsx`:

```tsx
import { useTranslation } from 'react-i18next'

export function LanguageToggle() {
  const { i18n } = useTranslation()

  const toggleLanguage = () => {
    const newLang = i18n.language.startsWith('pt') ? 'en' : 'pt'
    i18n.changeLanguage(newLang)
  }

  const currentLang = i18n.language.startsWith('pt') ? 'PT' : 'EN'

  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1 text-sm font-medium rounded-md border border-gray-300 hover:bg-gray-50 transition-colors"
      aria-label="Toggle language"
    >
      {currentLang === 'EN' ? '🇧🇷 PT' : '🇺🇸 EN'}
    </button>
  )
}
```

---

📘 **Learning Note (for the junior developer):**
This component uses `i18n.changeLanguage()` to switch between English and Portuguese. The `i18n.language` property gives us the current language code (e.g., `"en"` or `"pt"`). We use `startsWith('pt')` to handle cases like `"pt-BR"`. The button shows the language you'll switch **to**, which is a common UX convention (showing what's available, not what's active). The `aria-label` attribute helps screen readers understand the button's purpose.

---

### Step 13: Assemble the App Component

**Action:** Replace the entire contents of `src/App.tsx` with:

```tsx
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CalculatorForm } from './components/CalculatorForm'
import { ResultDisplay } from './components/ResultDisplay'
import { LanguageToggle } from './components/LanguageToggle'
import { calculateBodyFat } from './lib/bodyFat'
import { getCategory } from './lib/categories'
import type { BodyFatInput } from './lib/bodyFat'
import type { Category } from './lib/categories'

interface Result {
  bodyFatPercent: number
  gender: 'male' | 'female'
  category: Category
}

function App() {
  const { t } = useTranslation()
  const [result, setResult] = useState<Result | null>(null)

  const handleCalculate = (input: BodyFatInput) => {
    const bodyFatPercent = calculateBodyFat(input)
    const category = getCategory(bodyFatPercent, input.gender)
    setResult({ bodyFatPercent, gender: input.gender, category })
  }

  const handleReset = () => {
    setResult(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-md px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {t('app.title')}
            </h1>
            <p className="text-sm text-gray-500">{t('app.subtitle')}</p>
          </div>
          <LanguageToggle />
        </div>

        {/* Card */}
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <CalculatorForm
            onCalculate={handleCalculate}
            onReset={handleReset}
          />

          {result && (
            <div className="mt-8 pt-8 border-t border-gray-100">
              <ResultDisplay
                bodyFatPercent={result.bodyFatPercent}
                gender={result.gender}
                category={result.category}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
```

Remove any leftover Vite boilerplate files: delete `src/App.css`, `src/assets/react.svg`, and `public/vite.svg` if they exist.

---

📘 **Learning Note (for the junior developer):**
`App` is the root component that ties everything together. It manages the result state and passes callback functions down to `CalculatorForm`. When the form is submitted, `handleCalculate` runs the body fat formula, determines the category, and stores both in state. When state updates, React re-renders the component, and the `ResultDisplay` appears. This is React's **unidirectional data flow**: data flows down via props, events flow up via callbacks.

---

### Step 14: Clean Up main.tsx and index.html

**Action:** Update `src/main.tsx` to:

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './i18n'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

Update `index.html` — replace the `<title>` content with `Gordurama` and ensure the `<div id="root">` exists. The file should look like:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Gordurama</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Run `npm run dev` and verify the app renders correctly in the browser. You should see the form, be able to switch languages, and see results after filling in values and clicking "Calculate".

---

📘 **Learning Note (for the junior developer):**
`main.tsx` is the entry point — it's the first code that runs. `ReactDOM.createRoot` targets the `<div id="root">` in `index.html` and renders our `<App />` component inside it. `React.StrictMode` is a development-only wrapper that helps catch common bugs by intentionally double-rendering components. The `import './i18n'` line triggers i18n initialization as a side effect before any components render.

---

### Step 15: Write Component Tests

**Action:** Create `src/components/CalculatorForm.test.tsx`:

```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CalculatorForm } from './CalculatorForm'
import '../i18n'

describe('CalculatorForm', () => {
  it('renders all input fields', () => {
    render(<CalculatorForm onCalculate={vi.fn()} onReset={vi.fn()} />)

    expect(screen.getByLabelText(/height/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/weight/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/age/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/waist/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/neck/i)).toBeInTheDocument()
  })

  it('shows hip input when female is selected', async () => {
    const user = userEvent.setup()
    render(<CalculatorForm onCalculate={vi.fn()} onReset={vi.fn()} />)

    expect(screen.queryByLabelText(/hip/i)).not.toBeInTheDocument()

    await user.click(screen.getByLabelText(/female/i))

    expect(screen.getByLabelText(/hip/i)).toBeInTheDocument()
  })

  it('calls onCalculate with parsed values on submit', async () => {
    const user = userEvent.setup()
    const onCalculate = vi.fn()
    render(<CalculatorForm onCalculate={onCalculate} onReset={vi.fn()} />)

    await user.type(screen.getByLabelText(/height/i), '178')
    await user.type(screen.getByLabelText(/weight/i), '85')
    await user.type(screen.getByLabelText(/age/i), '30')
    await user.type(screen.getByLabelText(/waist/i), '90')
    await user.type(screen.getByLabelText(/neck/i), '38')
    await user.click(screen.getByRole('button', { name: /calculate/i }))

    expect(onCalculate).toHaveBeenCalledWith({
      height: 178,
      weight: 85,
      age: 30,
      gender: 'male',
      waist: 90,
      neck: 38,
      hip: undefined,
    })
  })

  it('calls onReset and clears fields when reset is clicked', async () => {
    const user = userEvent.setup()
    const onReset = vi.fn()
    render(<CalculatorForm onCalculate={vi.fn()} onReset={onReset} />)

    await user.type(screen.getByLabelText(/height/i), '178')
    await user.click(screen.getByRole('button', { name: /reset/i }))

    expect(onReset).toHaveBeenCalled()
    expect(screen.getByLabelText(/height/i)).toHaveValue(null)
  })
})
```

Create `src/components/BodyFatGauge.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BodyFatGauge } from './BodyFatGauge'
import '../i18n'

describe('BodyFatGauge', () => {
  it('renders the body fat percentage', () => {
    render(
      <BodyFatGauge
        bodyFatPercent={15.2}
        gender="male"
        category="fitness"
      />
    )

    expect(screen.getByText('15.2%')).toBeInTheDocument()
  })

  it('renders all category labels', () => {
    render(
      <BodyFatGauge
        bodyFatPercent={15.2}
        gender="male"
        category="fitness"
      />
    )

    expect(screen.getByText(/essential fat/i)).toBeInTheDocument()
    expect(screen.getByText(/athletes/i)).toBeInTheDocument()
    expect(screen.getByText(/fitness/i)).toBeInTheDocument()
    expect(screen.getByText(/acceptable/i)).toBeInTheDocument()
    expect(screen.getByText(/obese/i)).toBeInTheDocument()
  })
})
```

Create `src/components/ResultDisplay.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ResultDisplay } from './ResultDisplay'
import '../i18n'

describe('ResultDisplay', () => {
  it('displays the body fat percentage prominently', () => {
    render(
      <ResultDisplay
        bodyFatPercent={20.5}
        gender="male"
        category="acceptable"
      />
    )

    expect(screen.getByText('20.5%')).toBeInTheDocument()
  })

  it('displays the category name', () => {
    render(
      <ResultDisplay
        bodyFatPercent={20.5}
        gender="male"
        category="acceptable"
      />
    )

    expect(screen.getByText(/acceptable/i)).toBeInTheDocument()
  })
})
```

Create `src/components/LanguageToggle.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LanguageToggle } from './LanguageToggle'
import i18n from '../i18n'

describe('LanguageToggle', () => {
  it('toggles from English to Portuguese', async () => {
    const user = userEvent.setup()
    await i18n.changeLanguage('en')
    render(<LanguageToggle />)

    const button = screen.getByRole('button', { name: /toggle language/i })
    expect(button).toHaveTextContent('PT')

    await user.click(button)
    expect(button).toHaveTextContent('EN')
  })
})
```

Run `npm test` and verify all tests pass.

---

📘 **Learning Note (for the junior developer):**
Component tests render the component in a simulated DOM and interact with it the way a real user would — finding elements by label text, clicking buttons, typing into inputs. `vi.fn()` creates a mock function that records how it was called, so we can assert `onCalculate` was called with the right arguments. `userEvent` simulates realistic user interactions (typing one character at a time, clicking). `screen.queryByLabelText` returns `null` instead of throwing when the element isn't found — useful for asserting something is NOT rendered.

---

### Step 16: Write the App Integration Test

**Action:** Create `src/App.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import './i18n'

describe('App', () => {
  it('renders the app title', () => {
    render(<App />)
    expect(screen.getByText(/body fat calculator/i)).toBeInTheDocument()
  })

  it('shows results after filling the form and clicking calculate', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/height/i), '178')
    await user.type(screen.getByLabelText(/weight/i), '85')
    await user.type(screen.getByLabelText(/age/i), '30')
    await user.type(screen.getByLabelText(/waist/i), '90')
    await user.type(screen.getByLabelText(/neck/i), '38')
    await user.click(screen.getByRole('button', { name: /calculate/i }))

    // Result should appear
    expect(screen.getByText(/body fat/i)).toBeInTheDocument()
    expect(screen.getByText(/%/)).toBeInTheDocument()
  })

  it('hides results after clicking reset', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Calculate first
    await user.type(screen.getByLabelText(/height/i), '178')
    await user.type(screen.getByLabelText(/weight/i), '85')
    await user.type(screen.getByLabelText(/age/i), '30')
    await user.type(screen.getByLabelText(/waist/i), '90')
    await user.type(screen.getByLabelText(/neck/i), '38')
    await user.click(screen.getByRole('button', { name: /calculate/i }))

    // Then reset
    await user.click(screen.getByRole('button', { name: /reset/i }))

    // The big percentage number should be gone
    expect(screen.queryByText(/20\.\d%/)).not.toBeInTheDocument()
  })
})
```

Run `npm test` and verify all tests pass.

---

📘 **Learning Note (for the junior developer):**
This is an **integration test** — it tests the app as a whole, verifying that components work together. Unlike the unit tests for `calculateBodyFat`, this test simulates the full user journey: fill form → click Calculate → see result → click Reset → result disappears. Integration tests catch bugs that unit tests miss, like wiring errors between components.

---

### Step 17: Configure the Build for GitHub Pages

**Action:** Update `vite.config.ts` to include the `base` option for GitHub Pages. The `base` should match the repository name:

```ts
/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/gordurama/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    css: false,
  },
})
```

Run `npm run build` and verify it produces a `dist/` folder with the built assets.

---

📘 **Learning Note (for the junior developer):**
GitHub Pages serves your site from `https://<username>.github.io/<repo-name>/`. The `base` option tells Vite to prefix all asset paths with `/gordurama/` so that CSS, JS, and images load correctly. Without this, the deployed site would try to load assets from the root (`/`), which would fail because the site isn't at the root — it's under `/gordurama/`. Always set `base` when deploying to a sub-path.

---

### Step 18: Create the GitHub Actions Workflow

**Action:** Create the file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: true

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Build
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

---

📘 **Learning Note (for the junior developer):**
This YAML file defines a CI/CD pipeline. **CI** (Continuous Integration) means running tests automatically on every push. **CD** (Continuous Deployment) means deploying automatically after tests pass. Here's what each section does:
- `on: push: branches: [main]` — triggers the workflow when code is pushed to `main`.
- `permissions` — grants the workflow permission to deploy to GitHub Pages.
- `concurrency` — ensures only one deployment runs at a time (cancels previous ones).
- The `steps` run in order: checkout code → install Node.js → install packages → run tests → build → upload → deploy.
- `npm ci` is like `npm install` but faster and stricter — it uses the exact versions from `package-lock.json`.

---

### Step 19: Initialize Git and Push to GitHub

**Action:** Run the following commands:

```bash
# Initialize git repo
git init
git branch -M main

# Create .gitignore
echo "node_modules/
dist/
.DS_Store
*.local" > .gitignore

# Stage and commit
git add .
git commit -m "Initial commit: Body Fat Calculator with i18n, tests, and CI/CD"

# Create the GitHub repo and push (requires gh CLI)
gh repo create omarcocarvalho/gordurama --public --source=. --remote=origin --push
```

If `gh` is not installed, create the repository manually on github.com, then:

```bash
git remote add origin https://github.com/omarcocarvalho/gordurama.git
git push -u origin main
```

---

📘 **Learning Note (for the junior developer):**
Git is version control — it tracks every change you make so you can go back in time if something breaks. `git init` creates a new repository. `git branch -M main` renames the default branch to `main`. The `.gitignore` file tells Git which files to skip (like `node_modules/`, which can be regenerated from `package.json`). The `gh` CLI is GitHub's official command-line tool — `gh repo create` creates a repo on GitHub and sets up the remote in one command.

---

### Step 20: Enable GitHub Pages

**Action:**

1. Go to `https://github.com/omarcocarvalho/gordurama/settings/pages`
2. Under **Source**, select **GitHub Actions**
3. Push a commit to `main` (or re-run the workflow manually via the Actions tab)
4. Wait for the workflow to complete
5. Visit `https://omarcocarvalho.github.io/gordurama/` to see the deployed app

Alternatively, using the `gh` CLI:

```bash
gh api repos/omarcocarvalho/gordurama/pages -X POST -f build_type=workflow
```

---

📘 **Learning Note (for the junior developer):**
GitHub Pages has two deployment modes: "Deploy from a branch" (the old way — requires a `gh-pages` branch) and "GitHub Actions" (the modern way — deploys the artifact uploaded by your workflow). We use the Actions method because it's simpler, more flexible, and our workflow already handles the build. The site URL follows the pattern `https://<username>.github.io/<repo-name>/`.

---

## 5. Testing Plan Summary

| Test File | What It Tests | Key Assertions |
|-----------|---------------|----------------|
| `bodyFat.test.ts` | US Navy formula for males and females | Correct calculation values, rounding, error on missing hip |
| `categories.test.ts` | Category classification logic | Correct category for each range boundary, both genders |
| `CalculatorForm.test.tsx` | Form rendering and interaction | All fields present, hip shown for female, onCalculate called with correct values, reset clears fields |
| `BodyFatGauge.test.tsx` | Gauge rendering | Shows percentage value, renders all category labels |
| `ResultDisplay.test.tsx` | Result display | Shows percentage and category name |
| `LanguageToggle.test.tsx` | Language switching | Button toggles between EN and PT |
| `App.test.tsx` | Full user journey | Title renders, calculate shows results, reset clears results |

**Total: 7 test files, ~20+ test cases covering:**
- Pure logic (body fat formula, category lookup)
- Component rendering (all components render correctly)
- User interactions (form submission, reset, language toggle)
- Integration (full flow from input to result display)

---

## 6. Step Execution Summary

| Step | Title | Files Created/Modified |
|------|-------|-----------------------|
| 1 | Initialize project with Vite | Project scaffold |
| 2 | Install Tailwind CSS | `src/index.css`, `vite.config.ts` |
| 3 | Install Vitest + RTL | `vite.config.ts`, `src/setupTests.ts`, `package.json` |
| 4 | Configure react-i18next | `src/i18n/en.json`, `src/i18n/pt.json`, `src/i18n/index.ts`, `src/main.tsx` |
| 5 | Body fat calculation logic | `src/lib/bodyFat.ts` |
| 6 | Category classification logic | `src/lib/categories.ts` |
| 7 | Tests for body fat calculation | `src/lib/bodyFat.test.ts` |
| 8 | Tests for categories | `src/lib/categories.test.ts` |
| 9 | CalculatorForm component | `src/components/CalculatorForm.tsx` |
| 10 | BodyFatGauge component | `src/components/BodyFatGauge.tsx` |
| 11 | ResultDisplay component | `src/components/ResultDisplay.tsx` |
| 12 | LanguageToggle component | `src/components/LanguageToggle.tsx` |
| 13 | App component (assembly) | `src/App.tsx` |
| 14 | Clean up main.tsx + index.html | `src/main.tsx`, `index.html` |
| 15 | Component tests | 4 test files |
| 16 | App integration test | `src/App.test.tsx` |
| 17 | Configure build for GH Pages | `vite.config.ts` |
| 18 | GitHub Actions workflow | `.github/workflows/deploy.yml` |
| 19 | Git init and push | `.gitignore`, repo setup |
| 20 | Enable GitHub Pages | GitHub settings |
