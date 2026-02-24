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

    const allPercentTexts = screen.getAllByText('20.5%')
    expect(allPercentTexts.length).toBeGreaterThan(0)
  })

  it('displays the category name', () => {
    render(
      <ResultDisplay
        bodyFatPercent={20.5}
        gender="male"
        category="acceptable"
      />
    )

    const categoryBadges = screen.getAllByText(/acceptable/i)
    expect(categoryBadges.length).toBeGreaterThan(0)
  })
})
