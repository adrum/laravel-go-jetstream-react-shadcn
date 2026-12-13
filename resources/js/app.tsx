import './bootstrap';
import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { initializeTheme } from '@/Hooks/useAppearance';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

void createInertiaApp({
  pages: './pages',
  title: (title) => `${title} - ${appName}`,
  progress: {
    color: '#4B5563',
  },
});

// Applies the persisted light/dark preference, falling back to the operating
// system setting. shadcn's tokens are gated on a `dark` class, so without this
// the dark palette never activates.
initializeTheme();
