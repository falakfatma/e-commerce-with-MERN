import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router' // Import BrowserRouter
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store/store';
import './index.css'
import App from './App.tsx'
import { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
    <BrowserRouter> 
      <App />
      <Toaster/>
    </BrowserRouter>
    </PersistGate>
    </Provider>
  </StrictMode>,
)
