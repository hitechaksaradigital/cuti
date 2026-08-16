import { useState, useEffect } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { TopNavBar } from '../components/layout/TopNavBar';
import { WelcomeSection } from '../components/dashboard/WelcomeSection';
import { SummaryCardComponent } from '../components/dashboard/SummaryCard';
import { LeaveHistoryTable } from '../components/dashboard/LeaveHistoryTable';
import { HolidayCalendar } from '../components/dashboard/HolidayCalendar';
import { summaryCards } from '../data/dashboardData';
import { getLeaveRequests } from '../data/dashboardData';
import { navItems, footerActions } from '../data/navData';
import type { LeaveRequest } from '../types';

export function Dashboard() {
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getLeaveRequests()
      .then((data) => {
        if (!cancelled) {
          setRequests(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load data');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="bg-background h-full flex overflow-hidden font-body-md text-body-md text-on-surface">
      <Sidebar navItems={navItems} footerActions={footerActions} />
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNavBar mobileTitle="Pro-HR Leave System" />
        {/* Main Scrollable Canvas */}
        <main className="flex-1 overflow-y-auto p-container-margin relative z-10">
          <div className="max-w-[1200px] mx-auto space-y-section-gap">
            {/* Welcome Section */}
            <WelcomeSection />
            {/* Summary Cards (Bento-style layout) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {summaryCards.map((card) => (
                <SummaryCardComponent key={card.id} card={card} />
              ))}
            </div>
            {/* Main Content Grid: Table & Calendar */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
              <LeaveHistoryTable requests={requests} loading={loading} error={error} />
              <HolidayCalendar />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
