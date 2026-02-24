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
