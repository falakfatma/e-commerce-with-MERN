import { Route, Routes, Navigate } from 'react-router';
import { useAppSelector } from './store/hooks';

import UserProfile from './components/UserProfile.tsx';
import RegistrationPage from './pages/RegistrationPage.tsx';
import AdminPanel from './pages/AdminPanel.tsx';
import HomePage from './pages/HomePage.tsx';
import CreateProduct from './components/CreateProducts.tsx';

function App() {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  return (
    <div>
      <Routes>
        {/* Public Route */}
        <Route 
          path='/' 
          element={!isAuthenticated ? <RegistrationPage /> : <Navigate to="/products" />} 
        />
        
        {/* Protected Routes */}
        {isAuthenticated && user ? (
          <>
            <Route path='/profile' element={<UserProfile />} />
            {/* <Route path='/product/:id' element={<CreateProduct />} /> */}
            <Route path='/products' element={<HomePage />} />
            <Route path='/admin' element={<AdminPanel />} />
            
            {/* Redirect any unknown routes to products */}
            <Route path='*' element={<Navigate to="/products" />} />
          </>
        ) : (
          // Redirect unauthenticated users to login
          <Route path='*' element={<Navigate to="/" />} />
        )}
      </Routes>
    </div>
  );
}

export default App;