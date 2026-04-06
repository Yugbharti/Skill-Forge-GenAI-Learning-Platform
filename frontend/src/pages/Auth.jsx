import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    let result;
    if (isLogin) {
      result = await login(email, password);
    } else {
      result = await register(username, email, password);
    }

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-full pt-12">
      <div className="p-8 pb-12 w-full max-w-md bg-stone-100 dark:bg-stone-800 border-4 border-stone-800 dark:border-stone-300 shadow-[8px_8px_0_0_rgba(0,0,0,1)] dark:shadow-[8px_8px_0_0_rgba(255,255,255,1)] rounded-xl transition-colors duration-300">
        <h2 className="text-4xl text-center mb-6 font-bold text-stone-800 dark:text-stone-100">{isLogin ? 'Login' : 'Sign Up'}</h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-200 text-red-800 border-2 border-red-800 dark:border-red-400 font-bold rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 bg-white dark:bg-stone-900 border-2 border-stone-800 dark:border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent transition-all"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-white dark:bg-stone-900 border-2 border-stone-800 dark:border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent transition-all"
            required
          />
          
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 bg-white dark:bg-stone-900 border-2 border-stone-800 dark:border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent transition-all"
            required
          />

          <button
            type="submit"
            className="mt-4 px-6 py-3 bg-accent-primary text-black font-bold text-2xl border-4 border-black hover:-translate-y-1 hover:shadow-lg transition-all rounded shadow-[4px_4px_0_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_0_rgba(255,255,255,0.3)]"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-6 text-center text-stone-600 dark:text-stone-400">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-accent-primary font-bold underline hover:text-accent-secondary transition-colors"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Auth;
