import React, { useEffect, useState } from 'react';
import { Row, Col, Table, Card, Button, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';

export default function DonorDashboard() {
  const { user, logout } = useAuth();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const { data } = await axios.get('/api/donations/my');
        setDonations(data.data || []);
      } catch (err) {
        console.error("Error fetching donations:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDonations();
  }, []);

  const metrics = [
    { label: 'Total Donations', value: donations.length, color: 'green' },
    { label: 'Pending Requests', value: donations.filter(d => d.status === 'pending').length, color: 'amber' },
    { label: 'Completed', value: donations.filter(d => d.status === 'completed').length, color: 'teal' },
    { label: 'NGOs Connected', value: new Set(donations.map(d => d.ngo)).size, color: 'green' },
  ];

  return (
    <div className="dashboard-layout" style={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
      {/* Sidebar */}
      <aside className="sidebar d-none d-lg-block" style={{ width: 220, background: 'white', borderRight: '1px solid var(--border)' }}>
        <div className="p-3 border-bottom mb-2">
          <div className="d-flex align-items-center gap-2">
            <div className="avatar bg-primary-light text-primary">
              {user?.firstName?.charAt(0) || 'U'}{user?.lastName?.charAt(0) || ''}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div className="fw-semibold small text-truncate">{user?.firstName} {user?.lastName}</div>
              <div className="text-muted" style={{ fontSize: '0.7rem' }}>Donor</div>
            </div>
          </div>
        </div>
        
        <div className="px-2">
          <div className="sidebar-label">Main Menu</div>
          <div className={`sidebar-item ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>📊 Overview</div>
          <Link to="/ngos" className="sidebar-item text-decoration-none">🔍 Find NGOs</Link>
          <div className={`sidebar-item ${tab === 'requests' ? 'active' : ''}`} onClick={() => setTab('requests')}>📦 My Donations</div>
          <div className={`sidebar-item ${tab === 'profile' ? 'active' : ''}`} onClick={() => setTab('profile')}>👤 Profile</div>
          
          <div className="sidebar-label mt-3">Account</div>
          <Link to="/" className="sidebar-item text-decoration-none">🏠 Home</Link>
          <div className="sidebar-item text-danger" onClick={logout}>🚪 Logout</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content p-4" style={{ flexGrow: 1, background: 'var(--bg)', overflowY: 'auto' }}>
        <div className="page-header mb-4">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }}>
            {tab === 'overview' ? 'My Dashboard' : tab === 'requests' ? 'My Donations' : 'My Profile'}
          </h2>
          <p className="text-muted">Welcome back, {user?.firstName}! Here is your donation activity.</p>
        </div>

        {tab === 'overview' && (
          <>
            <Row className="g-3 mb-4">
              {metrics.map(m => (
                <Col key={m.label} xs={6} md={3}>
                  <Card className="p-3 shadow-sm border-0">
                    <div className="metric-label small text-muted text-uppercase fw-semibold" style={{ letterSpacing: '0.04em' }}>{m.label}</div>
                    <div className={`metric-value ${m.color}`} style={{ fontSize: '2rem', fontWeight: 700 }}>{m.value}</div>
                  </Card>
                </Col>
              ))}
            </Row>

            <Card className="overflow-hidden shadow-sm border-0">
              <Card.Header className="bg-white py-3 d-flex justify-content-between align-items-center">
                <span className="fw-semibold">Recent Donation Requests</span>
                <Button as={Link} to="/ngos" variant="primary" size="sm">+ New Donation</Button>
              </Card.Header>
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>NGO</th>
                    <th>Type</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={5} className="text-center py-4"><Spinner size="sm" animation="border" variant="success" /></td></tr>
                  ) : donations.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-4 text-muted">No donation requests yet.</td></tr>
                  ) : (
                    donations.slice(0, 5).map(d => (
                      <tr key={d._id}>
                        <td><strong>{d.ngoName || 'NGO'}</strong></td>
                        <td>{d.donationType}</td>
                        <td className="text-muted small" style={{ maxWidth: 200 }}>{d.message}</td>
                        <td><StatusBadge status={d.status} /></td>
                        <td className="text-muted small">{new Date(d.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </Card>
          </>
        )}

        {tab === 'requests' && (
          <Card className="overflow-hidden shadow-sm border-0">
             <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>NGO</th>
                    <th>Type</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-4 text-muted">No donation requests yet.</td></tr>
                  ) : (
                    donations.map(d => (
                      <tr key={d._id}>
                        <td><strong>{d.ngoName || 'NGO'}</strong></td>
                        <td>{d.donationType}</td>
                        <td className="text-muted small" style={{ maxWidth: 250 }}>{d.message}</td>
                        <td><StatusBadge status={d.status} /></td>
                        <td className="text-muted small">{new Date(d.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
          </Card>
        )}

        {tab === 'profile' && (
          <div style={{ maxWidth: 500 }}>
             <Card className="p-4 mb-3 shadow-sm border-0">
                <div className="d-flex align-items-center gap-3 mb-4">
                   <div className="avatar bg-primary-light text-primary" style={{ width: 56, height: 56, fontSize: '1.2rem' }}>
                    {user?.firstName?.charAt(0) || 'U'}{user?.lastName?.charAt(0) || ''}
                  </div>
                  <div>
                    <h5 className="mb-0">{user?.firstName} {user?.lastName}</h5>
                    <div className="text-muted small">Donor since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'joining'}</div>
                  </div>
                </div>
                <div className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted small">📧 Email</span>
                  <span>{user?.email}</span>
                </div>
                <div className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted small">📞 Phone</span>
                  <span>{user?.phone || '—'}</span>
                </div>
                <div className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted small">📍 Location</span>
                  <span>{user?.city}, {user?.state}</span>
                </div>
             </Card>
             <Button variant="outline-primary">Edit Profile</Button>
          </div>
        )}
      </main>
    </div>
  );
}
