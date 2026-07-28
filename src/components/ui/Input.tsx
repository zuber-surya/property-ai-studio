import React, { useId } from 'react';

// Common Field Container wrapper
export interface FieldWrapperProps {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export const FieldWrapper: React.FC<FieldWrapperProps> = ({
  label,
  error,
  helperText,
  required,
  children,
  id,
  className = '',
}) => {
  return (
    <div className={`space-y-1.5 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-xs font-bold text-stone-800 tracking-tight">
          {label} {required && <span className="text-rose-600 font-bold">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-[11px] font-bold text-rose-600 flex items-center gap-1">{error}</p>
      ) : helperText ? (
        <p className="text-[11px] text-stone-500 font-medium">{helperText}</p>
      ) : null}
    </div>
  );
};

// Text Input
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className = '', id, required, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <FieldWrapper label={label} error={error} helperText={helperText} required={required} id={inputId}>
        <div className="relative flex items-center w-full">
          {leftIcon && (
            <div className="absolute left-3.5 text-stone-400 pointer-events-none flex items-center justify-center">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`w-full bg-stone-50 border rounded-xl text-sm font-medium text-stone-900 placeholder:text-stone-400 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900 ${
              leftIcon ? 'pl-10' : 'pl-3.5'
            } ${rightIcon ? 'pr-10' : 'pr-3.5'} ${
              error ? 'border-rose-400 focus:ring-rose-500 bg-rose-50/20' : 'border-stone-200'
            } py-2.5 ${className}`}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3.5 text-stone-400 pointer-events-none flex items-center justify-center">
              {rightIcon}
            </div>
          )}
        </div>
      </FieldWrapper>
    );
  }
);
Input.displayName = 'Input';

// Textarea
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, className = '', id, required, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <FieldWrapper label={label} error={error} helperText={helperText} required={required} id={inputId}>
        <textarea
          ref={ref}
          id={inputId}
          className={`w-full bg-stone-50 border rounded-2xl text-sm font-medium text-stone-900 placeholder:text-stone-400 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900 p-3.5 ${
            error ? 'border-rose-400 focus:ring-rose-500 bg-rose-50/20' : 'border-stone-200'
          } ${className}`}
          {...props}
        />
      </FieldWrapper>
    );
  }
);
Textarea.displayName = 'Textarea';

// Select Dropdown
export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, helperText, options, className = '', id, required, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <FieldWrapper label={label} error={error} helperText={helperText} required={required} id={inputId}>
        <select
          ref={ref}
          id={inputId}
          className={`w-full bg-stone-50 border rounded-xl text-sm font-bold text-stone-800 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900 px-3.5 py-2.5 cursor-pointer ${
            error ? 'border-rose-400 focus:ring-rose-500' : 'border-stone-200'
          } ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
      </FieldWrapper>
    );
  }
);
Select.displayName = 'Select';

// Checkbox
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, className = '', id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <div className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          ref={ref}
          id={inputId}
          className={`mt-0.5 h-4 w-4 rounded border-stone-300 text-stone-900 focus:ring-stone-900 cursor-pointer ${className}`}
          {...props}
        />
        {(label || description) && (
          <label htmlFor={inputId} className="select-none cursor-pointer">
            {label && <p className="text-xs font-bold text-stone-900">{label}</p>}
            {description && <p className="text-[11px] text-stone-500 font-medium">{description}</p>}
          </label>
        )}
      </div>
    );
  }
);
Checkbox.displayName = 'Checkbox';

// Toggle Switch
export interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}) => {
  return (
    <div className="flex items-center justify-between gap-4">
      {(label || description) && (
        <div className="space-y-0.5">
          {label && <p className="text-xs font-bold text-stone-900">{label}</p>}
          {description && <p className="text-[11px] text-stone-500 font-medium">{description}</p>}
        </div>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${
          checked ? 'bg-stone-900' : 'bg-stone-200'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
};
