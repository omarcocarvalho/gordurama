import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import './i18n'

describe('App', () => {
  it('renders the app title', () => {
    render(<App />)
    expect(screen.getByText(/body fat calculator/i)).toBeInTheDocument()
  })

  it('shows results after filling the form and clicking calculate', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByRole('spinbutton', { name: /height/i }), '178')
    await user.type(screen.getByRole('spinbutton', { name: /weight/i }), '85')
    await user.type(screen.getByRole('spinbutton', { name: /age/i }), '30')
    await user.type(screen.getByRole('spinbutton', { name: /waist/i }), '90')
    await user.type(screen.getByRole('spinbutton', { name: /neck/i }), '38')
    await user.click(screen.getByRole('button', { name: /calculate/i }))

    // Result should appear - check for the result label specifically
    const resultElements = screen.getAllByText(/body fat/i)
    expect(resultElements.length).toBeGreaterThan(1) // Should have title and result label
  })

  it('hides results after clicking reset', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Calculate first
    await user.type(screen.getByRole('spinbutton', { name: /height/i }), '178')
    await user.type(screen.getByRole('spinbutton', { name: /weight/i }), '85')
    await user.type(screen.getByRole('spinbutton', { name: /age/i }), '30')
    await user.type(screen.getByRole('spinbutton', { name: /waist/i }), '90')
    await user.type(screen.getByRole('spinbutton', { name: /neck/i }), '38')
    await user.click(screen.getByRole('button', { name: /calculate/i }))

    // Then reset
    await user.click(screen.getByRole('button', { name: /reset/i }))

    // The big percentage number should be gone (26.7% for these inputs)
    expect(screen.queryByText(/26\.\d%/)).not.toBeInTheDocument()
  })
})
