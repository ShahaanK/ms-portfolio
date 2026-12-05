import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './App';
import './styles/globals.css';

export const createRoot = ViteReactSSG({
  basename: import.meta.env.BASE_URL,
  routes,
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  },
});
