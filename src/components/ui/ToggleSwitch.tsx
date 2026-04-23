type ToggleSwitchProps = {
  checked: boolean
  onChange: (value: boolean) => void
  ariaLabel: string
}

export function ToggleSwitch({ checked, onChange, ariaLabel }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      className={`ui-toggle ${checked ? 'is-active' : ''}`}
      role="switch"
      aria-label={ariaLabel}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
    >
      <span className="ui-toggle__thumb" />
    </button>
  )
}
