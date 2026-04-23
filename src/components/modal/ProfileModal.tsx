import { AnimatePresence, motion } from 'framer-motion'
import type { CSSProperties } from 'react'
import { Button } from '../ui/Button'
import { Select } from '../ui/Select'
import { TextField } from '../ui/TextField'
import { ToggleSwitch } from '../ui/ToggleSwitch'
import type { SelectOption, SettingsFormData } from '../../types/modal'

type ProfileModalProps = {
  isOpen: boolean
  form: SettingsFormData
  themeOptions: SelectOption[]
  languageOptions: SelectOption[]
  optimizationOptions: SelectOption[]
  isThemeOpen: boolean
  isLanguageOpen: boolean
  isOptimizationOpen: boolean
  onClose: () => void
  onSubmit: () => void
  onReset: () => void
  onScaleChange: (value: number) => void
  onStopOnProxyFailChange: (value: boolean) => void
  onPathChange: (value: string) => void
  onApiPortChange: (value: string) => void
  onToggleTheme: () => void
  onToggleLanguage: () => void
  onToggleOptimization: () => void
  onCloseTheme: () => void
  onCloseLanguage: () => void
  onCloseOptimization: () => void
  onThemeChange: (value: string) => void
  onLanguageChange: (value: string) => void
  onOptimizationChange: (value: string) => void
}

export function ProfileModal({
  isOpen,
  form,
  themeOptions,
  languageOptions,
  optimizationOptions,
  isThemeOpen,
  isLanguageOpen,
  isOptimizationOpen,
  onClose,
  onSubmit,
  onReset,
  onScaleChange,
  onStopOnProxyFailChange,
  onPathChange,
  onApiPortChange,
  onToggleTheme,
  onToggleLanguage,
  onToggleOptimization,
  onCloseTheme,
  onCloseLanguage,
  onCloseOptimization,
  onThemeChange,
  onLanguageChange,
  onOptimizationChange,
}: ProfileModalProps) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card modal-settings w-full max-w-[530px]"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            onClick={(event) => event.stopPropagation()}
          >
            <header className="modal-card__header">
              <h2>Настройки</h2>
              <button className="modal-card__close" type="button" onClick={onClose} aria-label="Закрыть">
                <span className="modal-card__close-icon" />
              </button>
            </header>

            <div className="modal-card__body">
              <section className="settings-section">
                <div className="settings-row settings-row--top">
                  <span className="settings-label">Масштаб приложения</span>
                  <ToggleSwitch
                    checked={form.scale >= 100}
                    onChange={(value) => onScaleChange(value ? 100 : 90)}
                    ariaLabel="Масштаб приложения"
                  />
                </div>
                <div className="settings-scale">
                  <input
                    type="range"
                    min={80}
                    max={140}
                    value={form.scale}
                    style={
                      {
                        '--value': `${((form.scale - 80) / (140 - 80)) * 100}%`,
                      } as CSSProperties
                    }
                    onChange={(event) => onScaleChange(Number(event.target.value))}
                    aria-label="Значение масштаба"
                  />
                  <span>{form.scale}%</span>
                </div>
              </section>

              <section className="settings-section">
                <div className="settings-row">
                  <span className="settings-label">Тема</span>
                  <Select
                    id="theme-select"
                    label=""
                    options={themeOptions}
                    value={form.theme}
                    isOpen={isThemeOpen}
                    menuWidth={145}
                    triggerWidth={135}
                    onToggle={onToggleTheme}
                    onClose={onCloseTheme}
                    onChange={onThemeChange}
                  />
                </div>

                <div className="settings-row">
                  <span className="settings-label">Язык приложения</span>
                  <Select
                    id="language-select"
                    label=""
                    options={languageOptions}
                    value={form.language}
                    isOpen={isLanguageOpen}
                    menuWidth={135}
                    triggerWidth={100}
                    onToggle={onToggleLanguage}
                    onClose={onCloseLanguage}
                    onChange={onLanguageChange}
                  />
                </div>
              </section>

              <section className="settings-section">
                <div className="settings-row settings-row--top">
                  <span className="settings-label">Поведение профилей</span>
                  <ToggleSwitch
                    checked={form.stopOnProxyFail}
                    onChange={onStopOnProxyFailChange}
                    ariaLabel="Не запускать профиль, если нерабочий прокси"
                  />
                </div>
                <p className="settings-hint">Не запускать профиль, если нерабочий прокси</p>
              </section>

              <section className="settings-section settings-section--input">
                <h3>Папка с данными приложения</h3>
                <TextField
                  id="app-data-path"
                  label=""
                  value={form.appDataPath}
                  className="is-dark is-muted-value"
                  endAdornment={<span className="icon-folder" aria-hidden="true" />}
                  onChange={(event) => onPathChange(event.target.value)}
                />

                <div className="settings-two-actions">
                  <Button type="button" variant="ghost">
                    Оптимизировать
                  </Button>
                  <Button type="button">Очистить</Button>
                </div>
              </section>

              <section className="settings-section">
                <div className="settings-row">
                  <span className="settings-label settings-label-with-icon">
                    Автоматическая оптимизация
                    <span className="icon-info" aria-hidden="true">
                      i
                    </span>
                  </span>
                  <Select
                    id="optimization-select"
                    label=""
                    options={optimizationOptions}
                    value={form.optimizationMode}
                    isOpen={isOptimizationOpen}
                    menuWidth={135}
                    triggerWidth={135}
                    onToggle={onToggleOptimization}
                    onClose={onCloseOptimization}
                    onChange={onOptimizationChange}
                  />
                </div>
              </section>

              <section className="settings-section settings-section--input">
                <h3 className="settings-label-with-icon">
                  API - порт
                  <span className="icon-info" aria-hidden="true">
                    i
                  </span>
                </h3>
                <TextField
                  id="api-port"
                  label=""
                  value={form.apiPort}
                  className="is-dark is-muted-value"
                  onChange={(event) => onApiPortChange(event.target.value)}
                />
              </section>

              <section className="settings-section">
                <div className="settings-row">
                  <span className="settings-label">Сброс настроек</span>
                </div>
                <div className="settings-row settings-row--spaced">
                  <p className="settings-hint">Восстановить настройки по умолчанию</p>
                  <Button type="button" variant="ghost" onClick={onReset}>
                    Сбросить
                  </Button>
                </div>
              </section>
            </div>

            <footer className="modal-card__footer">
              <div className="modal-card__footer-title">Сохранение настроек</div>
              <div className="modal-card__footer-actions">
                <Button type="button" variant="ghost" onClick={onClose}>
                  Отмена
                </Button>
                <Button type="button" onClick={onSubmit}>
                  Сохранить
                </Button>
              </div>
            </footer>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
