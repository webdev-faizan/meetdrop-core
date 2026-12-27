import { createRoot } from 'react-dom/client';
import { initTheme } from '@meetdrop/react-ui';
import { App } from './App.tsx';

initTheme();

createRoot(document.getElementById('root')!).render(<App />);
