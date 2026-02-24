import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LanguageToggle } from './LanguageToggle'
import i18n from '../i18n'

describe('LanguageToggle', () => {
  it('toggles from English to Portuguese', async () => {
    const user = userEvent.setup()
    await i18n.changeLanguage('en')
    render(<LanguageToggle />)

    const button = screen.getByRole('button', { name: /toggle language/i })
    expect(button).toHaveTextContent('PT')

    await user.click(button)
    expect(button).toHaveTextContent('EN')
  })
})
