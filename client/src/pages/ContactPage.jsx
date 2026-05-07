import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="py-5" style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 64px)' }}>
      <Container>
        <div className="text-center mb-5">
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', color: 'var(--primary-dark)' }}>Contact Us</h1>
          <p className="text-muted">Have questions? We're here to help you make a difference.</p>
        </div>

        <Row className="g-5">
          {/* Info */}
          <Col lg={5}>
            <h4 className="mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Get in Touch</h4>
            <div className="d-flex gap-4 mb-4">
              <div style={{ width: 50, height: 50, borderRadius: 12, background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>📍</div>
              <div>
                <h6 className="fw-bold mb-1">Our Location</h6>
                <p className="text-muted small mb-0">123 Social Good Hub, Sarita Vihar,<br />New Delhi, India - 110076</p>
              </div>
            </div>

            <div className="d-flex gap-4 mb-4">
              <div style={{ width: 50, height: 50, borderRadius: 12, background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>📧</div>
              <div>
                <h6 className="fw-bold mb-1">Email Us</h6>
                <p className="text-muted small mb-0">support@donateconnect.org<br />partners@donateconnect.org</p>
              </div>
            </div>

            <div className="d-flex gap-4 mb-4">
              <div style={{ width: 50, height: 50, borderRadius: 12, background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>📞</div>
              <div>
                <h6 className="fw-bold mb-1">Call Us</h6>
                <p className="text-muted small mb-0">+91 11 4567 8900<br />Mon-Fri, 9am - 6pm</p>
              </div>
            </div>

            <hr className="my-4" />

            <h6 className="fw-bold mb-3">Follow Our Impact</h6>
            <div className="d-flex gap-3">
              {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map(s => (
                <div key={s} style={{ width: 40, height: 40, borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)', cursor: 'pointer' }}>
                  {s[0]}
                </div>
              ))}
            </div>
          </Col>

          {/* Form */}
          <Col lg={7}>
            <Card className="p-4 border-0 shadow-sm rounded-4">
              {success && (
                <Alert variant="success" onClose={() => setSuccess(false)} dismissible>
                  ✅ Thank you! Your message has been sent. We'll get back to you shortly.
                </Alert>
              )}
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="text-muted small fw-semibold text-uppercase" style={{ letterSpacing: '0.04em' }}>Full Name</Form.Label>
                      <Form.Control type="text" placeholder="John Doe" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="text-muted small fw-semibold text-uppercase" style={{ letterSpacing: '0.04em' }}>Email Address</Form.Label>
                      <Form.Control type="email" placeholder="john@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label className="text-muted small fw-semibold text-uppercase" style={{ letterSpacing: '0.04em' }}>Subject</Form.Label>
                  <Form.Control type="text" placeholder="How can we help?" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} required />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label className="text-muted small fw-semibold text-uppercase" style={{ letterSpacing: '0.04em' }}>Message</Form.Label>
                  <Form.Control as="textarea" rows={5} placeholder="Your message here..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} required />
                </Form.Group>
                <Button type="submit" variant="primary" className="w-100 py-2">Send Message</Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
