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
