import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi, useWebSocket } from '../App';
import { Loading, ErrorMsg, EmptyState } from './ArtifactsView';

const STATUS_ORDER = ['Draft', 'InReview', 'Approved', 'Building', 'Shipped'];

const STATUS_STYLES = {
  Draft: 'bg-[#475569]/20 text-[#94a3b8]',
  InReview: 'bg-warning/15 text-warning',
  Approved: 'bg-success/15 text-success',
  Building: 'bg-accent/15 text-accent',
  Shipped: 'bg-text-muted/15 text-text-muted',
};

export default function RequirementsView() {
  const { data, loading, error, refetch } = useApi('/api/requirements');
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();
  const ws = useWebSocket();

  useEffect(() => {
    if (!ws) return;
    const unsub1 = ws.subscribe('requirement:add', refetch);
    const unsub2 = ws.subscribe('requirement:change', refetch);
    const unsub3 = ws.subscribe('requirement:status', refetch);
    return () => { unsub1(); unsub2(); unsub3(); };
  }, [ws, refetch]);

  const cycleStatus = useCallback(async (e, req) => {
    e.stopPropagation();
    const idx = STATUS_ORDER.indexOf(req.status);
    const next = STATUS_ORDER[(idx + 1) % STATUS_ORDER.length];
    await fetch(`/api/requirements/${req.id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: next }),
    });
    refetch();
  }, [refetch]);

  if (loading) return <Loading />;
  if (error) return <ErrorMsg message={error} />;

  const requirements = data || [];
  const filtered =
    filter === 'All'
      ? requirements
      : requirements.filter((r) => r.status === filter);

  return (
    <div className="p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Requirements</h2>
        <p className="text-text-secondary text-sm mt-1">
          Track product requirements through their lifecycle
        </p>
      </div>

      {/* Filter bar */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {['All', ...STATUS_ORDER].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              filter === s
                ? 'bg-accent text-white'
                : 'bg-surface-overlay text-text-secondary hover:text-text-primary'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState message="No requirements match this filter." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((req) => (
            <div
              key={req.id}
              onClick={() => navigate(`/requirements/${req.id}`)}
              className="bg-surface-raised border border-border rounded-xl p-5 hover:border-accent/50 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-medium text-accent">
                  {req.id}
                </span>
                <button
                  onClick={(e) => cycleStatus(e, req)}
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-full cursor-pointer transition-opacity hover:opacity-80 ${
                    STATUS_STYLES[req.status] || STATUS_STYLES.Draft
                  }`}
                >
                  {req.status}
                </button>
              </div>
              <h3 className="text-sm font-semibold text-text-primary group-hover:text-accent-hover transition-colors mb-2 line-clamp-2">
                {req.title}
              </h3>
              {req.modified && (
                <p className="text-xs text-text-muted">
                  Updated {new Date(req.modified).toLocaleDateString()}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
