import { navItems, sideActions, type NavItem } from '../../data/navData';

interface SidebarProps {
  user?: {
    name: string;
    avatar: string;
  };
}

export function Sidebar({ user }: SidebarProps) {
  return (
    <aside className="hidden md:flex w-[260px] h-screen sticky top-0 bg-surface shadow-sm border-r border-outline-variant flex-col z-30 flex-shrink-0">
      {/* Header */}
      <div className="p-container-margin border-b border-outline-variant flex items-center gap-base">
        <img
          alt={user?.name ?? 'User profile picture'}
          className="w-10 h-10 rounded-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTbjDxiQTvWPZmsj87s2Aue1wplujzFrvxXr1CZl9JDcGgA72BVyknxDwtaSnwlCnIuXKoSLtEmDdzP5TNnPfTEaoNXdxzL2tKo7DSX3YCVGRMCeU5qYp0p-HzLHZXuzEIduAqjUg_pML6YTG8GCYxmFh5mc7dFaCGNwcE5jJQ7-O_VVIIlohAWy6L68EKJrzxL-TmXnYaVFUj2WVjDFpAk3ARwulbOJ0jDtgR-jcTJV1T1AdbgTUwyw"
        />
        <div>
          <h1 className="font-headline-sm text-headline-sm font-bold text-primary">
            Pro-HR Leave
          </h1>
          <p className="font-label-sm text-label-sm text-on-surface-variant">
            Management System
          </p>
        </div>
      </div>
      {/* Navigation */}
      <nav className="flex-1 py-container-margin px-base flex flex-col gap-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavItem key={item.label} item={item} />
        ))}
      </nav>
      {/* CTA & Footer */}
      <div className="p-container-margin border-t border-outline-variant flex flex-col gap-gutter">
        <button className="w-full bg-primary-container text-on-primary py-2 px-4 rounded font-label-md text-label-md hover:opacity-90 transition-opacity shadow-sm flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Apply for Leave
        </button>
        <div className="flex flex-col gap-2 mt-4">
          {sideActions.map((action) => (
            <a
              key={action.label}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-low transition-colors text-sm"
              href="#"
            >
              <span className="material-symbols-outlined text-[20px]">{action.icon}</span>
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}

function NavItem({ item }: { item: NavItem }) {
  const baseClasses =
    'flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors';
  const classes = item.active
    ? `${baseClasses} bg-surface-container-low text-primary border-r-4 border-primary`
    : `${baseClasses} text-on-surface-variant hover:bg-surface-container-low`;

  return (
    <a className={classes} href="#">
      {item.icon && (
        <span
          className="material-symbols-outlined"
          data-weight={item.active ? 'fill' : undefined}
        >
          {item.icon}
        </span>
      )}
      {item.label}
    </a>
  );
}
