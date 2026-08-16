interface WelcomeSectionProps {
  name?: string;
}

export function WelcomeSection({ name = 'Alex' }: WelcomeSectionProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h2 className="font-headline-lg text-headline-lg text-on-surface">
          Good Morning, {name}
        </h2>
        <p className="text-on-surface-variant mt-1">
          Here is a summary of your leave status and upcoming schedule.
        </p>
      </div>
      <button className="md:hidden w-full bg-primary-container text-on-primary py-3 px-4 rounded-lg font-label-md text-label-md shadow-sm flex items-center justify-center gap-2">
        <span className="material-symbols-outlined">add</span>
        Apply for Leave
      </button>
    </div>
  );
}
