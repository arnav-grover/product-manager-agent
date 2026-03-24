import { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link } from 'react-router-dom';
import { useApi, useWebSocket } from '../App';
import { Loading, ErrorMsg, EmptyState } from './ArtifactsView';

export default function FeatureMapView() {
  const { data, loading, error, refetch } = useApi('/api/feature-map');
  const ws = useWebSocket();

  useEffect(() => {
    if (!ws) return;
    const unsub = ws.subscribe('feature-map:change', refetch);
    return () => unsub();
  }, [ws, refetch]);

  if (loading) return <Loading />;
  if (error) return <ErrorMsg message={error} />;

  const content = data?.content || '';

  if (!content) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-2">Feature Map</h2>
        <p className="text-text-secondary text-sm mb-6">Product feature overview and relationships</p>
        <EmptyState message="No feature map generated yet." />
      </div>
    );
  }

  // Transform REQ-NNN references into clickable links
  const transformedContent = content.replace(
    /\b(REQ-\d{3,})\b/g,
    '[$1](/requirements/$1)'
  );

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Feature Map</h2>
        <p className="text-text-secondary text-sm mt-1">
          Product feature overview and relationships
        </p>
      </div>

      <div className="bg-surface-raised border border-border rounded-xl p-8 markdown-body">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ href, children, ...props }) => {
              if (href && href.startsWith('/requirements/')) {
                return (
                  <Link to={href} className="text-accent-hover hover:underline">
                    {children}
                  </Link>
                );
              }
              return <a href={href} {...props}>{children}</a>;
            },
          }}
        >
          {transformedContent}
        </ReactMarkdown>
      </div>
    </div>
  );
}
