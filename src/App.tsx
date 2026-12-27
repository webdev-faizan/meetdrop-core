import { RouterProvider } from 'react-router-dom';
import '@/ui/styles.css';
import { router } from './routes';

export const App = () => <RouterProvider router={router} />;
