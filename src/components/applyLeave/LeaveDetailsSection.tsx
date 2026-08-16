interface LeaveDetailsSectionProps {
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
  leaveTypes: { value: string; label: string }[];
  onChange: (field: 'leaveType' | 'startDate' | 'endDate' | 'reason', value: string) => void;
}

export function LeaveDetailsSection({
  leaveType,
  startDate,
  endDate,
  reason,
  leaveTypes,
  onChange,
}: LeaveDetailsSectionProps) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const duration =
    startDate && endDate && !isNaN(start.getTime()) && !isNaN(end.getTime())
      ? Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1)
      : 0;

  return (
    <section className="bg-surface-container-lowest rounded-xl p-card-padding border border-outline-variant shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
      <h3 className="font-headline-sm text-headline-sm font-semibold text-primary mb-6 flex items-center gap-2">
        <span className="material-symbols-outlined">info</span>
        Leave Details
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {/* Leave Type */}
        <div className="col-span-1 md:col-span-2">
          <label className="block font-label-md text-label-md text-on-surface mb-2">
            Leave Type *
          </label>
          <div className="relative">
            <select
              value={leaveType}
              onChange={(e) => onChange('leaveType', e.target.value)}
              className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-body-md font-body-md focus:border-primary focus:ring-2 focus:ring-primary-fixed outline-none transition-all appearance-none cursor-pointer"
            >
              <option disabled value="">
                Select a leave type
              </option>
              {leaveTypes.map((lt) => (
                <option key={lt.value} value={lt.value}>
                  {lt.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-on-surface-variant mt-8">
              <span className="material-symbols-outlined">arrow_drop_down</span>
            </div>
          </div>
        </div>

        {/* Start Date */}
        <div>
          <label className="block font-label-md text-label-md text-on-surface mb-2">
            Start Date *
          </label>
          <div className="relative">
            <input
              value={startDate}
              onChange={(e) => onChange('startDate', e.target.value)}
              className="w-full bg-surface border border-outline-variant rounded-lg pl-10 pr-4 py-3 text-body-md font-body-md focus:border-primary focus:ring-2 focus:ring-primary-fixed outline-none transition-all"
              type="date"
            />
            <span className="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant">
              calendar_today
            </span>
          </div>
        </div>

        {/* End Date */}
        <div>
          <label className="block font-label-md text-label-md text-on-surface mb-2">
            End Date *
          </label>
          <div className="relative">
            <input
              value={endDate}
              onChange={(e) => onChange('endDate', e.target.value)}
              className="w-full bg-surface border border-outline-variant rounded-lg pl-10 pr-4 py-3 text-body-md font-body-md focus:border-primary focus:ring-2 focus:ring-primary-fixed outline-none transition-all"
              type="date"
            />
            <span className="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant">
              event
            </span>
          </div>
        </div>

        {/* Duration Preview */}
        <div className="col-span-1 md:col-span-2 bg-surface-container-low p-4 rounded-lg border border-surface-variant flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
              <span className="material-symbols-outlined">hourglass_empty</span>
            </div>
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                Calculated Duration
              </p>
              <p className="font-headline-sm text-headline-sm font-semibold text-on-surface">
                {duration} Day{duration !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[200px] text-right">
            Excludes weekends and public holidays.
          </p>
        </div>

        {/* Reason */}
        <div className="col-span-1 md:col-span-2">
          <label className="block font-label-md text-label-md text-on-surface mb-2">
            Reason for Leave *
          </label>
          <textarea
            value={reason}
            onChange={(e) => onChange('reason', e.target.value)}
            className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-body-md font-body-md focus:border-primary focus:ring-2 focus:ring-primary-fixed outline-none transition-all resize-none"
            placeholder="Briefly describe the reason for your request..."
            rows={4}
          />
        </div>
      </div>
    </section>
  );
}
