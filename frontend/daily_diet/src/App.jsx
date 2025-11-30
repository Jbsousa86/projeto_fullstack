import { BrowserRouter } from 'react-router-dom';
import { Router } from './routes';
import { UserProvider } from './contexts/UserContext';
import './styles/global.css';

export function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <Router />
      </UserProvider>
    </BrowserRouter>
  );
}
