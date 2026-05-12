import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    logout();
    navigate('/');
  };

  const dashboardPath =
    user?.role === 'admin' ? '/dashboard' : '/user-dashboard';

  return (
    <nav style={{ position: 'relative' }}>
      <Link to="/">VoltRider E-Bikes</Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle navigation menu"
      >
        ☰
      </button>

      <ul className={menuOpen ? 'open' : ''}>
        <li>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        </li>

        <li className="dropdown">
          <Link to="/products">Search Bikes ▼</Link>
          <div className="dropdown-menu">
            <Link to="/categories" onClick={() => setMenuOpen(false)}>By Category</Link>
            <Link to="/price" onClick={() => setMenuOpen(false)}>By Price</Link>
            <Link to="/advanced-search" onClick={() => setMenuOpen(false)}>Advanced Search</Link>
          </div>
        </li>

        <li>
          <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
        </li>
        <li>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
        </li>
        <li>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
        </li>

        {user && (
          <li>
            <Link to={dashboardPath} onClick={() => setMenuOpen(false)}>
              Dashboard
            </Link>
          </li>
        )}

        <li>
          <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart</Link>
        </li>

        <li className="dropdown" id="auth-dropdown">
          <a href="#">
            {user ? `Hello, ${user.name} ▼` : 'Account ▼'}
          </a>
          <div className="dropdown-menu" id="auth-menu">
            {user ? (
              <>
                {user.role === 'admin' && (
                  <>
                    <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
                      Dashboard (Admin)
                    </Link>
                    <Link to="/admin-settings" onClick={() => setMenuOpen(false)}>
                      Admin Settings
                    </Link>
                  </>
                )}
                {user.role !== 'admin' && (
                  <Link to="/user-dashboard" onClick={() => setMenuOpen(false)}>
                    Dashboard
                  </Link>
                )}
                <a href="#" onClick={handleLogout}>Logout</a>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign Up</Link>
              </>
            )}
          </div>
        </li>
      </ul>
    </nav>
  );
}
