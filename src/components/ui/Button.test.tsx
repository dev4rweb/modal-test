import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('renders and handles click', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <Button type="button" onClick={onClick}>
        Сохранить
      </Button>,
    )

    await user.click(screen.getByRole('button', { name: 'Сохранить' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('applies variant class', () => {
    render(
      <Button type="button" variant="secondary">
        Отмена
      </Button>,
    )

    expect(screen.getByRole('button', { name: 'Отмена' })).toHaveClass('ui-button--secondary')
  })
})
