import { useState, useEffect, type FormEvent } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { TopNavBar } from '../components/layout/TopNavBar';
import { LeaveDetailsSection } from '../components/applyLeave/LeaveDetailsSection';
import { DocumentsSection } from '../components/applyLeave/DocumentsSection';
import { HandoverSection } from '../components/applyLeave/HandoverSection';
import { FormActions } from '../components/applyLeave/FormActions';
import { createLeaveRequest } from '../data/dashboardData';
import { leaveTypes } from '../data/applyLeaveData';
import { navItems, footerActions } from '../data/navData';

const PR_AVATAR = (
  <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-headline-sm font-bold">
    PR
  </div>
);

const FORM_TRAILING = (
  <>
    <button
      aria-label="Notifications"
      className="text-on-surface-variant hover:text-primary transition-colors"
    >
      <span className="material-symbols-outlined">notifications</span>
    </button>
    <img
      alt="Current user profile"
      className="w-8 h-8 rounded-full object-cover border border-outline-variant"
      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPkT5HiipeVXHs71WBx6ojdv5lSEa6WRuQV0K1Whe4wjTPG2Bl57cXkpAxJZtQYgco9M4czHQ_d79qeAToQdFB90BbLAqWVoan_xrm0z-i7cnFEtr0Szik1Bw6y9bCKy7h1joEzn7mASimDE9-ZKfWB3pgO0Q8llHd8gtvldJOX7peoVto6U9ReOaO0xzjfJmwn7jGBriQRJf8MrnsfQ-Kq8pIcuy-5homsu-TlJy785sxUZD0-XZ_jw"
    />
  </>
);

const APPLY_CTA = (
  <button className="w-full bg-primary-container text-on-primary font-label-md text-label-md py-3 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2">
    <span className="material-symbols-outlined">add</span>
    Apply for Leave
  </button>
);

type Feedback = { type: 'success' | 'error'; message: string } | null;

export function ApplyLeave() {
  const [leaveType, setLeaveType] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => setFeedback(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  const handleChange = (field: 'leaveType' | 'startDate' | 'endDate' | 'reason', value: string) => {
    switch (field) {
      case 'leaveType':
        setLeaveType(value);
        break;
      case 'startDate':
        setStartDate(value);
        break;
      case 'endDate':
        setEndDate(value);
        break;
      case 'reason':
        setReason(value);
        break;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!leaveType || !startDate || !endDate || !reason.trim()) {
      setFeedback({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end < start) {
      setFeedback({ type: 'error', message: 'End date cannot be before start date.' });
      return;
    }

    const durationDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);

    setLoading(true);
    try {
      await createLeaveRequest({
        leave_type: leaveType,
        start_date: startDate,
        end_date: endDate,
        duration_days: durationDays,
        reason: reason.trim(),
      });
      setFeedback({ type: 'success', message: 'Leave request submitted successfully!' });
      setLeaveType('');
      setStartDate('');
      setEndDate('');
      setReason('');
    } catch {
      setFeedback({ type: 'error', message: 'Failed to submit. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background text-on-surface font-body-md antialiased min-h-screen flex flex-col md:flex-row overflow-x-hidden">
      <Sidebar
        avatar={PR_AVATAR}
        navItems={navItems}
        footerActions={footerActions}
        ctaButton={APPLY_CTA}
        ctaPosition="top"
      />
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <TopNavBar
          mobileTitle="Pro-HR"
          searchVariant="pill"
          searchPlaceholder="Search..."
          showSwitchRole={false}
          trailingActions={FORM_TRAILING}
        />
        {/* Form Canvas */}
        <div className="p-container-margin md:p-section-gap flex-1 overflow-y-auto w-full max-w-4xl mx-auto">
          <div className="mb-section-gap">
            <h1 className="font-display-lg text-display-lg font-bold text-on-surface mb-2">
              Apply for Leave
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Submit your leave request for approval. Ensure all details and handovers
              are correct.
            </p>
          </div>

          {feedback && (
            <div
              className={`mb-4 p-4 rounded-lg text-sm font-medium ${
                feedback.type === 'success'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {feedback.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-section-gap">
            <LeaveDetailsSection
              leaveType={leaveType}
              startDate={startDate}
              endDate={endDate}
              reason={reason}
              leaveTypes={leaveTypes}
              onChange={handleChange}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-section-gap">
              <DocumentsSection />
              <HandoverSection />
            </div>
            <FormActions loading={loading} />
          </form>
        </div>
      </main>
    </div>
  );
}
