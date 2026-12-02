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
