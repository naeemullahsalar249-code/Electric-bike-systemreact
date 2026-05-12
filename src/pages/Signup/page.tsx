import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';
import { useAuth } from '../../context/AuthContext';

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    login({ name, email, role });
    navigate(role === 'admin' ? '/dashboard' : '/user-dashboard');
  };

  return (
    <>
      <Header />

      <main className="page flex-center">
        <div className="form-container">
          <h2 className="text-center">Create an Account</h2>
          <p className="text-center mb-4">Join VoltRider to track your orders and checkout faster.</p>

          <form id="signup-form" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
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
              <label htmlFor="role">Account Type</label>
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
            <div>
              <label htmlFor="confirm_password">Confirm Password</label>
              <input
                type="password"
                id="confirm_password"
                name="confirm_password"
                required
                placeholder="********"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <div className="mt-4">
              <button type="submit" className="w-full">Sign Up</button>
            </div>
            <div className="text-center mt-4">
              <p>
                Already have an account?{' '}
                <Link to="/login" className="link-button">Log in</Link>
              </p>
            </div>
          </form>
        </div>
      </main>

      <Footer minimal />
    </>
  );
}
