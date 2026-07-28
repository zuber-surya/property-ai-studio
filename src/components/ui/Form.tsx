import React from 'react';

// Form Container
export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  children: React.ReactNode;
}

export const Form: React.FC<FormProps> = ({ onSubmit, children, className = '', ...props }) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(e);
      }}
      className={`space-y-4 ${className}`}
      {...props}
    >
      {children}
    </form>
  );
};

// Form Field Wrapper
export interface FormFieldProps {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  helperText,
  required,
  children,
  className = '',
}) => {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="block text-xs font-bold text-stone-800 tracking-tight">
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
