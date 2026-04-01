import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react'

interface InputBaseProps {
  label?: string
  error?: string
}

interface InputFieldProps
  extends InputBaseProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  as?: 'input'
  className?: string
}

interface TextareaFieldProps
  extends InputBaseProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> {
  as: 'textarea'
  rows?: number
  className?: string
}

type InputProps = InputFieldProps | TextareaFieldProps

const baseClasses =
  'w-full rounded-2xl border bg-white px-4 py-3 text-text font-body transition-colors duration-200 placeholder:text-text-light focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

let inputCounter = 0

const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  (props, ref) => {
    const { label, error, as = 'input', className = '', id, ...rest } = props as (InputFieldProps | TextareaFieldProps) & { id?: string }

    const fieldId = id || (label ? `input-${++inputCounter}` : undefined)
    const errorId = error && fieldId ? `${fieldId}-error` : undefined

    const fieldClasses = [
      baseClasses,
      error ? 'border-accent' : 'border-border',
      className,
    ].join(' ')

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={fieldId} className="text-sm font-medium text-text">{label}</label>
        )}
        {as === 'textarea' ? (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            id={fieldId}
            className={fieldClasses}
            rows={(rest as TextareaFieldProps).rows ?? 4}
            aria-invalid={error ? true : undefined}
            aria-describedby={errorId}
            {...(rest as Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'>)}
          />
        ) : (
          <input
            ref={ref as React.Ref<HTMLInputElement>}
            id={fieldId}
            className={fieldClasses}
            aria-invalid={error ? true : undefined}
            aria-describedby={errorId}
            {...(rest as Omit<InputHTMLAttributes<HTMLInputElement>, 'className'>)}
          />
        )}
        {error && <p id={errorId} className="text-xs text-accent" role="alert">{error}</p>}
      </div>
    )
  },
)

Input.displayName = 'Input'

export default Input
