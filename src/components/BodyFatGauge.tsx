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
