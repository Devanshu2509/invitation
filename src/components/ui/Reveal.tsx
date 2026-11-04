import { useInView } from './useInView';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Sweep a gold curtain off the content as it appears. */
  wipe?: boolean;
  as?: 'div' | 'section' | 'li' | 'article';
}

/** Fades and lifts its content into place the first time it scrolls into view. */
export const Reveal = ({ children, className = '', delay = 0, wipe = false, as: Tag = 'div' }: RevealProps) => {
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-reveal=""
      data-wipe={wipe ? '' : undefined}
      data-shown={shown ? 'true' : 'false'}
      className={className}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
};
