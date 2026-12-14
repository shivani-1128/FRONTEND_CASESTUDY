import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const successMessage = location.state?.message;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const matchedUser = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );

    if (!matchedUser) {
      setError('Invalid email or password. Please register first.');
      return;
    }

    setError('');
    onLogin({ fullName: matchedUser.fullName, email: matchedUser.email });
    navigate('/user-details');
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <h1>Login</h1>
        {successMessage && <p className="success">{successMessage}</p>}

        <form onSubmit={handleSubmit} noValidate>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
            />
          </label>

          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn-primary full-width">
            Login
          </button>
        </form>

        <p className="switch-text">
          Don&apos;t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
