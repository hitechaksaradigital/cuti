interface FormActionsProps {
  loading?: boolean;
  onCancel?: () => void;
}

export function FormActions({ loading, onCancel }: FormActionsProps) {
  return (
    <div className="flex items-center justify-end gap-4 pt-6 border-t border-outline-variant">
      <button
        type="button"
        onClick={onCancel}
        disabled={loading}
        className="px-6 py-3 font-label-md text-label-md text-primary hover:bg-error-container rounded-lg transition-colors disabled:opacity-50"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={loading}
        className="px-6 py-3 font-label-md text-label-md bg-primary-container text-on-primary rounded-lg shadow-sm hover:shadow-md hover:opacity-90 transition-all disabled:opacity-50"
      >
        {loading ? 'Submitting...' : 'Submit Request'}
      </button>
    </div>
  );
}
