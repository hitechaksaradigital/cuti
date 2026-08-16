interface TopNavBarProps {
  pageTitle?: string;
}

export function TopNavBar({ pageTitle = 'Pro-HR Leave System' }: TopNavBarProps) {
  return (
    <header className="w-full h-16 sticky top-0 z-20 bg-surface-container-lowest border-b border-outline-variant flex justify-between items-center px-container-margin flex-shrink-0 transition-all duration-200">
      {/* Mobile Menu Toggle (hidden on md) */}
      <button
        aria-label="Menu"
        className="md:hidden text-on-surface-variant hover:text-primary p-2 -ml-2 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <span className="material-symbols-outlined">menu</span>
      </button>
      <div className="md:hidden font-headline-sm text-headline-sm font-bold text-primary truncate ml-2">
        {pageTitle}
      </div>

      {/* Search Bar (on_left configuration) */}
      <div className="hidden md:flex flex-1 max-w-md">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
            search
          </span>
          <input
            className="w-full pl-10 pr-4 py-2 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm placeholder-on-surface-variant transition-all"
            placeholder="Search requests, policies..."
            type="text"
          />
        </div>
      </div>

      {/* Trailing Actions */}
      <div className="flex items-center gap-4 ml-auto">
        <button
          aria-label="Notifications"
          className="text-on-surface-variant hover:text-primary transition-colors relative"
        >
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-primary-container rounded-full ring-2 ring-surface-container-lowest"></span>
        </button>
        <button
          aria-label="Switch Role"
          className="text-on-surface-variant hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">swap_horiz</span>
        </button>
        <button className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant focus:outline-none focus:ring-2 focus:ring-primary hidden md:block">
          <img
            alt="Current user profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3u6Uqsjr9oLQXDHONRhE8P3Hd-DaMmISpwGkAbEUSrPW4gzzbSaWOf8CQGVKlwkeXAgxuQLuBIUdv0k1nWYeKmeU4-7YYpY5o6TBjUelyeIDFP76_MH0Wi0SBfLEup6EpIYWpuU71-jK2Sod84y6r5nszjEcwPY3X3Lb8Wq9S_wgOTrpYig7BctiOXoKEQlY4CKPAxfOzCH9iwS32NVXx0yy65VzGVTywmFg3r8X2CdWQ20epFJv3kQ"
          />
        </button>
      </div>
    </header>
  );
}
