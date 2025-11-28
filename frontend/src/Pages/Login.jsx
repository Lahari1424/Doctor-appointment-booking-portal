import React, { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppContext } from '../Context/AppContext';
import { auth } from '../utils/api';

const Login = () => {
  const location = useLocation();
  const [state, setState] = useState(location.state?.initialState || 'Login'); // 'Sign Up', 'Login', 'Forgot Password'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('patient'); // 'patient' or 'doctor'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const navigate = useNavigate();
  const { setIsAuthenticated, setUserProfile } = useContext(AppContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (state === 'Forgot Password') {
        alert('Password reset successful!');
        setState('Login');
      } 
      else if (state === 'Login') {
        if (!email || !password) {
          setError('Please enter valid credentials');
          return;
        }

        const { data } = role === 'doctor'
          ? await auth.loginDoctor({ email, password })
          : await auth.loginPatient({ email, password });

        if (!data?.token) {
          setError('Invalid login response from server');
          return;
        }

        localStorage.setItem('token', data.token);
        localStorage.setItem('role', role);
        
        setIsAuthenticated(true);
        setUserProfile({ ...data[role], role });
        navigate('/home');
      } 
      else if (state === 'Sign Up') {
        if (!name || !email || !password || (role === 'patient' && !phone)) {
          setError('Please fill all required fields');
          return;
        }

        await (role === 'doctor'
          ? auth.registerDoctor({ name, email, password })
          : auth.registerPatient({ name, email, password, phone }));

        alert('Account created successfully! Please log in.');
        setState('Login');
        setName('');
        setEmail('');
        setPassword('');
        setPhone('');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="min-h-[80vh] flex items-center" onSubmit={onSubmitHandler}>
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg">
        <p className="text-2xl font-semibold">
          {state === 'Sign Up' ? 'Create Account' : state === 'Login' ? 'Login' : 'Reset Password'}
        </p>

        {error && (
          <div className="w-full p-3 text-red-500 bg-red-50 rounded-md">
            {error}
          </div>
        )}

        <div className="w-full flex gap-2 mb-2">
          <button
            type="button"
            onClick={() => setRole('patient')}
            className={`flex-1 py-2 px-4 rounded ${
              role === 'patient' 
                ? 'bg-primary text-white' 
                : 'bg-gray-100'
            }`}
          >
            Patient
          </button>
          <button
            type="button"
            onClick={() => setRole('doctor')}
            className={`flex-1 py-2 px-4 rounded ${
              role === 'doctor' 
                ? 'bg-primary text-white' 
                : 'bg-gray-100'
            }`}
          >
            Doctor
            </button>
      
        </div>

        <p>
          {state === 'Sign Up'
            ? 'Please Sign Up to book Appointment'
            : state === 'Login'
            ? 'Please Log in to book Appointment'
            : 'Enter your email and new password to reset'}
        </p>

        {state === 'Sign Up' && (
          <>
            <div className="w-full">
              <p>Full Name</p>
              <input
                className="border border-zinc-300 rounded w-full p-2 mt-1"
                type="text"
                onChange={(e) => setName(e.target.value)}
                value={name}
                required
              />
            </div>
            <div className="w-full">
              <p>Phone Number</p>
              <input
                className="border border-zinc-300 rounded w-full p-2 mt-1"
                type="tel"
                onChange={(e) => setPhone(e.target.value)}
                value={phone}
                required
              />
            </div>
          </>
        )}

        <div className="w-full">
          <p>Email</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 mt-1"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>

        {(state === 'Login' || state === 'Sign Up') && (
          <div className="w-full">
            <p>Password</p>
            <input
              className="border border-zinc-300 rounded w-full p-2 mt-1"
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
          </div>
        )}

        {state === 'Forgot Password' && (
          <div className="w-full">
            <p>New Password</p>
            <input
              className="border border-zinc-300 rounded w-full p-2 mt-1"
              type="password"
              onChange={(e) => setNewPassword(e.target.value)}
              value={newPassword}
              required
            />
          </div>
        )}

        <button 
          disabled={loading}
          className={`bg-primary text-white w-full py-2 rounded-md text-base ${
            loading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {state === 'Sign Up'
            ? 'Create Account'
            : state === 'Login'
            ? 'Login'
            : 'Reset Password'}
          {loading && '...'}
        </button>

        {state === 'Sign Up' && (
          <p>
            Already have an account?
            <span
              onClick={() => setState('Login')}
              className="text-primary underline cursor-pointer"
            >
              {' '}Login here
            </span>
          </p>
        )}

        {state === 'Login' && (
          <>
            <p>
              Create a new account?
              <span
                onClick={() => setState('Sign Up')}
                className="text-primary underline cursor-pointer"
              >
                {' '}Click here
              </span>
            </p>
            <p>
              Forgot your password?
              <span
                onClick={() => setState('Forgot Password')}
                className="text-primary underline cursor-pointer"
              >
                {' '}Reset here
              </span>
            </p>
          </>
        )}

        {state === 'Forgot Password' && (
          <p>
            Back to login?
            <span
              onClick={() => setState('Login')}
              className="text-primary underline cursor-pointer"
            >
              {' '}Click here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
