const KEYWORDS = [
  'NATURAL LANGUAGE PROCESSING',
  'RETRIEVAL-AUGMENTED GENERATION',
  'SEMANTIC SEARCH',
  'VECTOR EMBEDDINGS',
  'RECOMMENDER SYSTEMS',
  'SENTIMENT ANALYSIS',
  'LARGE LANGUAGE MODELS',
  'TRANSFORMER EMBEDDINGS',
  'TEXT CLASSIFICATION',
  'FAKE NEWS DETECTION',
  'MULTILINGUAL EMBEDDINGS',
  'PINECONE',
];

export function Marquee() {
  return (
    <div
      className="marquee-container relative overflow-hidden py-4 select-none"
      style={{
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-surface)',
      }}
      aria-hidden="true"
    >
      {/* Fade masks */}
      <div
        className="absolute left-0 inset-y-0 w-16 pointer-events-none"
        style={{ background: 'linear-gradient(to right, var(--bg-surface), transparent)', zIndex: 10 }}
      />
      <div
        className="absolute right-0 inset-y-0 w-16 pointer-events-none"
        style={{ background: 'linear-gradient(to left, var(--bg-surface), transparent)', zIndex: 10 }}
      />

      {/* Scrolling track — duplicated for seamless loop */}
      <div className="marquee-track flex w-max">
        {[...KEYWORDS, ...KEYWORDS].map((kw, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-5 px-5 text-xs font-bold tracking-widest whitespace-nowrap"
            style={{ color: 'var(--fg-subtle)' }}
          >
            {kw}
            <span style={{ color: 'var(--accent)', opacity: 0.45 }}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
