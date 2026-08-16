export interface NavItem {
  label: string;
  icon: string;
  path: string;
}

export interface FooterAction {
  label: string;
  icon: string;
  href?: string;
  variant?: 'default' | 'danger';
}

export const navItems: NavItem[] = [
  { label: 'Dashboard', icon: 'dashboard', path: '/' },
  { label: 'Leave Requests', icon: 'event_note', path: '/cuti' },
  { label: 'Calendar', icon: 'calendar_month', path: '/calendar' },
  { label: 'Team', icon: 'group', path: '/team' },
  { label: 'HR Admin Tools', icon: 'admin_panel_settings', path: '/hr' },
];

export const footerActions: FooterAction[] = [
  { label: 'Settings', icon: 'settings', variant: 'default' },
  { label: 'Logout', icon: 'logout', variant: 'danger' },
];
