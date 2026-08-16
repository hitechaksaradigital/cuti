import type { LeaveRequest } from '../../types';

interface LeaveHistoryTableProps {
  requests: LeaveRequest[];
  loading?: boolean;
  error?: string | null;
}

export function LeaveHistoryTable({ requests, loading, error }: LeaveHistoryTableProps) {
  const renderBody = () => {
    if (loading) {
      return (
        <tr>
          <td colSpan={4} className="p-6 text-center text-on-surface-variant text-sm">
            Loading leave history...
          </td>
        </tr>
      );
    }

    if (error) {
      return (
        <tr>
          <td colSpan={4} className="p-6 text-center text-error text-sm">
            {error}
          </td>
        </tr>
      );
    }

    if (requests.length === 0) {
      return (
        <tr>
          <td colSpan={4} className="p-6 text-center text-on-surface-variant text-sm">
            No leave requests yet.
          </td>
        </tr>
      );
    }

    return requests.map((request) => {
      const start = request.start_date ?? '';
      const end = request.end_date ?? '';
      const dateRange = start && end && start !== end ? `${start} - ${end}` : start || end || 'N/A';
      const duration = `${request.duration_days} day${request.duration_days !== 1 ? 's' : ''}`;

      return (
        <tr
          key={request.id}
          className="border-b border-outline-variant table-row-hover transition-colors"
        >
          <td className="p-3 text-on-surface">{dateRange}</td>
          <td className="p-3 text-on-surface">{request.leave_type}</td>
          <td className="p-3 text-on-surface-variant">{duration}</td>
          <td className="p-3">
            <StatusCell status={request.status} />
          </td>
        </tr>
      );
    });
  };

  return (
    <div className="bg-surface-container-lowest rounded-xl border border-[#E5D8A0] card-shadow overflow-hidden flex flex-col">
      <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-[#F7D87F]/30">
        <h3 className="font-headline-sm text-headline-sm text-on-surface">
          Recent Leave History
        </h3>
        <button className="text-primary font-label-md text-label-md hover:underline">
          View All
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline-variant text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider bg-surface-container-lowest">
              <th className="p-3 font-semibold">Date</th>
              <th className="p-3 font-semibold">Type</th>
              <th className="p-3 font-semibold">Duration</th>
              <th className="p-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">{renderBody()}</tbody>
        </table>
      </div>
    </div>
  );
}

function StatusCell({ status }: { status: LeaveRequest['status'] }) {
  const badgeClasses = {
    Pending: 'bg-[#F7D87F] text-[#4e3e00]',
    Approved: 'bg-green-100 text-green-800',
    Rejected: 'bg-primary/10 text-primary',
  }[status];

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeClasses}`}
    >
      {status}
    </span>
  );
}
