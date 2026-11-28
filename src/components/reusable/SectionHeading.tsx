import React from 'react';

export type SectionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children?: React.ReactNode;
  level?: SectionHeadingLevel;
  className?: string;
  /** Backward-compatible prop for title */
  title?: string;
  /** Backward-compatible prop for title highlight */
  titleHighlight?: string;
  /** Backward-compatible prop for section eyebrow */
  eyebrow?: string;
  /** Backward-compatible prop for alignment */
  alignment?: 'left' | 'center';
  /** Backward-compatible prop for theme */
  theme?: 'default' | 'primary' | 'inverted';
  /** Backward-compatible prop for showing accent line */
  showLine?: boolean;
}

export default function SectionHeading({
  children,
  level = 2,
  className = '',
  title,
  titleHighlight,
  eyebrow,
  alignment = 'left',
  theme = 'default',
  showLine = true,
  ...props
}: SectionHeadingProps) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

  const baseStyles = 'font-bold leading-tight break-words';

  const levels: Record<SectionHeadingLevel, string> = {
    1: 'text-4xl md:text-5xl',
    2: 'text-3xl md:text-4xl',
    3: 'text-xl md:text-2xl',
    4: 'text-lg',
    5: 'text-base font-semibold',
    6: 'text-sm font-semibold uppercase tracking-wider',
  };

  const isCenter = alignment === 'center';

  const getEyebrowClasses = () => {
    if (theme === 'inverted') return 'text-white';
    if (theme === 'primary') return 'text-muted';
    return isCenter ? 'text-primary' : 'text-primary';
  };

  const getLineClasses = () => {
    if (theme === 'inverted') return 'bg-white/50';
    if (theme === 'primary') return 'bg-muted/90';
    return 'bg-brand-gradient';
  };

  const getTitleClasses = () => {
    if (theme === 'inverted') return 'text-white';
    if (theme === 'primary') return 'text-primary';
    return isCenter ? 'text-dark' : 'text-dark';
  };

  const classes = `${baseStyles} ${levels[level] || levels[2]} ${getTitleClasses()} ${className}`.trim();

  const content = children ?? (
    <>
      {title}
      {titleHighlight && (
        <span className="text-primary">
          {title ? ' ' : ''}{titleHighlight}
        </span>
      )}
    </>
  );

  if (eyebrow) {
    return (
      <div className={`${isCenter ? 'text-center flex flex-col items-center' : 'text-left flex flex-col items-start'} max-w-full ${className}`}>
        <div className={`mb-3 md:mb-4 flex items-center gap-3 max-w-full ${isCenter ? 'justify-center' : ''}`}>
          {!isCenter && showLine && <div className={`h-0.5 w-8 shrink-0 ${getLineClasses()}`} />}
          <span className={`text-[10px] md:text-xs font-bold uppercase tracking-widest break-words [overflow-wrap:anywhere] max-w-full ${getEyebrowClasses()}`}>
            {eyebrow}
          </span>
        </div>

        <Tag className={`${baseStyles} ${levels[level] || levels[2]} ${getTitleClasses()}`} {...props}>
          {content}
        </Tag>
      </div>
    );
  }

  return (
    <Tag className={classes} {...props}>
      {content}
    </Tag>
  );
}
