export default function ArtifactCard({ reqId, file, type, content, onSelect }) {
  const badgeColor =
    type === 'svg'
      ? 'bg-emerald-500/15 text-emerald-400'
      : type === 'jsx'
        ? 'bg-blue-500/15 text-blue-400'
        : 'bg-purple-500/15 text-purple-400';

  const typeLabel = type.toUpperCase();

  return (
    <button
      onClick={() => onSelect({ reqId, file, type, content })}
      className="group bg-surface-raised border border-border rounded-xl p-4 text-left hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/5 cursor-pointer w-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono font-medium text-accent">{reqId}</span>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${badgeColor}`}>
          {typeLabel}
        </span>
      </div>

      {/* Preview area */}
      <div className="h-28 rounded-lg bg-surface flex items-center justify-center mb-3 overflow-hidden border border-border/50">
        {type === 'svg' && content ? (
          <div
            className="w-full h-full flex items-center justify-center p-2 [&>svg]:max-w-full [&>svg]:max-h-full"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <FileIcon type={type} />
        )}
      </div>

      {/* Filename */}
      <p className="text-sm text-text-secondary truncate group-hover:text-text-primary transition-colors">
        {file}
      </p>
    </button>
  );
}

function FileIcon({ type }) {
  if (type === 'jsx') {
    return (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-blue-400">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-purple-400">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
    </svg>
  );
}
