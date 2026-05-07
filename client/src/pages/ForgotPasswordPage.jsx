import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ForgotPasswordPage() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') || 'donor';
  
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState(initialRole);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await forgotPassword(email, role);
      setMessage(res.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5" style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 64px)' }}>
      <Container>
        <div className="mx-auto" style={{ maxWidth: 480, background: 'white', borderRadius: 16, padding: '2.5rem', border: '1px solid var(--border)' }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", marginBottom: '0.3rem' }}>Reset Password</h2>
          <p className="text-muted mb-4" style={{ fontSize: '0.875rem' }}>Enter your email to receive a reset link</p>

          {message && <Alert variant="success" className="py-2">{message}</Alert>}
          {error && <Alert variant="danger" className="py-2">{error}</Alert>}

          {!message && (
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Account Type</Form.Label>
                <Form.Select value={role} onChange={e => setRole(e.target.value)} className="mb-3">
                  <option value="donor">Donor</option>
                  <option value="ngo">NGO</option>
                  <option value="admin">Admin</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Email Address</Form.Label>
                <Form.Control 
                  type="email" 
                  placeholder="you@example.com" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  required 
                />
              </Form.Group>

              <Button type="submit" variant="primary" className="w-100 py-2 mb-3" disabled={loading}>
                {loading ? 'Sending...' : 'Send Reset Link'}
              </Button>
            </Form>
          )}

          <div className="text-center">
            <Link to="/login" style={{ fontSize: '0.875rem', color: 'var(--primary)', textDecoration: 'none', fontWeight: 500 }}>
              ← Back to Login
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
