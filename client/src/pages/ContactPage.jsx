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

            <h6 className="fw-bold mb-3 text-uppercase small ls-wide" style={{ letterSpacing: '0.1em' }}>Follow Our Impact</h6>
            <div className="d-flex gap-3">
              {[
                { 
                  name: 'Facebook', 
                  url: 'https://facebook.com',
                  icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> 
                },
                { 
                  name: 'Twitter', 
                  url: 'https://twitter.com',
                  icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> 
                },
                { 
                  name: 'Instagram', 
                  url: 'https://instagram.com',
                  icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> 
                },
                { 
                  name: 'LinkedIn', 
                  url: 'https://linkedin.com',
                  icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg> 
                }
              ].map(s => (
                <a 
                  key={s.name} 
                  href={s.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-icon-circle text-decoration-none" 
                  title={s.name}
                  style={{ color: 'inherit' }}
                >
                  {s.icon}
                </a>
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
