function isFinishedStatus(status) {
  const normalized = String(status || '').trim().toLowerCase();
  return normalized === 'finalizado' || normalized === 'finalizada';
}

export default function WorkStatusBadge({ status, variant = 'pill' }) {
  const finished = isFinishedStatus(status);

  if (variant === 'text') {
    return (
      <span className={`mini-work-status ${finished ? 'is-finished' : ''}`}>
        {status}
      </span>
    );
  }

  return (
    <span className={`status-pill ${finished ? 'is-finished' : ''}`}>
      <span className="status-dot" />
      {status}
    </span>
  );
}
