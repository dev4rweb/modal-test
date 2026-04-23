import type { InputHTMLAttributes, ReactNode } from 'react'

type TextFieldProps = {
  id: string
  label: string
  error?: string
  endAdornment?: ReactNode
} & InputHTMLAttributes<HTMLInputElement>

export function TextField({ id, label, error, endAdornment, className = '', ...rest }: TextFieldProps) {
  const classNames = `ui-text-field__input ${className}`.trim()

  return (
    <label className={`ui-text-field ${endAdornment ? 'has-end-adornment' : ''}`} htmlFor={id}>
      {label ? <span className="ui-text-field__label">{label}</span> : null}
      <input id={id} className={classNames} {...rest} />
      {endAdornment ? <span className="ui-text-field__end">{endAdornment}</span> : null}
      {error ? <span className="ui-text-field__error">{error}</span> : null}
    </label>
  )
}
