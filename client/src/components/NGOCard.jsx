import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function NGOCard({ ngo, onDonate, compact = false }) {
  const navigate = useNavigate();

  return (
    <Card className="h-100" style={{ borderRadius: 12, overflow: 'hidden' }}>
      {/* Colored header */}
      <div
        className="ngo-card-header"
        style={{ background: ngo.color || '#EAF3DE', height: 80 }}
      >
        {ngo.emoji || '🏢'}
      </div>

      <Card.Body className="d-flex flex-column p-3">
        <Card.Title className="fs-6 fw-semibold mb-1">{ngo.name}</Card.Title>
        <p className="text-muted mb-2" style={{ fontSize: '0.8rem' }}>
          📍 {ngo.city}, {ngo.state}
        </p>

        {/* Tags */}
        <div className="mb-2">
          {(ngo.acceptedTypes || ngo.types || []).map((t) => (
            <span key={t} className="tag tag-green me-1">{t}</span>
          ))}
        </div>

        {!compact && (
          <p className="text-muted mb-3" style={{ fontSize: '0.8rem', lineHeight: 1.5, flexGrow: 1 }}>
            {(ngo.description || ngo.desc || '').substring(0, 90)}...
          </p>
        )}

        <StatusBadge status={ngo.status} className="mb-3" />

        <div className="d-flex gap-2 mt-auto">
          <Button
            variant="outline-primary"
            size="sm"
            onClick={() => navigate(`/ngos/${ngo._id || ngo.id}`)}
          >
            View Details
          </Button>
          {onDonate && (
            <Button variant="success" size="sm" onClick={() => onDonate(ngo)}>
              Donate
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
