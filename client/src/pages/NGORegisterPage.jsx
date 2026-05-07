import React, { useState } from 'react';
import { Container, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { LOCATIONS } from '../utils/locations';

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'state') {
      setForm({ ...form, state: value, city: '' });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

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
    <div className="d-flex" style={{ minHeight: 'calc(100vh - 64px)' }}>
      {/* ── Left Sidebar: Brand & Info ── */}
      <div className="d-none d-lg-flex flex-column justify-content-between p-5 text-white position-relative overflow-hidden" 
           style={{ width: '40%', background: 'linear-gradient(135deg, #27500A, #3B6D11)' }}>
        
        {/* Background Image Overlay */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.15, background: 'url(/ngo-side.png) center/cover no-repeat' }} />
        
        <div style={{ position: 'relative', zIndex: 2 }}>
          <h1 className="display-4 fw-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.2 }}>
            Join the movement <br /> for social good.
          </h1>
          
          <p className="lead opacity-75 mb-5" style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
            "Alone we can do so little; together we can do so much." <br /> 
            <span className="small opacity-75">— Helen Keller</span>
          </p>

          <div className="d-flex flex-column gap-4 mt-5">
            {[
              { icon: '🛡️', title: 'Verified Status', desc: 'Gain trust with our verified organization badge.' },
              { icon: '👥', title: 'Reach Thousands', desc: 'Connect with donors looking for your specific needs.' },
              { icon: '📊', title: 'Manage Requests', desc: 'Track and manage donation requests in one place.' }
            ].map(benefit => (
              <div key={benefit.title} className="d-flex gap-3 align-items-start">
                <div style={{ fontSize: '1.5rem' }}>{benefit.icon}</div>
                <div>
                  <h6 className="mb-1">{benefit.title}</h6>
                  <p className="small opacity-75 mb-0">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="small opacity-50 mt-auto" style={{ position: 'relative', zIndex: 2 }}>
          © {new Date().getFullYear()} DonateConnect. Strengthening communities together.
        </div>
      </div>

      {/* ── Right Column: Form ── */}
      <div className="flex-grow-1 p-4 p-md-5 overflow-auto" style={{ background: 'var(--bg)' }}>
        <div className="mx-auto" style={{ maxWidth: 650 }}>
          <div className="mb-5 d-lg-none text-center">
            <div className="logo-icon mx-auto mb-3">🤝</div>
            <h2 className="fw-bold">DonateConnect</h2>
          </div>

          <div className="bg-white p-4 p-md-5 rounded-4 border shadow-sm">
            <h2 className="fw-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Register Your NGO</h2>
            <p className="text-muted mb-4">Complete the form below to apply for a verified NGO account.</p>

            {error && <Alert variant="danger" className="rounded-3 border-0 shadow-sm">{error}</Alert>}
            {success && (
              <div className="text-center py-4">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                <h4 className="fw-bold text-success mb-2">Application Submitted!</h4>
                <p className="text-muted mb-4">{success}</p>
                <Button variant="outline-primary" onClick={() => window.location.href = '/'}>Back to Home</Button>
              </div>
            )}

            {!success && (
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">Organization Name</Form.Label>
                  <Form.Control size="lg" type="text" name="name" placeholder="e.g., Hope Foundation" value={form.name} onChange={handleChange} required />
                </Form.Group>

                <Row className="g-3 mb-4">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">Registration Number</Form.Label>
                      <Form.Control type="text" name="registrationNumber" placeholder="Govt. Reg. No." value={form.registrationNumber} onChange={handleChange} required />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">Year Established</Form.Label>
                      <Form.Control type="number" name="yearEstablished" placeholder="2005" value={form.yearEstablished} onChange={handleChange} required />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-4">
                  <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">Full Address</Form.Label>
                  <Form.Control as="textarea" rows={2} name="address" placeholder="Physical location of your HQ" value={form.address} onChange={handleChange} required />
                </Form.Group>

                <Row className="g-3 mb-4">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">State</Form.Label>
                      <Form.Select name="state" value={form.state} onChange={handleChange} required>
                        <option value="">Select State</option>
                        {Object.keys(LOCATIONS).map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">City</Form.Label>
                      <Form.Select name="city" value={form.city} onChange={handleChange} required disabled={!form.state}>
                        <option value="">Select City</option>
                        {form.state && LOCATIONS[form.state].map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-3 mb-4">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">Contact Number</Form.Label>
                      <Form.Control type="tel" name="contact" placeholder="+91 98765 43210" value={form.contact} onChange={handleChange} required />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">Official Email</Form.Label>
                      <Form.Control type="email" name="email" placeholder="contact@organization.org" value={form.email} onChange={handleChange} required />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-4">
                  <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">Accepted Donation Types</Form.Label>
                  <div className="d-flex flex-wrap gap-2 pt-1">
                    {TYPES.map(t => (
                      <div key={t} 
                        className={`tag cursor-pointer ${form.acceptedTypes.includes(t) ? 'tag-green' : 'border text-muted opacity-50'}`}
                        style={{ cursor: 'pointer', padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                        onClick={() => handleTypeChange(t)}>
                        {t}
                      </div>
                    ))}
                  </div>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">Organization Description</Form.Label>
                  <Form.Control as="textarea" rows={3} name="description" placeholder="Tell donors about your mission..." value={form.description} onChange={handleChange} required />
                </Form.Group>

                <Row className="g-3 mb-5">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">Password</Form.Label>
                      <Form.Control type="password" name="password" placeholder="Create password" value={form.password} onChange={handleChange} required minLength={8} />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-muted fw-semibold small text-uppercase ls-wide">Confirm Password</Form.Label>
                      <Form.Control type="password" name="confirmPassword" placeholder="Re-enter password" value={form.confirmPassword} onChange={handleChange} required />
                    </Form.Group>
                  </Col>
                </Row>

                <Button type="submit" variant="primary" className="w-100 py-3 fw-bold shadow-sm" disabled={loading} style={{ borderRadius: 12 }}>
                  {loading ? 'Submitting Application...' : 'Submit Registration for Review'}
                </Button>
                
                <p className="text-center mt-4 small text-muted">
                  Already have an account? <Link to="/login" className="text-primary text-decoration-none fw-semibold">Log in</Link>
                </p>
              </Form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
