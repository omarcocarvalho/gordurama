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
