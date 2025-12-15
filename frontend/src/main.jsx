import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './styles/base.css';
import './styles/navbar.css';
import './styles/forms.css';
import './styles/products.css';
import './styles/vendor.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 2
    }
  }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      {/* Global Toaster — customize appearance here */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '10px',
            background: '#111827',
            color: '#ffffff',
            padding: '12px 16px',
            boxShadow: '0 8px 30px rgba(2,6,23,0.4)'
          },
          success: {
            icon: '✅'
          },
          error: {
            icon: '❌'
          },
          loading: {
            icon: '⏳'
          }
        }}
      />

      <App />
    </QueryClientProvider>
  </React.StrictMode>
);
