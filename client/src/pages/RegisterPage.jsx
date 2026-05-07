import React, { useState } from 'react';
import { Container, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LOCATIONS } from '../utils/locations';

export default function RegisterPage() {
  const { registerDonor } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'state') {
      setForm({ ...form, state: value, city: '' });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match');
    }
    setLoading(true);
    try {
      await registerDonor(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5" style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 64px)' }}>
      <Container>
        <div className="mx-auto" style={{ maxWidth: 520, background: 'white', borderRadius: 16, padding: '2.5rem', border: '1px solid var(--border)' }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", marginBottom: '0.3rem' }}>Create Account</h2>
          <p className="text-muted mb-4" style={{ fontSize: '0.875rem' }}>Join thousands of donors making a difference</p>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>First Name</Form.Label>
                  <Form.Control type="text" name="firstName" placeholder="Rahul" value={form.firstName} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Last Name</Form.Label>
                  <Form.Control type="text" name="lastName" placeholder="Sharma" value={form.lastName} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Email Address</Form.Label>
              <Form.Control type="email" name="email" placeholder="rahul@example.com" value={form.email} onChange={handleChange} required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Phone Number</Form.Label>
              <Form.Control type="tel" name="phone" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>State</Form.Label>
                  <Form.Select name="state" value={form.state} onChange={handleChange} required>
                    <option value="">Select State</option>
                    {Object.keys(LOCATIONS).map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>City</Form.Label>
                  <Form.Select name="city" value={form.city} onChange={handleChange} required disabled={!form.state}>
                    <option value="">Select City</option>
                    {form.state && LOCATIONS[form.state].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Password</Form.Label>
              <Form.Control type="password" name="password" placeholder="Min. 8 characters" value={form.password} onChange={handleChange} required minLength={8} />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Confirm Password</Form.Label>
              <Form.Control type="password" name="confirmPassword" placeholder="Re-enter password" value={form.confirmPassword} onChange={handleChange} required />
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100 py-2" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </Form>

          <p className="text-center text-muted mt-3 mb-0" style={{ fontSize: '0.875rem' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 500 }}>Sign In</Link>
          </p>
        </div>
      </Container>
    </div>
  );
}
