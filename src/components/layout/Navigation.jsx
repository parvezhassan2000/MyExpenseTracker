import React, { useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AuthContext from '../../store/auth-context';
import './Navigation.css';

function Navigation() {
  const authCtx = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const hideNav = !authCtx.isLoggedIn || 
    ['/login', '/signup', '/forgot-password'].includes(location.pathname);

  if (hideNav) return null;

  const handleLogout = () => {
    authCtx.logout();
    navigate('/login', { replace: true });
  };

  return (
    <nav className="app-navigation">
      <div className="nav-content">
        <h1>Expense Tracker</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navigation;