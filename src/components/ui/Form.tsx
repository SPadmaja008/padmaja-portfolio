import { forwardRef } from 'react';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, className = '', ...props }, ref) => (
    <div className="mb-4">
      {label && <label className="block text-sm font-medium text-theme-secondary mb-1.5">{label}</label>}
      <input
        ref={ref}
        className={`field w-full px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition ${className}`}
        {...props}
      />
    </div>
  )
);
Input.displayName = 'Input';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, className = '', ...props }, ref) => (
    <div className="mb-4">
      {label && <label className="block text-sm font-medium text-theme-secondary mb-1.5">{label}</label>}
      <textarea
        ref={ref}
        className={`field w-full px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition resize-y ${className}`}
        {...props}
      />
    </div>
  )
);
Textarea.displayName = 'Textarea';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  hint?: string;
}

export function Checkbox({ label, checked, onChange, hint }: CheckboxProps) {
  return (
    <div className="mb-4">
      <label className="flex items-center gap-2.5 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
          style={{ accentColor: 'var(--accent)' }}
          className="w-4 h-4 rounded cursor-pointer"
        />
        <span className="text-sm font-medium text-theme-secondary">{label}</span>
      </label>
      {hint && <p className="text-xs text-theme-muted mt-1" style={{ marginLeft: '1.625rem' }}>{hint}</p>}
    </div>
  );
}
