import React, { useEffect, useState } from 'react';
import { Row, Col, Table, Card, Button, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';

export default function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [ngos, setNgos] = useState([]);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [ngoRes, donRes] = await Promise.all([
        axios.get('/api/ngos/admin/all'),
        axios.get('/api/donations/all'),
      ]);
      setNgos(ngoRes.data.data);
      setDonations(donRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const approveNGO = async (id) => {
    try {
      await axios.put(`/api/ngos/${id}/status`, { status: 'approved' });
      fetchData();
    } catch (err) {
      alert('Failed to approve NGO');
    }
  };

  const pendingNGOs = ngos.filter(n => n.status === 'pending');

  return (
    <div className="dashboard-layout" style={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
      {/* Sidebar */}
      <aside className="sidebar d-none d-lg-block" style={{ width: 220, background: 'white', borderRight: '1px solid var(--border)' }}>
        <div className="p-3 border-bottom mb-2">
          <div className="d-flex align-items-center gap-2">
            <div className="avatar bg-blue-50 text-blue-800">AD</div>
            <div>
              <div className="fw-semibold small">Admin Panel</div>
              <div className="text-muted" style={{ fontSize: '0.7rem' }}>Super Admin</div>
            </div>
          </div>
        </div>
        <div className="sidebar-label">Administration</div>
        <div className="px-2">
          <div className={`sidebar-item ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>📊 Dashboard</div>
          <div className={`sidebar-item ${tab === 'pending' ? 'active' : ''}`} onClick={() => setTab('pending')}>⏳ Pending NGOs {pendingNGOs.length > 0 && <span className="notif-dot"></span>}</div>
          <div className={`sidebar-item ${tab === 'ngos' ? 'active' : ''}`} onClick={() => setTab('ngos')}>🏢 All NGOs</div>
          <div className={`sidebar-item ${tab === 'donations' ? 'active' : ''}`} onClick={() => setTab('donations')}>📦 Donations</div>
          <div className="sidebar-label mt-3">Account</div>
          <div className="sidebar-item text-danger" onClick={logout}>🚪 Logout</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content p-4" style={{ flexGrow: 1, background: 'var(--bg)', overflowY: 'auto' }}>
        <div className="page-header mb-4">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }}>
            {tab === 'overview' ? 'Admin Dashboard' : tab === 'pending' ? 'Pending NGO Approvals' : tab === 'ngos' ? 'Registered NGOs' : 'Donation History'}
          </h2>
          <p className="text-muted">
            {tab === 'overview' ? 'Platform overview and management.' : tab === 'pending' ? 'Review and approve new organization registrations.' : tab === 'ngos' ? 'List of all organizations on the platform.' : 'Complete record of all donation activities.'}
          </p>
        </div>

        {tab === 'overview' && (
          <>
            <Row className="g-3 mb-4">
              <Col xs={6} md={4} lg={2}><Card className="p-3"><div className="metric-label small text-muted">Total NGOs</div><div className="metric-value green">{ngos.length}</div></Card></Col>
              <Col xs={6} md={4} lg={2}><Card className="p-3"><div className="metric-label small text-muted">Pending</div><div className="metric-value amber">{pendingNGOs.length}</div></Card></Col>
              <Col xs={6} md={4} lg={2}><Card className="p-3"><div className="metric-label small text-muted">Verified</div><div className="metric-value teal">{ngos.filter(n => n.status === 'approved').length}</div></Card></Col>
              <Col xs={6} md={4} lg={2}><Card className="p-3"><div className="metric-label small text-muted">Users</div><div className="metric-value green">12,480</div></Card></Col>
              <Col xs={6} md={4} lg={2}><Card className="p-3"><div className="metric-label small text-muted">Donations</div><div className="metric-value teal">{donations.length}</div></Card></Col>
              <Col xs={6} md={4} lg={2}><Card className="p-3"><div className="metric-label small text-muted">Cities</div><div className="metric-value green">520</div></Card></Col>
            </Row>

            <Card className="overflow-hidden mb-4">
              <Card.Header className="bg-white py-3 fw-semibold">Pending NGO Registrations</Card.Header>
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>NGO Name</th>
                    <th>City</th>
                    <th>Contact</th>
                    <th>Types</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={5} className="text-center py-4"><Spinner size="sm" /></td></tr>
                  ) : pendingNGOs.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-4 text-muted">No pending registrations.</td></tr>
                  ) : (
                    pendingNGOs.map(n => (
                      <tr key={n._id}>
                        <td><strong>{n.name}</strong></td>
                        <td>{n.city}</td>
                        <td className="small">{n.contact}</td>
                        <td>{n.acceptedTypes?.map(t => <span key={t} className="tag tag-green">{t}</span>)}</td>
                        <td><Button variant="primary" size="sm" onClick={() => approveNGO(n._id)}>✓ Approve</Button></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </Card>
          </>
        )}

        {tab === 'pending' && (
          <Card className="overflow-hidden shadow-sm border-0">
            <Card.Header className="bg-white py-3 fw-semibold">NGOs Awaiting Verification</Card.Header>
            <Table responsive hover className="mb-0">
              <thead>
                <tr>
                  <th>NGO Details</th>
                  <th>Location</th>
                  <th>Established</th>
                  <th>Needs</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={5} className="text-center py-4"><Spinner animation="border" variant="primary" /></td></tr>
                ) : pendingNGOs.length === 0 ? (
                  <tr><td colSpan={5} className="text-center py-5 text-muted">🎉 Great! All NGO registrations have been processed.</td></tr>
                ) : (
                  pendingNGOs.map(n => (
                    <tr key={n._id}>
                      <td>
                        <div className="fw-bold">{n.name}</div>
                        <div className="text-muted small">{n.email} | {n.contact}</div>
                      </td>
                      <td>{n.city}, {n.state}</td>
                      <td>{n.yearEstablished}</td>
                      <td>{n.acceptedTypes?.map(t => <span key={t} className="tag tag-green me-1">{t}</span>)}</td>
                      <td>
                        <Button variant="success" size="sm" onClick={() => approveNGO(n._id)}>Approve NGO</Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </Card>
        )}

        {tab === 'ngos' && (
           <Card className="overflow-hidden">
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>NGO</th>
                    <th>City</th>
                    <th>Types</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {ngos.map(n => (
                    <tr key={n._id}>
                      <td><strong>{n.name}</strong></td>
                      <td>{n.city}</td>
                      <td>{n.acceptedTypes?.map(t => <span key={t} className="tag tag-teal">{t}</span>)}</td>
                      <td><StatusBadge status={n.status} /></td>
                      <td><Button variant="outline-primary" size="sm" onClick={() => navigate(`/ngos/${n._id}`)}>View</Button></td>
                    </tr>
                  ))}
                </tbody>
              </Table>
           </Card>
        )}

        {tab === 'donations' && (
           <Card className="overflow-hidden">
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>Donor</th>
                    <th>NGO</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map(d => (
                    <tr key={d._id}>
                      <td>{d.donorName}</td>
                      <td>{d.ngoName}</td>
                      <td>{d.donationType}</td>
                      <td><StatusBadge status={d.status} /></td>
                      <td className="text-muted small">{new Date(d.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
           </Card>
        )}
      </main>
    </div>
  );
}
