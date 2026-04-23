import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Select } from './Select'

const options = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
]

describe('Select', () => {
  it('opens by trigger click', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()

    render(
      <Select
        id="category"
        label="Категория"
        options={options}
        value=""
        isOpen={false}
        onToggle={onToggle}
        onClose={() => undefined}
        onChange={() => undefined}
      />,
    )

    await user.click(screen.getByRole('button', { name: /Выберите значение/i }))
    expect(onToggle).toHaveBeenCalledTimes(1)
  })

  it('calls onChange when option clicked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(
      <Select
        id="category"
        label="Категория"
        options={options}
        value=""
        isOpen
        onToggle={() => undefined}
        onClose={() => undefined}
        onChange={onChange}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Option B' }))
    expect(onChange).toHaveBeenCalledWith('b')
  })

  it('calls onClose when clicking outside', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()

    render(
      <div>
        <Select
          id="category"
          label="Категория"
          options={options}
          value=""
          isOpen
          onToggle={() => undefined}
          onClose={onClose}
          onChange={() => undefined}
        />
        <button type="button">Outside</button>
      </div>,
    )

    await user.click(screen.getByRole('button', { name: 'Outside' }))
    expect(onClose).toHaveBeenCalled()
  })
})
