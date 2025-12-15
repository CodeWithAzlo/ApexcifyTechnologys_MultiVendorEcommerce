import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {useAuthStore} from '../auth/authStore'; 

export default function Navbar() {
  const user = useAuthStore(state => state.user);
  const token = useAuthStore(state => state.token);
  const clearAuth = useAuthStore(state => state.clearAuth);
  const navigate = useNavigate();

  const logout = () => {
    clearAuth();
    navigate('/');
  };

  return (
    <header className="nav-header">
      <div className="nav-container">
        <Link to="/" className="brand">Azlo-Ecommerce</Link>

        <nav className="nav-links">
          <NavLink to="/" end className="nav-link">Home</NavLink>

          {!token && (
            <>
              <NavLink to="/login" className="nav-link">Login</NavLink>
              <NavLink to="/register" className="nav-link">Sign Up</NavLink>
            </>
          )}

          {token && (
            <>
              <NavLink to="/products" className="nav-link">Products</NavLink>
              <NavLink to="/cart" className="nav-link">Cart</NavLink>
              <NavLink to="/orders" className="nav-link">My Orders</NavLink>

              {user?.role === 'vendor' && <NavLink to="/vendor/dashboard" className="nav-link">Vendor</NavLink>}
              {user?.role === 'admin' && <NavLink to="/admin" className="nav-link">Admin</NavLink>}

              <span className="greeting">Hi, {user?.name?.split(' ')[0]}</span>
              <button onClick={logout} className="btn-logout">Logout</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
