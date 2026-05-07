import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Spinner } from 'react-bootstrap';
import axios from 'axios';
import DonateModal from '../components/DonateModal';
import StatusBadge from '../components/StatusBadge';

export default function NGODetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ngo, setNgo]         = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    axios.get(`/api/ngos/${id}`)
      .then(r => setNgo(r.data.data))
      .catch(() => navigate('/ngos'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className="d-flex justify-content-center align-items-center py-5"><Spinner animation="border" variant="success" /></div>;
  if (!ngo)    return null;

  return (
    <>
      {/* ── Header ── */}
      <div style={{ background: 'linear-gradient(135deg, #27500A, #3B6D11)', color: 'white', padding: '3rem 2rem' }}>
        <Container>
          <Button variant="link" className="text-white mb-4 p-0 text-decoration-none" onClick={() => navigate('/ngos')}
            style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.4)', padding: '0.4rem 1rem', borderRadius: 8, fontSize: '0.875rem' }}>
            ← Back to NGOs
          </Button>
          <div className="d-flex align-items-center gap-4 flex-wrap">
            <div style={{ width: 70, height: 70, borderRadius: 14, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
              {ngo.emoji || '🏢'}
            </div>
            <div>
              <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', marginBottom: '0.4rem' }}>{ngo.name}</h1>
              <p style={{ opacity: 0.85, marginBottom: '0.75rem' }}>📍 {ngo.address}</p>
              <div className="d-flex gap-2 flex-wrap align-items-center">
                {(ngo.acceptedTypes || []).map(t => (
                  <span key={t} style={{ background: 'rgba(255,255,255,0.25)', padding: '0.2rem 0.7rem', borderRadius: 99, fontSize: '0.8rem' }}>{t}</span>
                ))}
                <StatusBadge status={ngo.status} />
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* ── Body ── */}
      <Container className="py-4">
        <Row className="g-4">
          {/* Left */}
          <Col lg={8}>
            <div className="card p-4 mb-3">
              <h6 className="fw-semibold border-bottom pb-2 mb-3">About the Organization</h6>
              <p className="text-muted" style={{ lineHeight: 1.7 }}>{ngo.description}</p>
            </div>
            <div className="card p-4 mb-3">
              <h6 className="fw-semibold border-bottom pb-2 mb-3">Donation Requirements</h6>
              <div className="mb-3">{(ngo.acceptedTypes || []).map(t => <span key={t} className="tag tag-teal">{t}</span>)}</div>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>Please ensure donated items are in good, usable condition. Contact the NGO before dropping off large quantities.</p>
            </div>
            <div className="card p-4" style={{ background: 'var(--primary-light)', borderColor: 'var(--green-100)' }}>
              <h6 className="fw-semibold mb-2" style={{ color: 'var(--green-800)' }}>Make a Donation</h6>
              <p className="mb-3" style={{ fontSize: '0.875rem', color: 'var(--green-800)' }}>Send a request to connect with this NGO and arrange your donation.</p>
              <Button variant="primary" onClick={() => setShowModal(true)}>Send Donation Request</Button>
            </div>
          </Col>

          {/* Right */}
          <Col lg={4}>
            <div className="card p-3 mb-3">
              <h6 className="fw-semibold border-bottom pb-2 mb-3">Contact Information</h6>
              {[['📞 Phone', ngo.contact], ['📧 Email', ngo.email], ['🏙️ City', ngo.city], ['📍 State', ngo.state]].map(([label, val]) => (
                <div key={label} className="d-flex justify-content-between py-2 border-bottom" style={{ fontSize: '0.875rem' }}>
                  <span className="text-muted">{label}</span><span>{val}</span>
                </div>
              ))}
            </div>
            <div className="card p-3">
              <h6 className="fw-semibold border-bottom pb-2 mb-3">Organization Stats</h6>
              {[['📅 Est. Since', ngo.yearEstablished || '—'], ['🎯 Beneficiaries', '5,000+'], ['📦 Donations Recv.', '1,200+'], ['✅ Status', <StatusBadge status={ngo.status} />]].map(([label, val]) => (
                <div key={label} className="d-flex justify-content-between py-2 border-bottom" style={{ fontSize: '0.875rem' }}>
                  <span className="text-muted">{label}</span><span>{val}</span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>

      {showModal && <DonateModal ngo={ngo} show={showModal} onHide={() => setShowModal(false)} />}
    </>
  );
}
