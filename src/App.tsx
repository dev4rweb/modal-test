import { useMemo, useState } from 'react'
import { ProfileModal } from './components/modal/ProfileModal'
import type { SettingsFormData } from './types/modal'
import './styles.scss'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(true)
  const [isThemeOpen, setIsThemeOpen] = useState(false)
  const [isLanguageOpen, setIsLanguageOpen] = useState(false)
  const [isOptimizationOpen, setIsOptimizationOpen] = useState(false)
  const [form, setForm] = useState<SettingsFormData>({
    scale: 100,
    theme: 'system',
    language: 'ru',
    stopOnProxyFail: true,
    appDataPath: 'C:\\Users\\Username\\AppData\\Local\\Anonym',
    optimizationMode: 'never',
    apiPort: '1024-65535',
  })

  const themeOptions = useMemo(
    () => [
      { value: 'light', label: 'Светлая' },
      { value: 'dark', label: 'Тёмная' },
      { value: 'system', label: 'Как у системы' },
    ],
    [],
  )
  const languageOptions = useMemo(
    () => [
      { value: 'ru', label: 'Русский' },
      { value: 'ua', label: 'Українська' },
      { value: 'en', label: 'English' },
    ],
    [],
  )
  const optimizationOptions = useMemo(() => [{ value: 'never', label: 'Никогда' }], [])

  return (
    <main className="app-shell">
      <section className="app-shell__preview" />

      <ProfileModal
        isOpen={isModalOpen}
        form={form}
        themeOptions={themeOptions}
        languageOptions={languageOptions}
        optimizationOptions={optimizationOptions}
        isThemeOpen={isThemeOpen}
        isLanguageOpen={isLanguageOpen}
        isOptimizationOpen={isOptimizationOpen}
        onClose={() => {
          setIsThemeOpen(false)
          setIsLanguageOpen(false)
          setIsOptimizationOpen(false)
          setIsModalOpen(false)
        }}
        onSubmit={() => setIsModalOpen(false)}
        onReset={() =>
          setForm((current) => ({
            ...current,
            scale: 100,
            theme: 'system',
            language: 'ru',
            optimizationMode: 'never',
          }))
        }
        onScaleChange={(value) => setForm((current) => ({ ...current, scale: value }))}
        onStopOnProxyFailChange={(value) => setForm((current) => ({ ...current, stopOnProxyFail: value }))}
        onPathChange={(value) => setForm((current) => ({ ...current, appDataPath: value }))}
        onApiPortChange={(value) => setForm((current) => ({ ...current, apiPort: value }))}
        onToggleTheme={() => setIsThemeOpen((current) => !current)}
        onToggleLanguage={() => setIsLanguageOpen((current) => !current)}
        onToggleOptimization={() => setIsOptimizationOpen((current) => !current)}
        onCloseTheme={() => setIsThemeOpen(false)}
        onCloseLanguage={() => setIsLanguageOpen(false)}
        onCloseOptimization={() => setIsOptimizationOpen(false)}
        onThemeChange={(value) => {
          setForm((current) => ({ ...current, theme: value }))
          setIsThemeOpen(false)
        }}
        onLanguageChange={(value) => {
          setForm((current) => ({ ...current, language: value }))
          setIsLanguageOpen(false)
        }}
        onOptimizationChange={(value) => {
          setForm((current) => ({ ...current, optimizationMode: value }))
          setIsOptimizationOpen(false)
        }}
      />

      {!isModalOpen ? (
        <button type="button" className="preview-open-button" onClick={() => setIsModalOpen(true)}>
          Открыть настройки
        </button>
      ) : null}
    </main>
  )
}

export default App
