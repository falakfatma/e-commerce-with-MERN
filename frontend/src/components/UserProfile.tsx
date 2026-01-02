import { useAppSelector, useAppDispatch } from '../store/hooks';
import { logout } from '../store/slices/authSlice';
import { persistor } from '../store/store';
import { toast } from 'react-hot-toast';

function UserProfile() {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  const handleLogout = async () => {
    try {
      // Call backend logout if needed
      await fetch("http://localhost:5001/api/logout", {
        method: "POST",
        credentials: 'include'
      });
    } catch (err) {
      console.error("Logout error:", err);
    }
    
    // Clear Redux state
    dispatch(logout());
    
    // Clear persisted state from localStorage
    persistor.purge();
    
    toast.success("Logged out successfully");
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-bold mb-2">Welcome back!</h3>
      <p className="text-gray-700">Name: {user.username}</p>
      <p className="text-gray-700">Email: {user.email}</p>
      <button
        onClick={handleLogout}
        className="mt-4 btn btn-error text-white"
      >
        Logout
      </button>
    </div>
  );
}

export default UserProfile;