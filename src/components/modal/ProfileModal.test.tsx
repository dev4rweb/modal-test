import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ComponentProps } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { ProfileModal } from './ProfileModal'

const form = {
  scale: 100,
  theme: 'system',
  language: 'ru',
  stopOnProxyFail: true,
  appDataPath: 'C:\\Users\\Username\\AppData\\Local\\Anonym',
  optimizationMode: 'never',
  apiPort: '1024-65535',
}

const options = [
  { value: 'ru', label: 'Русский' },
  { value: 'en', label: 'English' },
]

function renderModal(overrides: Partial<ComponentProps<typeof ProfileModal>> = {}) {
  return render(
    <ProfileModal
      isOpen
      form={form}
      themeOptions={options}
      languageOptions={options}
      optimizationOptions={[{ value: 'never', label: 'Никогда' }]}
      isThemeOpen={false}
      isLanguageOpen={false}
      isOptimizationOpen={false}
      onClose={() => undefined}
      onSubmit={() => undefined}
      onReset={() => undefined}
      onScaleChange={() => undefined}
      onStopOnProxyFailChange={() => undefined}
      onPathChange={() => undefined}
      onApiPortChange={() => undefined}
      onToggleTheme={() => undefined}
      onToggleLanguage={() => undefined}
      onToggleOptimization={() => undefined}
      onCloseTheme={() => undefined}
      onCloseLanguage={() => undefined}
      onCloseOptimization={() => undefined}
      onThemeChange={() => undefined}
      onLanguageChange={() => undefined}
      onOptimizationChange={() => undefined}
      {...overrides}
    />,
  )
}

describe('ProfileModal', () => {
  it('renders modal content when open', () => {
    renderModal()
    expect(screen.getByRole('heading', { name: 'Настройки' })).toBeInTheDocument()
  })

  it('calls onClose on close button click', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    renderModal({ onClose })

    await user.click(screen.getByRole('button', { name: 'Закрыть' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('calls onSubmit on submit button click', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    renderModal({ onSubmit })

    await user.click(screen.getByRole('button', { name: 'Сохранить' }))
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('calls onReset on reset button click', async () => {
    const user = userEvent.setup()
    const onReset = vi.fn()
    renderModal({ onReset })

    await user.click(screen.getByRole('button', { name: 'Сбросить' }))
    expect(onReset).toHaveBeenCalledTimes(1)
  })
})
