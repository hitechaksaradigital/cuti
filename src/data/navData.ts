export interface NavItem {
  label: string;
  icon: string;
  active?: boolean;
  href?: string;
}

export interface SideAction {
  label: string;
  icon: string;
  href?: string;
}

export const navItems: NavItem[] = [
  { label: 'Dashboard', icon: 'dashboard', active: true },
  { label: 'Leave Requests', icon: 'event_note' },
  { label: 'Calendar', icon: 'calendar_month' },
  { label: 'Team', icon: 'group' },
  { label: 'HR Admin Tools', icon: 'admin_panel_settings' },
];

export const sideActions: SideAction[] = [
  { label: 'Settings', icon: 'settings' },
  { label: 'Logout', icon: 'logout' },
];
