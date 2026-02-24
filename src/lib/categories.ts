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
