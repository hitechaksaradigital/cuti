import { Link, useLocation } from 'react-router-dom';
import type { NavItem, FooterAction } from '../../data/navData';

interface SidebarProps {
  avatar?: React.ReactNode;
  title?: string;
  subtitle?: string;
  navItems: NavItem[];
  ctaButton?: React.ReactNode;
  ctaPosition?: 'top' | 'bottom';
  footerActions: FooterAction[];
}

export function Sidebar({
  avatar,
  title = 'Pro-HR Leave',
  subtitle = 'Management System',
  navItems,
  ctaButton,
  ctaPosition = 'bottom',
  footerActions,
}: SidebarProps) {
  const location = useLocation();

  const defaultAvatar = (
    <img
      alt="User profile picture"
      className="w-10 h-10 rounded-full object-cover"
      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTbjDxiQTvWPZmsj87s2Aue1wplujzFrvxXr1CZl9JDcGgA72BVyknxDwtaSnwlCnIuXKoSLtEmDdzP5TNnPfTEaoNXdxzL2tKo7DSX3YCVGRMCeU5qYp0p-HzLHZXuzEIduAqjUg_pML6YTG8GCYxmFh5mc7dFaCGNwcE5jJQ7-O_VVIIlohAWy6L68EKJrzxL-TmXnYaVFUj2WVjDFpAk3ARwulbOJ0jDtgR-jcTJV1T1AdbgTUwyw"
    />
  );

  return (
    <aside className="hidden md:flex flex-col h-full bg-surface shadow-sm border-r border-outline-variant w-[260px] h-screen sticky top-0 z-30 flex-shrink-0">
      {/* Header */}
      <div className="p-container-margin border-b border-outline-variant flex items-center gap-3">
        {avatar ?? defaultAvatar}
        <div>
          <h1 className="font-headline-sm text-headline-sm font-bold text-primary">{title}</h1>
          <p className="font-label-sm text-label-sm text-on-surface-variant">{subtitle}</p>
        </div>
      </div>

      {/* CTA button at top (form variant) */}
      {ctaButton && ctaPosition === 'top' && (
        <div className="px-container-margin py-base mt-4">{ctaButton}</div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-base py-4 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const baseClasses =
            'flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors';
          const classes = isActive
            ? `${baseClasses} text-primary font-bold border-r-4 border-primary bg-surface-container-low`
            : `${baseClasses} text-on-surface-variant hover:bg-surface-container-low`;

          return (
            <Link key={item.path} to={item.path} className={classes}>
              <span
                className="material-symbols-outlined"
                data-weight={isActive ? 'fill' : undefined}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* CTA & Footer */}
      <div className="border-t border-outline-variant p-base">
        {ctaButton && ctaPosition === 'bottom' && ctaButton}
        <div className={`flex flex-col gap-2 ${ctaPosition === 'bottom' && ctaButton ? 'mt-4' : ''}`}>
          {footerActions.map((action) => (
            <Link
              key={action.label}
              to={action.href ?? '#'}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                action.variant === 'danger'
                  ? 'text-error hover:bg-error-container'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{action.icon}</span>
              {action.label}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
