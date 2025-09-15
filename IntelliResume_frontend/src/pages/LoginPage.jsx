import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    console.log("Login attempt:", { email, password });
    await new Promise(resolve => setTimeout(resolve, 1000)); 

    if (email === "npb.tech2help@gmail.com" && password === "password") {
      alert("Login successful! Redirecting...");
      navigate('/dashboard'); 
    } else {
      setError("Invalid credentials.");
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-base-100 p-8 rounded-lg shadow-md">
        <div className="text-center mb-8">
          {/* Simple App Name/Logo Placeholder */}
          <Link to="/" className="text-3xl font-bold text-primary hover:text-primary-focus">
            Go Home
          </Link>
          <h2 className="mt-2 text-2xl font-semibold text-base-content">
            Welcome Back!
          </h2>
          <p className="text-sm text-base-content/70">
            Sign in to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-3 bg-error/20 text-error text-sm rounded-md">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-base-content/80 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input input-bordered w-full"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <div className="flex justify-between items-baseline">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-base-content/80 mb-1"
              >
                Password
              </label>
              <Link
                to="/forgot-password" // Dummy link
                className="text-xs text-primary hover:underline"
              >
                Forgot?
              </Link>
            </div>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered w-full"
              placeholder="••••••••"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full"
            >
              {isLoading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                'Sign In'
              )}
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-xs text-base-content/60">
          Don't have an account?{' '}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;