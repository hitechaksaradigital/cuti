import type { FormEvent } from 'react';

interface FormActionsProps {
  onCancel?: () => void;
  onSubmit?: (e: FormEvent) => void;
}

export function FormActions({ onCancel, onSubmit }: FormActionsProps) {
  return (
    <div className="flex items-center justify-end gap-4 pt-6 border-t border-outline-variant">
      <button
        type="button"
        onClick={onCancel}
        className="px-6 py-3 font-label-md text-label-md text-primary hover:bg-error-container rounded-lg transition-colors"
      >
        Cancel
      </button>
      <button
        type="button"
        onClick={onSubmit}
        className="px-6 py-3 font-label-md text-label-md bg-primary-container text-on-primary rounded-lg shadow-sm hover:shadow-md hover:opacity-90 transition-all"
      >
        Submit Request
      </button>
    </div>
  );
}
