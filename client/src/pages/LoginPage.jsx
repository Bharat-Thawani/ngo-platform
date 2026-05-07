import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ROLES = [
  { key: 'donor', label: '🙋 Donor' },
  { key: 'ngo',   label: '🏢 NGO'   },
  { key: 'admin', label: '🛡️ Admin' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [role, setRole]   = useState('donor');
  const [email, setEmail] = useState('');
  const [pass, setPass]   = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, pass, role);
      if (user.role === 'admin')  navigate('/admin');
      else if (user.role === 'ngo') navigate('/ngo-dashboard');
      else navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5" style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 64px)' }}>
      <Container>
        <div className="mx-auto" style={{ maxWidth: 480, background: 'white', borderRadius: 16, padding: '2.5rem', border: '1px solid var(--border)' }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", marginBottom: '0.3rem' }}>Welcome Back</h2>
          <p className="text-muted mb-4" style={{ fontSize: '0.875rem' }}>Sign in to your DonateConnect account</p>

          {/* Role Tabs */}
          <div className="d-flex border rounded-3 overflow-hidden mb-4" style={{ borderColor: 'var(--border)' }}>
            {ROLES.map(r => (
              <button key={r.key} onClick={() => setRole(r.key)}
                style={{ flex: 1, padding: '0.6rem', border: 'none', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", fontSize: '0.875rem', fontWeight: 500,
                  background: role === r.key ? 'var(--primary)' : 'transparent',
                  color: role === r.key ? 'white' : 'var(--text-muted)', transition: 'all 0.2s' }}>
                {r.label}
              </button>
            ))}
          </div>

          {error && <Alert variant="danger" className="py-2">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Email Address</Form.Label>
              <Form.Control type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Password</Form.Label>
              <Form.Control type="password" placeholder="Your password" value={pass} onChange={e => setPass(e.target.value)} required />
            </Form.Group>
            <div className="text-end mb-3">
              <Link 
                to={`/forgot-password?role=${role}`} 
                style={{ fontSize: '0.85rem', color: 'var(--primary)', textDecoration: 'none' }}
              >
                Forgot password?
              </Link>
            </div>
            <Button type="submit" variant="primary" className="w-100 py-2" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </Form>

          {role !== 'admin' && (
            <p className="text-center text-muted mt-3 mb-3" style={{ fontSize: '0.875rem' }}>
              Don't have an account?{' '}
              <Link 
                to={role === 'ngo' ? '/register-ngo' : '/register'} 
                style={{ color: 'var(--primary)', fontWeight: 500 }}
              >
                Sign Up as {role === 'ngo' ? 'NGO' : 'Donor'}
              </Link>
            </p>
          )}

          <div className="rounded p-3" style={{ background: 'var(--primary-light)', fontSize: '0.8rem', color: 'var(--green-800)' }}>
            <strong>Demo credentials:</strong><br />
            Admin: <em>admin@demo.com</em> / <em>admin123</em>
          </div>
        </div>
      </Container>
    </div>
  );
}
