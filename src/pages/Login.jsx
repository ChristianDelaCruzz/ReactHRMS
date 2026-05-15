// src/pages/Login.jsx
import React, { useState } from 'react';
import { supabase } from '../services/supabaseClient';
import '../layouts/Login.css'; // your CSS with split layout

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      alert(error.message);
    } else {
      console.log('Login successful!');
      window.location.href = '/dashboard';
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({ provider: 'google' });
  };

  return (
    <div className="login-container">
      <div className="split-container">
        {/* Left branding side */}
        <div className="branding-section">
          <div className="branding-content">
            <div className="logo-wrapper">
              <img src="./src/assets/Icon2.png" alt="HRMS Logo" className="brand-logo" />
            </div>
            <h1 className="brand-title">
              Empowering Your <br /><span>Workforce.</span>
            </h1>
            <p className="brand-tagline">
              The complete Human Resources Management System for modern teams.
              Manage your identity, payroll, and growth in one place.
            </p>
            <div className="security-badge">
              <span className="pulse-dot"></span>
              <span>Secure Access Enabled</span>
            </div>
          </div>
        </div>

        {/* Right login form side */}
        <div className="login-section">
          <div className="login-card">
            <div className="login-header">
              <h2>Welcome Back</h2>
              <p>Enter your details to access the HR Portal</p>
            </div>

            <form onSubmit={handleLogin} className="login-form">
              <div className="input-group">
                <label htmlFor="email">Work Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="e.g., juandelacruz@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="password">Password</label>
                <div className="password-input-wrapper">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <div className="form-actions">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="/forgot-password" className="forgot-link">
                  Forgot password?
                </a>
              </div>

              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>

              <div className="divider">
                <span>OR</span>
              </div>

              <button type="button" className="btn-google" onClick={handleGoogleLogin}>
                <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
                    fill="#4285F4"
                  />
                  <path
                    d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z"
                    fill="#34A853"
                  />
                  <path
                    d="M3.964 10.706c-.18-.54-.282-1.119-.282-1.706s.102-1.166.282-1.706V4.962H.957C.347 6.177 0 7.55 0 9s.347 2.823.957 4.038l3.007-2.332z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.483 0 2.443 2.017.957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z"
                    fill="#EA4335"
                  />
                </svg>
                Continue with Google
              </button>
            </form>

            <div className="login-footer">
              <p>
                Don't have an account? <a href="/register">Create an account</a>
              </p>
              <div className="copyright">
                © 2026 Human Resource Management System
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;