import React, { useState } from 'react';
import { Modal, Button, Form, Alert } from 'react-bootstrap';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const DONATION_TYPES = ['Clothes', 'Food', 'Books', 'Medicine', 'Electronics', 'Furniture'];

export default function DonateModal({ ngo, show, onHide }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ donationType: 'Clothes', donorContact: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      onHide();
      navigate('/login');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await axios.post('/api/donations', {
        ngoId: ngo._id || ngo.id,
        ...form,
      });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit donation request.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setError('');
    setForm({ donationType: 'Clothes', donorContact: '', message: '' });
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.1rem' }}>
          Send Donation Request
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/* NGO Info */}
        <div className="rounded p-3 mb-3" style={{ background: 'var(--bg)', fontSize: '0.875rem' }}>
          <strong>{ngo?.emoji} {ngo?.name}</strong><br />
          <span className="text-muted">📍 {ngo?.city} &nbsp;|&nbsp; Accepts: {(ngo?.acceptedTypes || ngo?.types || []).join(', ')}</span>
        </div>

        {success ? (
          <Alert variant="success">
            ✅ Donation request submitted! The NGO will contact you within 24–48 hours.
          </Alert>
        ) : (
          <Form onSubmit={handleSubmit}>
            {error && <Alert variant="danger">{error}</Alert>}

            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Donation Type</Form.Label>
              <Form.Select name="donationType" value={form.donationType} onChange={handleChange}>
                {DONATION_TYPES.map(t => <option key={t}>{t}</option>)}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Your Contact Number</Form.Label>
              <Form.Control type="tel" name="donorContact" placeholder="+91 98765 43210" value={form.donorContact} onChange={handleChange} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="text-muted fw-semibold" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Message to NGO</Form.Label>
              <Form.Control as="textarea" rows={3} name="message" placeholder="Describe what you'd like to donate, quantity, condition..." value={form.message} onChange={handleChange} required />
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Request'}
            </Button>
          </Form>
        )}
      </Modal.Body>
    </Modal>
  );
}
