export function DocumentsSection() {
  return (
    <section className="bg-surface-container-lowest rounded-xl p-card-padding border border-outline-variant shadow-[0_4px_12px_rgba(0,0,0,0.05)] flex flex-col">
      <h3 className="font-headline-sm text-headline-sm font-semibold text-primary mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined">attach_file</span>
        Supporting Documents
      </h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
        Upload medical certificates or relevant documents if required.
      </p>
      <div className="flex-1 border-2 border-dashed border-outline-variant rounded-lg bg-surface flex flex-col items-center justify-center p-6 text-center hover:bg-surface-container-low hover:border-primary transition-all cursor-pointer group">
        <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2 group-hover:text-primary transition-colors">
          upload_file
        </span>
        <p className="font-label-md text-label-md text-on-surface">Click to upload or drag and drop</p>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
          PDF, JPG, PNG (Max 5MB)
        </p>
      </div>
    </section>
  );
}
