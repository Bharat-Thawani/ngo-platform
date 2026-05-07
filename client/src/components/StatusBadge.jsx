import React from 'react';

const STATUS_MAP = {
  approved:  { label: 'Approved',  css: 'badge-approved' },
  pending:   { label: 'Pending',   css: 'badge-pending'  },
  rejected:  { label: 'Rejected',  css: 'badge-rejected' },
  completed: { label: 'Completed', css: 'badge-completed'},
};

export default function StatusBadge({ status, className = '' }) {
  const config = STATUS_MAP[status] || { label: status, css: 'badge-pending' };
  return (
    <span className={`${config.css} ${className}`}>
      {config.label}
    </span>
  );
}
