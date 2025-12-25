import { useState } from 'react';
import { useAppDispatch } from '../store/hooks';
import { setCredentials, setLoading } from '../store/slices/authSlice';
import { toast } from 'react-hot-toast'; // or your toast library

function RegistrationPage() {
  const dispatch = useAppDispatch();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const formData = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    dispatch(setLoading(true));
    
    try {
      const response = await fetch("http://localhost:5001/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify(data)
      });
      
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server did not return JSON");
      }
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || "Registration failed");
      }
      
      // Save user data to Redux store
      dispatch(setCredentials({
        user: result.user,
        token: result.token
      }));
      
      toast.success("Account Created Successfully");
      
      // Clear form
      setData({ name: "", email: "", password: "" });
      
    } catch (err) {
      dispatch(setLoading(false));
      toast.error(err instanceof Error ? err.message : "An error occurred");
      console.error("Registration error:", err);
    }
  };

  return (
    <div className='h-screen flex'>
      {/* Create my account */}
      <div className='ml-5 w-[50%] p-6 border border-gray-300 rounded-lg shadow-lg bg-[#e0e6ea]'>
        <h2 className='text-2xl font-medium mb-1 text-center'>
          welcome to <span className='text-blue-400'>Scatch</span>
        </h2>
        <h3 className='mb-2 pl-6 font-bold'>create your account</h3>
        <form className='space-y-4' onSubmit={formData}>
          <div>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="input input-ghost bg-white w-full"
              value={data.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="input input-ghost bg-white w-full"
              value={data.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="input input-ghost bg-white w-full"
              value={data.password}
              onChange={handleChange}
              required
              minLength={6}
            />
          </div>
          <button
            type="submit"
            className="btn btn-active btn-info text-white font-light w-full"
          >
            Create My Account
          </button>
        </form>
      </div>

      <p className="btn btn-active btn-info text-white font-light rounded-4xl m-auto mx-1.5">
        or
      </p>

      {/* Login Component */}
      <div className='ml-5 w-[50%] p-6 m-auto'>
        <LoginComponent />
      </div>
    </div>
  );
}


// Login Component
function LoginComponent() {
  const dispatch = useAppDispatch();
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    dispatch(setLoading(true));
    
    try {
      const response = await fetch("http://localhost:5001/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include', // Important for cookies
        body: JSON.stringify(data)
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server did not return JSON");
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Login failed");
      }

      // Save user data to Redux store
      dispatch(setCredentials({
        user: result.user,
        token: result.token
      }));

      toast.success("Login Successfully");

      // Clear form
      setData({ email: "", password: "" });

    } catch (err) {
      dispatch(setLoading(false));
      toast.error(err instanceof Error ? err.message : "Login failed");
      console.error("Login error:", err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({
      ...data,
      [e.target.name]: e.target.value  // FIXED: was e.target.type
    });
  };

  return (
    <div>
      <h2 className='text-2xl font-medium mb-1'>Login to your account</h2>
      <form className='space-y-4' onSubmit={submit}>
        <div>
          <input 
            type="email" 
            name="email"  // ADDED: name attribute
            placeholder="Email" 
            className="input border border-gray-300 input-ghost bg-white w-full" 
            value={data.email} 
            onChange={handleChange} 
            required
          />
        </div>
        <div>
          <input 
            type="password" 
            name="password"  // ADDED: name attribute
            placeholder="Password" 
            className="input border border-gray-300 input-ghost bg-white w-full" 
            value={data.password} 
            onChange={handleChange} 
            required
          />
        </div>
        <button 
          type="submit"
          className="btn btn-active btn-info text-white font-light w-full"
        >
          Login
        </button>
      </form>
    </div>
  );
}
export default RegistrationPage