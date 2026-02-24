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
    // 86.01 * log10(90-38) - 70.041 * log10(178) + 36.76 ≈ 26.7
    expect(result).toBeCloseTo(26.7, 0)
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
    // 163.205 * log10(75+100-32) - 97.684 * log10(165) - 78.387 ≈ 56.8
    expect(result).toBeCloseTo(56.8, 0)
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
