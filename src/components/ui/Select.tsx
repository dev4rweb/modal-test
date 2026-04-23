import { useEffect, useRef } from 'react'
import type { SelectOption } from '../../types/modal'

type SelectProps = {
  id: string
  label: string
  options: SelectOption[]
  value: string
  isOpen: boolean
  placeholder?: string
  onToggle: () => void
  onClose: () => void
  onChange: (value: string) => void
  menuWidth?: number
  triggerWidth?: number
}

export function Select({
  id,
  label,
  options,
  value,
  isOpen,
  placeholder = 'Выберите значение',
  onToggle,
  onClose,
  onChange,
  menuWidth,
  triggerWidth,
}: SelectProps) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const selectedOption = options.find((option) => option.value === value)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!rootRef.current) {
        return
      }
      if (!rootRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  return (
    <div ref={rootRef} className="ui-select">
      {label ? <span className="ui-select__label">{label}</span> : null}
      <button
        id={id}
        type="button"
        className={`ui-select__trigger ${isOpen ? 'is-open' : ''}`}
        onClick={onToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        style={triggerWidth ? { width: `${triggerWidth}px` } : undefined}
      >
        <span>{selectedOption?.label ?? placeholder}</span>
        <span className={`ui-select__chevron ${isOpen ? 'is-open' : ''}`} />
      </button>

      {isOpen ? (
        <ul
          className="ui-select__menu"
          role="listbox"
          aria-labelledby={id}
          style={menuWidth ? { width: `${menuWidth}px` } : undefined}
        >
          {options.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                className={`ui-select__option ${option.value === value ? 'is-selected' : ''}`}
                onClick={() => onChange(option.value)}
              >
                {option.value === value ? <span className="ui-select__check">✓</span> : null}
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
