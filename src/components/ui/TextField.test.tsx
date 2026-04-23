import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TextField } from './TextField'

describe('TextField', () => {
  it('calls onChange when user types', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<TextField id="name" label="Название" value="" onChange={onChange} />)
    await user.type(screen.getByLabelText('Название'), 'test')

    expect(onChange).toHaveBeenCalled()
  })

  it('renders error text when provided', () => {
    render(<TextField id="name" label="Название" value="" onChange={() => undefined} error="Ошибка" />)

    expect(screen.getByText('Ошибка')).toBeInTheDocument()
  })
})
