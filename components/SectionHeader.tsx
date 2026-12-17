import { FadeUp } from '@/components/motion/FadeUp';

interface Props {
  label: string;
  title: string;
  titleAccent?: string; /** portion of title rendered in gradient */
  align?: 'left' | 'center';
}

export default function SectionHeader({ label, title, titleAccent, align = 'left' }: Props) {
  const center = align === 'center';
  return (
    <FadeUp className={center ? 'text-center' : ''}>
      <p
        className="text-xs font-bold uppercase tracking-[0.18em] mb-3"
        style={{ color: 'var(--accent)' }}
      >
        {label}
      </p>
      <h2
        className={`text-3xl sm:text-4xl font-extrabold tracking-tight text-fg leading-tight ${center ? 'mx-auto' : ''}`}
      >
        {titleAccent ? (
          <>
            {title}{' '}
            <em className="gradient-text" style={{ fontStyle: 'italic' }}>{titleAccent}</em>
          </>
        ) : (
          title
        )}
      </h2>
    </FadeUp>
  );
}
