export function HandoverSection() {
  return (
    <section className="bg-surface-container-lowest rounded-xl p-card-padding border border-outline-variant shadow-[0_4px_12px_rgba(0,0,0,0.05)] flex flex-col">
      <h3 className="font-headline-sm text-headline-sm font-semibold text-primary mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined">handshake</span>
        Task Handover
      </h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
        Select a colleague to handle urgent matters while you are away.
      </p>
      <div className="relative flex-1">
        <label className="block font-label-md text-label-md text-on-surface mb-2">
          Assign to
        </label>
        <div className="relative">
          <input
            className="w-full bg-surface border border-outline-variant rounded-lg pl-10 pr-4 py-3 text-body-md font-body-md focus:border-primary focus:ring-2 focus:ring-primary-fixed outline-none transition-all"
            placeholder="Search colleagues..."
            type="text"
          />
          <span className="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant">
            search
          </span>
        </div>
        {/* Mock Dropdown Results */}
        <div className="absolute w-full mt-1 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-lg overflow-hidden z-10 hidden">
          <div className="p-2 hover:bg-surface-container-low cursor-pointer flex items-center gap-3 transition-colors">
            <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-xs font-bold">
              JD
            </div>
            <div>
              <p className="font-label-sm text-label-sm text-on-surface">Jane Doe</p>
              <p className="text-xs text-on-surface-variant">Senior Developer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
