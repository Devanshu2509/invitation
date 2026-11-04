import { LayoutDashboard, ScrollText, Users, Palette, Link as LinkIcon, Settings } from 'lucide-react';

// Dashboard sections, shared by the sidebar and the phone tab bar
export const NAV_ITEMS = [
  { id: 'overview', label: 'Home', icon: LayoutDashboard },
  { id: 'invitations', label: 'Invitations', icon: ScrollText },
  { id: 'guests', label: 'Guests', icon: Users },
  { id: 'demos', label: 'Themes', icon: Palette },
  { id: 'links', label: 'Share', icon: LinkIcon },
  { id: 'settings', label: 'Settings', icon: Settings },
];

// The phone tab bar has room for four; Themes and Settings are reached from Home and the avatar
export const PHONE_TAB_IDS = ['overview', 'invitations', 'guests', 'links'];
