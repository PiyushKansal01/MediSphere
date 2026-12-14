import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './app/App';
import { store } from './app/store';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <AppProvider><AuthProvider>
      <App />
    </AuthProvider></AppProvider>
  </Provider>
);
