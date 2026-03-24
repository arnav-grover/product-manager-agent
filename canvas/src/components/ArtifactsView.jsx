import { useState } from 'react';
import { useApi } from '../App';
import ArtifactCard from './ArtifactCard';
import Modal from './Modal';

export default function ArtifactsView() {
  const { data, loading, error } = useApi('/api/artifacts');
  const [selected, setSelected] = useState(null);

  if (loading) return <Loading />;
  if (error) return <ErrorMsg message={error} />;

  const artifacts = data || [];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Artifacts</h2>
        <p className="text-text-secondary text-sm mt-1">
          All generated SVGs, prototypes, and documents
        </p>
      </div>

      {artifacts.length === 0 ? (
        <EmptyState message="No artifacts yet. Start by creating a requirement." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {artifacts.map((a, i) => (
            <ArtifactCard
              key={`${a.reqId}-${a.file}-${i}`}
              reqId={a.reqId}
              file={a.file}
              type={a.type}
              content={a.content}
              onSelect={setSelected}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        type={selected?.type}
        content={selected?.content}
        reqId={selected?.reqId}
        file={selected?.file}
      />
    </div>
  );
}

export function Loading() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="flex items-center gap-3 text-text-muted">
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <span className="text-sm">Loading...</span>
      </div>
    </div>
  );
}

export function ErrorMsg({ message }) {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <p className="text-error text-sm font-medium">Error</p>
        <p className="text-text-muted text-sm mt-1">{message}</p>
      </div>
    </div>
  );
}

export function EmptyState({ message }) {
  return (
    <div className="flex items-center justify-center h-48 border border-dashed border-border rounded-xl">
      <p className="text-text-muted text-sm">{message}</p>
    </div>
  );
}
