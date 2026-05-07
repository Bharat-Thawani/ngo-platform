import React, { useEffect, useState, useCallback } from 'react';
import { Container, Row, Col, Form, Button, Spinner } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import NGOCard from '../components/NGOCard';
import DonateModal from '../components/DonateModal';

const CITIES = ['Mumbai','Delhi','Bangalore','Chennai','Hyderabad','Jaipur','Pune','Kolkata'];
const TYPES  = ['Clothes','Food','Books','Medicine','Electronics','Furniture'];

export default function NGOListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [ngos, setNgos]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [donateNGO, setDonateNGO] = useState(null);
  
  // Local state for the search input to avoid laggy filtering
  const [localSearch, setLocalSearch] = useState(searchParams.get('search') || '');

  const search = searchParams.get('search') || '';
  const city   = searchParams.get('city')   || '';
  const type   = searchParams.get('type')   || '';

  // Synchronize local search when URL changes (e.g. browser back)
  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  const fetchNGOs = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (city)   params.city   = city;
      if (type)   params.type   = type;
      const { data } = await axios.get('/api/ngos', { params });
      setNgos(data.data || []);
    } catch (err) { 
      console.error(err);
      setNgos([]); 
    }
    finally  { setLoading(false); }
  }, [search, city, type]);

  useEffect(() => { fetchNGOs(); }, [fetchNGOs]);

  const update = (key, val) => {
    const p = Object.fromEntries(searchParams);
    if (val) p[key] = val; else delete p[key];
    setSearchParams(p);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    update('search', localSearch);
  };

  return (
    <>
      {/* ── Search Bar ── */}
      <div className="bg-white border-bottom py-3 px-4">
        <Container>
          <Row className="g-2 align-items-center">
            <Col md={5}>
              <Form onSubmit={handleSearchSubmit}>
                <div className="position-relative">
                  <span className="position-absolute top-50 translate-middle-y ms-3" style={{ color: 'var(--text-muted)' }}>🔍</span>
                  <Form.Control
                    placeholder="Search by NGO name or description..."
                    style={{ paddingLeft: '2.2rem' }}
                    value={localSearch}
                    onChange={e => setLocalSearch(e.target.value)}
                  />
                </div>
              </Form>
            </Col>
            <Col md={3}>
              <Form.Select value={city} onChange={e => update('city', e.target.value)}>
                <option value="">All Cities</option>
                {CITIES.map(c => <option key={c}>{c}</option>)}
              </Form.Select>
            </Col>
            <Col md={3}>
              <Form.Select value={type} onChange={e => update('type', e.target.value)}>
                <option value="">All Donation Types</option>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </Form.Select>
            </Col>
            <Col md={1}>
              <Button variant="primary" className="w-100" onClick={handleSearchSubmit}>Go</Button>
            </Col>
          </Row>
        </Container>
      </div>

      {/* ── Results ── */}
      <Container className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5 className="mb-0 fw-semibold" style={{ fontFamily: "'Playfair Display',serif" }}>Verified NGOs</h5>
            <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>
              {loading ? 'Searching...' : `${ngos.length} NGO${ngos.length !== 1 ? 's' : ''} found`}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5"><Spinner animation="border" variant="success" /></div>
        ) : ngos.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <div style={{ fontSize: '3rem' }}>🔍</div>
            <p>No NGOs found matching your criteria.</p>
            <Button variant="outline-primary" onClick={() => setSearchParams({})}>Clear Filters</Button>
          </div>
        ) : (
          <Row className="g-3">
            {ngos.map(ngo => (
              <Col key={ngo._id} xs={12} sm={6} lg={4}>
                <NGOCard ngo={ngo} onDonate={setDonateNGO} />
              </Col>
            ))}
          </Row>
        )}
      </Container>

      {donateNGO && <DonateModal ngo={donateNGO} show={!!donateNGO} onHide={() => setDonateNGO(null)} />}
    </>
  );
}
