import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = role === 'admin' ? 'Admin' : email.split('@')[0];
    login({ name, email, role });
    navigate(role === 'admin' ? '/dashboard' : '/user-dashboard');
  };

  return (
    <>
      <Header />

      <main className="page flex-center">
        <div className="form-container">
          <h2 className="text-center">Welcome to VoltRider E-Bikes</h2>
          <p className="text-center mb-4">Sign in to your account to continue.</p>

          <form id="login-form" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="role">Login As</label>
              <div className="select-container">
                <select
                  id="role"
                  name="role"
                  required
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'user' | 'admin')}
                >
                  <option value="user">Normal User</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                required
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="mt-4">
              <button type="submit" className="w-full">Sign In</button>
            </div>
            <div className="text-center mt-4">
              <p>
                Don't have an account?{' '}
                <Link to="/signup" className="link-button">Sign up</Link>
              </p>
            </div>
          </form>
        </div>
      </main>

      <Footer minimal />
    </>
  );
}
