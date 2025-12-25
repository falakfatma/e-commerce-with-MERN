import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router' // Import BrowserRouter
import './index.css'
import App from './App.tsx'
import { Toaster } from 'react-hot-toast';
import { store } from './store/store.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
    <BrowserRouter> 
      <App />
      <Toaster/>
    </BrowserRouter>
    </Provider>
  </StrictMode>,
)
