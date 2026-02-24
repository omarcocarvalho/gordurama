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
