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
