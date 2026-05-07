import React, { useEffect, useState } from 'react';
import { Row, Col, Table, Card, Button, Spinner, Form } from 'react-bootstrap';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';

export default function NGODashboard() {
  const { user, logout } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const { data } = await axios.get('/api/donations/incoming');
      setRequests(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/api/donations/${id}/status`, { status });
      fetchRequests();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const metrics = [
    { label: 'Total Requests', value: requests.length, color: 'green' },
    { label: 'Pending Review', value: requests.filter(r => r.status === 'pending').length, color: 'amber' },
    { label: 'Completed', value: requests.filter(r => r.status === 'completed').length, color: 'teal' },
    { label: 'Profile Views', value: 210, color: 'green' }, // Simulated
  ];

  return (
    <div className="dashboard-layout" style={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
      {/* Sidebar */}
      <aside className="sidebar d-none d-lg-block" style={{ width: 220, background: 'white', borderRight: '1px solid var(--border)' }}>
        <div className="p-3 border-bottom mb-2">
          <div className="d-flex align-items-center gap-2">
            <div className="avatar bg-teal-50 text-teal-800">
              {user?.name?.charAt(0)}
            </div>
            <div>
              <div className="fw-semibold small" style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</div>
              <div className="text-muted" style={{ fontSize: '0.7rem' }}>NGO Account</div>
            </div>
          </div>
        </div>
        <div className="sidebar-label">NGO Menu</div>
        <div className="px-2">
          <div className={`sidebar-item ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>📊 Overview</div>
          <div className={`sidebar-item ${tab === 'requests' ? 'active' : ''}`} onClick={() => setTab('requests')}>📥 Donation Requests {requests.some(r => r.status === 'pending') && <span className="notif-dot"></span>}</div>
          <div className={`sidebar-item ${tab === 'profile' ? 'active' : ''}`} onClick={() => setTab('profile')}>🏢 Profile</div>
          <div className={`sidebar-item ${tab === 'needs' ? 'active' : ''}`} onClick={() => setTab('needs')}>📋 Update Needs</div>
          <div className="sidebar-label mt-3">Account</div>
          <div className="sidebar-item text-danger" onClick={logout}>🚪 Logout</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content p-4" style={{ flexGrow: 1, background: 'var(--bg)', overflowY: 'auto' }}>
        <div className="page-header mb-4">
          <h2>{tab === 'overview' ? 'NGO Dashboard' : tab === 'requests' ? 'Donation Requests' : tab === 'profile' ? 'Organization Profile' : 'Update Needs'}</h2>
          <p className="text-muted">Manage your organization and incoming donation requests.</p>
        </div>

        {tab === 'overview' && (
          <>
            <Row className="g-3 mb-4">
              {metrics.map(m => (
                <Col key={m.label} xs={6} md={3}>
                  <Card className="p-3">
                    <div className="metric-label small text-muted text-uppercase">{m.label}</div>
                    <div className={`metric-value ${m.color}`}>{m.value}</div>
                  </Card>
                </Col>
              ))}
            </Row>

            <Card className="overflow-hidden">
              <Card.Header className="bg-white py-3 fw-semibold">Recent Incoming Requests</Card.Header>
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>Donor</th>
                    <th>Type</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={5} className="text-center py-4"><Spinner size="sm" /></td></tr>
                  ) : requests.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-4 text-muted">No incoming requests yet.</td></tr>
                  ) : (
                    requests.slice(0, 8).map(r => (
                      <tr key={r._id}>
                        <td><strong>{r.donorName}</strong></td>
                        <td>{r.donationType}</td>
                        <td className="text-muted small" style={{ maxWidth: 200 }}>{r.message}</td>
                        <td><StatusBadge status={r.status} /></td>
                        <td>
                          {r.status === 'pending' ? (
                            <div className="d-flex gap-1">
                              <Button variant="primary" size="sm" onClick={() => updateStatus(r._id, 'approved')}>Accept</Button>
                              <Button variant="outline-danger" size="sm" onClick={() => updateStatus(r._id, 'rejected')}>Decline</Button>
                            </div>
                          ) : r.status === 'approved' ? (
                             <Button variant="outline-success" size="sm" onClick={() => updateStatus(r._id, 'completed')}>Mark Completed</Button>
                          ) : '—'}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </Card>
          </>
        )}

        {tab === 'requests' && (
           <Card className="overflow-hidden">
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>Donor</th>
                    <th>Contact</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map(r => (
                    <tr key={r._id}>
                      <td><strong>{r.donorName}</strong></td>
                      <td className="small">{r.donorContact || '—'}</td>
                      <td>{r.donationType}</td>
                      <td><StatusBadge status={r.status} /></td>
                      <td>
                         {r.status === 'pending' ? (
                            <div className="d-flex gap-1">
                              <Button variant="primary" size="sm" onClick={() => updateStatus(r._id, 'approved')}>Accept</Button>
                              <Button variant="outline-danger" size="sm" onClick={() => updateStatus(r._id, 'rejected')}>Decline</Button>
                            </div>
                          ) : r.status === 'approved' ? (
                             <Button variant="outline-success" size="sm" onClick={() => updateStatus(r._id, 'completed')}>Mark Completed</Button>
                          ) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
           </Card>
        )}

        {tab === 'profile' && (
          <div style={{ maxWidth: 580 }}>
             <Card className="p-4 mb-3">
                <h6 className="fw-semibold mb-4 border-bottom pb-2">Basic Information</h6>
                {[
                  ['🏢 Organization', user?.name],
                  ['🏙️ City', user?.city],
                  ['📞 Contact', '—'],
                  ['📧 Email', user?.email],
                  ['✅ Status', <StatusBadge status="approved" />]
                ].map(([label, val]) => (
                   <div key={label} className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-muted small">{label}</span>
                      <span>{val}</span>
                   </div>
                ))}
             </Card>
             <Button variant="primary">Update Profile</Button>
          </div>
        )}

        {tab === 'needs' && (
          <div style={{ maxWidth: 500 }}>
             <Card className="p-4 mb-3">
                <h6 className="fw-semibold mb-3">Current Donation Needs</h6>
                <p className="text-muted small mb-4">Select the categories you are currently accepting.</p>
                <div className="d-flex flex-column gap-2 mb-4">
                  {['Clothes', 'Food', 'Books', 'Medicine', 'Electronics', 'Furniture'].map(t => (
                    <Form.Check key={t} type="checkbox" label={t} id={`need-${t}`} defaultChecked={true} />
                  ))}
                </div>
                <Button variant="primary">Save Changes</Button>
             </Card>
          </div>
        )}
      </main>
    </div>
  );
}
