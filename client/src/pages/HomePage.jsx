import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import NGOCard from '../components/NGOCard';
import DonateModal from '../components/DonateModal';

const CATEGORIES = [
  { icon: '👕', label: 'Clothes & Apparel', type: 'Clothes', bg: '#E1F5EE' },
  { icon: '🍱', label: 'Food & Nutrition',  type: 'Food',    bg: '#FAEEDA' },
  { icon: '📚', label: 'Books & Education', type: 'Books',   bg: '#EAF3DE' },
  { icon: '💊', label: 'Medicine & Health', type: 'Medicine',bg: '#E6F1FB' },
  { icon: '💻', label: 'Electronics',       type: 'Electronics', bg: '#FBEAF0' },
  { icon: '🛋️', label: 'Furniture',         type: 'Furniture',   bg: '#F1EFE8' },
];

const STEPS = [
  { n:1, title:'Create an Account', desc:'Register as a donor in seconds. Verify your email and set up your profile with your location.' },
  { n:2, title:'Search Nearby NGOs', desc:'Use our location-based search to discover verified NGOs in your city. Filter by donation category.' },
  { n:3, title:'Connect & Donate',   desc:'View NGO profiles, understand their needs, and reach out directly to arrange your donation.' },
  { n:4, title:'Track Impact',        desc:'Monitor your donation requests and see the positive change you are making in the community.' },
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [donateNGO, setDonateNGO] = useState(null);

  useEffect(() => {
    axios.get('/api/ngos?limit=3').then(r => setFeatured(r.data.data.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <>
      {/* ── Hero ── */}
      <section className="hero-section">
        <Container>
          <div className="hero-content mx-auto" style={{ maxWidth: 700 }}>
            <h1 className="fw-bold mb-3">Connect. Donate. Change Lives.</h1>
            <p className="mb-4" style={{ fontSize: '1.1rem', opacity: 0.9, lineHeight: 1.7 }}>
              A centralized platform bridging donors and verified NGOs. Find nearby organizations,
              understand their needs, and make a meaningful difference in your community.
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <Button as={Link} to="/ngos" size="lg" className="btn-hero-outline fw-semibold px-4">
                Find NGOs Near Me
              </Button>
              <Button as={Link} to="/register-ngo" size="lg" className="btn-hero-outline fw-semibold px-4">
                Register Your NGO
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Stats Bar ── */}
      <div className="stats-bar py-4">
        <Container>
          <Row className="justify-content-center g-4 text-center">
            {[['1,240+','Verified NGOs'],['38,500+','Donations Made'],['520+','Cities Covered'],['12,000+','Active Donors']].map(([num, label]) => (
              <Col xs={6} md={3} key={label}>
                <div className="stat-num">{num}</div>
                <div className="stat-label">{label}</div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* ── Categories ── */}
      <section className="py-5">
        <Container>
          <h2 className="section-title mb-1">Donate What Matters</h2>
          <p className="section-sub mb-4">Find NGOs based on what you want to donate</p>
          <Row className="g-3">
            {CATEGORIES.map(c => (
              <Col key={c.type} xs={12} sm={6} md={4}>
                <div className="card p-3 h-100" style={{ cursor: 'pointer' }}
                  onClick={() => window.location.href = `/ngos?type=${c.type}`}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '0.75rem' }}>{c.icon}</div>
                  <h6 className="fw-semibold mb-1">{c.label}</h6>
                  <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>Find NGOs accepting {c.type.toLowerCase()} donations near you.</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ── How It Works ── */}
      <section className="strip-bg py-5">
        <Container>
          <div className="text-center mb-4">
            <h2 className="section-title">How It Works</h2>
            <p className="text-muted">Three simple steps to start making a difference</p>
          </div>
          <Row className="g-4">
            {STEPS.map(s => (
              <Col key={s.n} xs={12} sm={6} md={3} className="text-center">
                <div className="step-num">{s.n}</div>
                <h6 className="fw-semibold mb-2">{s.title}</h6>
                <p className="text-muted" style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>{s.desc}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ── Featured NGOs ── */}
      <section className="py-5">
        <Container>
          <h2 className="section-title mb-1">Featured NGOs</h2>
          <p className="section-sub mb-4">Verified organizations actively seeking donations</p>
          <Row className="g-3">
            {featured.map(ngo => (
              <Col key={ngo._id} xs={12} sm={6} md={4}>
                <NGOCard ngo={ngo} onDonate={setDonateNGO} />
              </Col>
            ))}
          </Row>
          <div className="text-center mt-4">
            <Button as={Link} to="/ngos" variant="outline-primary" size="lg">View All NGOs →</Button>
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <section className="cta-strip py-5 text-center">
        <Container>
          <h2 className="mb-3" style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem' }}>Are you an NGO?</h2>
          <p className="mb-4" style={{ opacity: 0.9, maxWidth: 500, margin: '0 auto 1.5rem', lineHeight: 1.7 }}>
            Register your organization on DonateConnect and reach thousands of potential donors in your area.
          </p>
          <Button as={Link} to="/register-ngo" size="lg" className="btn-hero-outline fw-semibold px-4">
            Register Your NGO Today
          </Button>
        </Container>
      </section>

      {donateNGO && <DonateModal ngo={donateNGO} show={!!donateNGO} onHide={() => setDonateNGO(null)} />}
    </>
  );
}
