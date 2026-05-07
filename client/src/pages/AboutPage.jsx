import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

export default function AboutPage() {
  const values = [
    { title: 'Transparency', desc: 'We believe in complete openness between donors and NGOs to build lasting trust.', icon: '👁️' },
    { title: 'Empowerment', desc: 'Our platform empowers local communities by connecting them with resources they need most.', icon: '💪' },
    { title: 'Inclusivity', desc: 'We welcome all verified NGOs regardless of their size, focusing on their social impact.', icon: '🤝' },
    { title: 'Efficiency', desc: 'Direct connections reduce overhead and ensure donations reach those in need faster.', icon: '⚡' },
  ];

  return (
    <div className="py-5" style={{ background: 'var(--bg)' }}>
      {/* ── Header ── */}
      <div className="text-center mb-5">
        <Container>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', color: 'var(--primary-dark)' }}>About DonateConnect</h1>
          <p className="text-muted mx-auto" style={{ maxWidth: 700, fontSize: '1.1rem' }}>
            Bridging the gap between compassionate hearts and those who need it most. 
            We are a technology-driven platform dedicated to simplifying social giving in India.
          </p>
        </Container>
      </div>

      {/* ── Mission ── */}
      <section className="bg-white py-5 mb-5 border-top border-bottom">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <div style={{ paddingRight: '2rem' }}>
                <h2 className="mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Our Mission</h2>
                <p style={{ lineHeight: 1.8, fontSize: '1.05rem', color: 'var(--text-muted)' }}>
                  DonateConnect was born out of a simple observation: there are millions of people in India who want to help, 
                  and thousands of NGOs doing incredible work, but the process of connecting them is often fragmented and complex.
                </p>
                <p style={{ lineHeight: 1.8, fontSize: '1.05rem', color: 'var(--text-muted)' }}>
                  Our mission is to create a seamless, transparent, and direct ecosystem where donors can discover 
                  verified NGOs in their own neighborhoods, understand their specific needs—whether it's clothes, 
                  food, books, or medicine—and contribute directly to their cause.
                </p>
              </div>
            </Col>
            <Col lg={6}>
              <div className="rounded-4 overflow-hidden shadow" style={{ height: 400, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10rem' }}>
                🤝
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ── Values ── */}
      <Container className="py-5">
        <div className="text-center mb-5">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }}>Our Core Values</h2>
          <p className="text-muted">The principles that guide everything we do</p>
        </div>
        <Row className="g-4">
          {values.map(v => (
            <Col key={v.title} md={6} lg={3}>
              <Card className="h-100 border-0 shadow-sm p-4 text-center">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{v.icon}</div>
                <h5 className="fw-bold mb-3">{v.title}</h5>
                <p className="text-muted small mb-0" style={{ lineHeight: 1.6 }}>{v.desc}</p>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* ── Vision ── */}
      <Container className="py-5">
        <div className="rounded-4 p-5 text-white shadow-lg text-center" style={{ background: 'linear-gradient(135deg, #0F6E56, #3B6D11)' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1.5rem' }}>Our Vision</h2>
          <p className="mx-auto" style={{ maxWidth: 800, fontSize: '1.2rem', opacity: 0.9, lineHeight: 1.7 }}>
            "To build a nation where no resource goes to waste and every act of kindness finds its way to the right destination, 
            creating a cycle of sustainability and compassion that uplifts the entire community."
          </p>
        </div>
      </Container>
    </div>
  );
}
