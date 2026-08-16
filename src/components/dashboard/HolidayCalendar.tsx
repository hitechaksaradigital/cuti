import type { Holiday } from '../../types';
import { upcomingHolidays } from '../../data/dashboardData';

interface HolidayCalendarProps {
  holidays?: Holiday[];
}

export function HolidayCalendar({ holidays = upcomingHolidays }: HolidayCalendarProps) {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-[#E5D8A0] card-shadow overflow-hidden flex flex-col">
      <div className="p-4 border-b border-outline-variant bg-[#F7D87F]/30">
        <h3 className="font-headline-sm text-headline-sm text-on-surface">
          Upcoming Holidays
        </h3>
      </div>
      <div className="p-4 flex-1">
        <div className="space-y-4">
          {holidays.map((holiday) => (
            <div key={holiday.id} className="flex gap-4 items-start">
              <div className="flex flex-col items-center justify-center bg-surface-container-high rounded p-2 min-w-[50px] border border-outline-variant">
                <span className="text-xs text-on-surface-variant font-bold uppercase">
                  {holiday.month}
                </span>
                <span className="text-lg font-bold text-primary">{holiday.day}</span>
              </div>
              <div>
                <h4 className="font-semibold text-on-surface">{holiday.name}</h4>
                <p className="text-sm text-on-surface-variant">{holiday.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
