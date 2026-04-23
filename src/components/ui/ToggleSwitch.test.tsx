import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ToggleSwitch } from './ToggleSwitch'

describe('ToggleSwitch', () => {
  it('calls onChange with inverted value on click', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<ToggleSwitch checked={false} onChange={onChange} ariaLabel="Переключатель" />)
    await user.click(screen.getByRole('switch', { name: 'Переключатель' }))

    expect(onChange).toHaveBeenCalledWith(true)
  })
})
