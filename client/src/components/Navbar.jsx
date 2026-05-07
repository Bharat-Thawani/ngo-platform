import React from 'react';
import { Navbar as BSNavbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return null;
    if (user.role === 'admin') return '/admin';
    if (user.role === 'ngo') return '/ngo-dashboard';
    return '/dashboard';
  };

  return (
    <BSNavbar bg="white" expand="lg" sticky="top" className="border-bottom shadow-sm" style={{ height: 64 }}>
      <Container fluid className="px-4">
        {/* Brand */}
        <BSNavbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 text-decoration-none">
          <div className="logo-icon">🤝</div>
          <span className="navbar-brand-text">Donate<span>Connect</span></span>
        </BSNavbar.Brand>

        <BSNavbar.Toggle aria-controls="main-nav" />

        <BSNavbar.Collapse id="main-nav">
          {/* Nav Links */}
          <Nav className="mx-auto gap-3">
            <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'text-primary fw-semibold' : 'text-muted'}>Home</Nav.Link>
            <Nav.Link as={Link} to="/ngos" className={location.pathname === '/ngos' ? 'text-primary fw-semibold' : 'text-muted'}>Find NGOs</Nav.Link>
            <Nav.Link as={Link} to="/register-ngo" className={location.pathname === '/register-ngo' ? 'text-primary fw-semibold' : 'text-muted'}>Register NGO</Nav.Link>
            <Nav.Link as={Link} to="/contact" className={location.pathname === '/contact' ? 'text-primary fw-semibold' : 'text-muted'}>Contact Us</Nav.Link>
            <Nav.Link as={Link} to="/about" className={location.pathname === '/about' ? 'text-primary fw-semibold' : 'text-muted'}>About Us</Nav.Link>
          </Nav>

          {/* Actions */}
          <div className="d-flex gap-2 align-items-center">
            {user ? (
              <>
                <Button variant="outline-primary" size="sm" as={Link} to={getDashboardLink()} className="d-flex align-items-center gap-2">
                  <span>{user.role === 'admin' ? '🛡️ Admin' : user.role === 'ngo' ? `🏢 ${user.name}` : `👤 ${user.firstName}`}</span>
                </Button>
                <Button variant="primary" size="sm" onClick={handleLogout}>Logout</Button>
              </>
            ) : (
              <>
                <Button variant="outline-primary" size="sm" as={Link} to="/login">Login</Button>
                <Button variant="primary" size="sm" as={Link} to="/register">Sign Up</Button>
              </>
            )}
          </div>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}
