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
