import React, { useState } from 'react';
import { Container, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import axios from 'axios';

const TYPES = ['Clothes', 'Food', 'Books', 'Medicine', 'Electronics', 'Furniture'];

export default function NGORegisterPage() {
  const [form, setForm] = useState({
    name: '',
    registrationNumber: '',
    yearEstablished: '',
    address: '',
    city: '',
    state: '',
    contact: '',
    email: '',
    password: '',
    confirmPassword: '',
    description: '',
    acceptedTypes: [],
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleTypeChange = (type) => {
    const updated = form.acceptedTypes.includes(type)
      ? form.acceptedTypes.filter(t => t !== type)
      : [...form.acceptedTypes, type];
    setForm({ ...form, acceptedTypes: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match');
    }
    setLoading(true);
    try {
      await axios.post('/api/ngos/register', form);
      setSuccess('Registration submitted! Our admin team will review your application within 2–3 business days.');
      window.scrollTo(0, 0);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5" style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 64px)' }}>
      <Container>
        <div className="mx-auto" style={{ maxWidth: 620, background: 'white', borderRadius: 16, padding: '2.5rem', border: '1px solid var(--border)' }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", marginBottom: '0.3rem' }}>Register Your NGO</h2>
          <p className="text-muted mb-4" style={{ fontSize: '0.875rem' }}>Fill in your organization details. Registrations are reviewed by our admin team.</p>

          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          {!success && (
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Organization Name</Form.Label>
                <Form.Control type="text" name="name" placeholder="e.g., Hope Foundation" value={form.name} onChange={handleChange} required />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Registration Number</Form.Label>
                    <Form.Control type="text" name="registrationNumber" placeholder="Govt. Reg. No." value={form.registrationNumber} onChange={handleChange} required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Year Established</Form.Label>
                    <Form.Control type="number" name="yearEstablished" placeholder="2005" value={form.yearEstablished} onChange={handleChange} required />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Organization Address</Form.Label>
                <Form.Control as="textarea" rows={2} name="address" placeholder="Full address..." value={form.address} onChange={handleChange} required />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>City</Form.Label>
                    <Form.Control type="text" name="city" placeholder="Mumbai" value={form.city} onChange={handleChange} required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>State</Form.Label>
                    <Form.Control type="text" name="state" placeholder="Maharashtra" value={form.state} onChange={handleChange} required />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Contact Number</Form.Label>
                    <Form.Control type="tel" name="contact" placeholder="+91 98765 43210" value={form.contact} onChange={handleChange} required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Official Email</Form.Label>
                    <Form.Control type="email" name="email" placeholder="contact@organization.org" value={form.email} onChange={handleChange} required />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Accepted Donation Types</Form.Label>
                <div className="d-flex flex-wrap gap-2">
                  {TYPES.map(t => (
                    <Form.Check key={t} type="checkbox" label={t} id={`type-${t}`} checked={form.acceptedTypes.includes(t)} onChange={() => handleTypeChange(t)} />
                  ))}
                </div>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Organization Description</Form.Label>
                <Form.Control as="textarea" rows={3} name="description" placeholder="Tell donors about your mission..." value={form.description} onChange={handleChange} required />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Password</Form.Label>
                    <Form.Control type="password" name="password" placeholder="Create password" value={form.password} onChange={handleChange} required minLength={8} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-4">
                    <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Confirm Password</Form.Label>
                    <Form.Control type="password" name="confirmPassword" placeholder="Re-enter password" value={form.confirmPassword} onChange={handleChange} required />
                  </Form.Group>
                </Col>
              </Row>

              <Button type="submit" variant="primary" className="w-100 py-2" disabled={loading}>
                {loading ? 'Submitting Application...' : 'Submit for Review'}
              </Button>
            </Form>
          )}
        </div>
      </Container>
    </div>
  );
}
