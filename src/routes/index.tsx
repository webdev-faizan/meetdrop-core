import { createBrowserRouter } from 'react-router-dom';
import { Home } from '../pages/Home';
import { UiPreview } from '../pages/dev/UiPreview';

export const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  // Component preview — only available while developing
  ...(import.meta.env.DEV ? [{ path: '/dev/ui', element: <UiPreview /> }] : []),
]);
