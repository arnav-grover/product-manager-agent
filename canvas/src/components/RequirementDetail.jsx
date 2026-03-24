import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useApi } from '../App';
import { Loading, ErrorMsg } from './ArtifactsView';

const TABS = ['PRD', 'Flow', 'Prototype', 'Review'];

const STATUS_ORDER = ['Draft', 'InReview', 'Approved', 'Building', 'Shipped'];
const STATUS_COLORS = {
  Draft: 'bg-[#475569]',
  InReview: 'bg-warning',
  Approved: 'bg-success',
  Building: 'bg-accent',
  Shipped: 'bg-text-muted',
};

export default function RequirementDetail() {
  const { id } = useParams();
  const { data, loading, error } = useApi(`/api/requirements/${id}`);
  const [activeTab, setActiveTab] = useState('PRD');

  if (loading) return <Loading />;
  if (error) return <ErrorMsg message={error} />;
  if (!data) return <ErrorMsg message="Requirement not found" />;

  const currentIdx = STATUS_ORDER.indexOf(data.status);

  return (
    <div className="p-8 max-w-5xl">
      {/* Back link */}
      <Link
        to="/requirements"
        className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent transition-colors mb-6"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back to Requirements
      </Link>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-sm font-mono text-accent">{data.id}</span>
          <span
            className={`text-[11px] font-semibold px-2.5 py-1 rounded-full text-white ${
              STATUS_COLORS[data.status] || STATUS_COLORS.Draft
            }`}
          >
            {data.status}
          </span>
        </div>
        <h1 className="text-2xl font-bold">{data.title}</h1>
      </div>

      {/* Status timeline */}
      <div className="flex items-center gap-1 mb-8">
        {STATUS_ORDER.map((s, i) => (
          <div key={s} className="flex items-center gap-1">
            <div
              className={`h-2 w-12 rounded-full transition-colors ${
                i <= currentIdx
                  ? STATUS_COLORS[s]
                  : 'bg-surface-overlay'
              }`}
              title={s}
            />
            {i < STATUS_ORDER.length - 1 && (
              <div className="w-1" />
            )}
          </div>
        ))}
        <span className="ml-3 text-xs text-text-muted">
          {STATUS_ORDER[currentIdx]}
        </span>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border mb-6">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer border-b-2 -mb-px ${
              activeTab === tab
                ? 'border-accent text-accent'
                : 'border-transparent text-text-muted hover:text-text-secondary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="min-h-[400px]">
        {activeTab === 'PRD' && (
          <div className="markdown-body">
            {data.prd ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.prd}</ReactMarkdown>
            ) : (
              <p className="text-text-muted text-sm">No PRD generated yet.</p>
            )}
          </div>
        )}

        {activeTab === 'Flow' && (
          <div className="flex items-center justify-center">
            {data.flow ? (
              <div
                className="[&>svg]:max-w-full [&>svg]:max-h-[60vh]"
                dangerouslySetInnerHTML={{ __html: data.flow }}
              />
            ) : (
              <p className="text-text-muted text-sm">No flow diagram generated yet.</p>
            )}
          </div>
        )}

        {activeTab === 'Prototype' && (
          <iframe
            src={`/sandbox/${id}`}
            title={`${id} prototype`}
            className="w-full h-[70vh] rounded-lg border border-border bg-white"
          />
        )}

        {activeTab === 'Review' && (
          <div className="markdown-body">
            {data.review ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.review}</ReactMarkdown>
            ) : (
              <p className="text-text-muted text-sm">No review yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
