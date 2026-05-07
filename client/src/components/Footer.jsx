import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer pt-5 pb-3 mt-auto">
      <Container>
        <Row className="g-4 mb-4">
          {/* Brand */}
          <Col lg={4}>
            <div className="d-flex align-items-center gap-2 mb-2">
              <div style={{ width: 32, height: 32, background: '#639922', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🤝</div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: 'white', fontWeight: 700 }}>DonateConnect</span>
            </div>
            <p style={{ fontSize: '0.875rem', opacity: 0.7, lineHeight: 1.7 }}>
              A centralized platform bridging compassionate donors with verified NGOs. Together we build better communities.
            </p>
          </Col>

          {/* Platform */}
          <Col sm={4} lg={2}>
            <h6 className="text-white text-uppercase fw-semibold mb-3" style={{ letterSpacing: '0.08em', fontSize: '0.85rem' }}>Platform</h6>
            <Link to="/ngos">Find NGOs</Link><br />
            <Link to="/register">Donor Registration</Link><br />
            <Link to="/register-ngo">NGO Registration</Link>
          </Col>

          {/* Categories */}
          <Col sm={4} lg={3}>
            <h6 className="text-white text-uppercase fw-semibold mb-3" style={{ letterSpacing: '0.08em', fontSize: '0.85rem' }}>Categories</h6>
            {[
              { label: 'Clothes & Apparel', key: 'Clothes' },
              { label: 'Food & Nutrition', key: 'Food' },
              { label: 'Books & Education', key: 'Books' },
              { label: 'Medicine & Health', key: 'Medicine' },
              { label: 'Electronics', key: 'Electronics' },
              { label: 'Furniture', key: 'Furniture' }
            ].map(cat => (
              <React.Fragment key={cat.key}>
                <Link to={`/ngos?type=${cat.key}`} style={{ fontSize: '0.85rem' }}>{cat.label}</Link><br />
              </React.Fragment>
            ))}
          </Col>

          {/* Support */}
          <Col sm={4} lg={3}>
            <h6 className="text-white text-uppercase fw-semibold mb-3" style={{ letterSpacing: '0.08em', fontSize: '0.85rem' }}>Support</h6>
            <Link to="/about">About Us</Link><br />
            <Link to="/contact">Contact Us</Link><br />
            <Link to="/privacy">Privacy Policy</Link><br />
            <Link to="/terms">Terms of Service</Link>
          </Col>
        </Row>

        <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
        <p className="text-center mb-0" style={{ fontSize: '0.8rem', opacity: 0.5 }}>
          © {new Date().getFullYear()} DonateConnect. All rights reserved. Built with ❤️ for social good.
        </p>
      </Container>
    </footer>
  );
}
