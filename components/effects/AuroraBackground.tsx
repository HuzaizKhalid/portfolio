import { siteConfig } from '@/data/site';

export function AuroraBackground() {
  return (
    <>
      {siteConfig.effects.aurora && (
        <div
          className="fixed inset-0 pointer-events-none overflow-hidden"
          style={{ zIndex: 0 }}
          aria-hidden="true"
        >
          <div className="aurora-blob aurora-blob-1 absolute -top-48 -left-24 w-[550px] h-[550px] rounded-full" />
          <div className="aurora-blob aurora-blob-2 absolute top-1/3 -right-32 w-[450px] h-[450px] rounded-full" />
          <div className="aurora-blob aurora-blob-3 absolute -bottom-32 left-1/3 w-[400px] h-[400px] rounded-full" />
        </div>
      )}

      {siteConfig.effects.noise && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{ zIndex: 25, opacity: 0.025, mixBlendMode: 'overlay' }}
          aria-hidden="true"
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <filter id="aurora-noise">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.65"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#aurora-noise)" />
          </svg>
        </div>
      )}
    </>
  );
}
