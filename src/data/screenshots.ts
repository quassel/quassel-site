export interface ScreenshotItem {
  id: string;
  title: string;
  platform: string;
  description: string;
  src: string;
  legacy?: boolean;
}

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'dark-quassel-kde',
    title: 'More Dark Quassel',
    platform: 'Linux / KDE',
    description: 'Quassel IRC running with a dark custom stylesheet on KDE.',
    src: '/images/screenshots/dark-quassel-kde.png',
    legacy: true,
  },
  {
    id: 'quassel-windows7',
    title: 'Quassel on Windows',
    platform: 'Windows',
    description: 'The default light Quassel theme on Windows showing dockable chat lists and nicklist.',
    src: '/images/screenshots/quassel-windows7.png',
    legacy: true,
  },
  {
    id: 'dark-quassel-kde4',
    title: 'Dark Quassel Theme',
    platform: 'Linux / KDE',
    description: 'Custom dark theme showcasing flexible dockable panels and custom chat views.',
    src: '/images/screenshots/dark-quassel-kde4.png',
    legacy: true,
  },
  {
    id: 'quassel-macos-slick',
    title: 'Slick Quassel on macOS',
    platform: 'macOS',
    description: 'Quassel Client running natively on macOS with custom styling.',
    src: '/images/screenshots/quassel-macos-slick.png',
    legacy: true,
  },
  {
    id: 'quassel-macos',
    title: 'Quassel on macOS (Default)',
    platform: 'macOS',
    description: 'Classic native macOS integration with clean channel list and topic bar.',
    src: '/images/screenshots/quassel-macos.png',
    legacy: true,
  },
  {
    id: 'quassel-vista',
    title: 'Quassel on Windows (Classic)',
    platform: 'Windows',
    description: 'Historical screenshot of Quassel on Windows Vista.',
    src: '/images/screenshots/quassel-vista.jpg',
    legacy: true,
  },
];
