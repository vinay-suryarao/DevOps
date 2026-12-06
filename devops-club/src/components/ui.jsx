import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';

/**
 * Pill-shaped editorial button supporting <button>, <a>, and React Router <Link>.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  showArrow = false,
  className = '',
  type = 'button',
  ...props
}) {
  const sizeClasses =
    size === 'sm'
      ? 'px-3.5 sm:px-4 py-2 min-h-[36px] text-[10.5px] sm:text-[11px] gap-1.5'
      : size === 'lg'
        ? 'px-5 sm:px-7 py-3 sm:py-3.5 min-h-[46px] text-[11px] sm:text-xs gap-2 sm:gap-2.5'
        : 'px-4 sm:px-5 py-2.5 min-h-[42px] text-[11px] sm:text-xs gap-2';

  const variantMap = {
    primary:
      'bg-accent text-on-accent border-[1.5px] border-accent hover:bg-accent-strong hover:border-accent-strong shadow-navy-sm hover:shadow-navy-md',
    outline:
      'bg-transparent text-accent border-[1.5px] border-accent hover:bg-accent hover:text-on-accent',
    'on-navy':
      'bg-on-accent text-accent border-[1.5px] border-on-accent hover:bg-accent-soft',
    'outline-on-navy':
      'bg-transparent text-on-accent border-[1.5px] border-on-accent/70 hover:bg-on-accent hover:text-accent hover:border-on-accent',
    subtle:
      'bg-surface text-ink border-[1.5px] border-line hover:bg-accent-soft hover:border-accent/40',
  };

  const base = `group inline-flex items-center justify-center rounded-full font-body font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${sizeClasses} ${variantMap[variant] || variantMap.primary} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          size={size === 'sm' ? 14 : 16}
          className="transition-transform duration-200 group-hover:translate-x-1 shrink-0"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={base} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={base} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={base} {...props}>
      {content}
    </button>
  );
}

/**
 * Editorial surface card with optional numbered corner badge and hover elevation.
 */
export function Card({
  children,
  variant = 'white',
  number,
  numberOnImage = false,
  hoverable = true,
  className = '',
  ...props
}) {
  const surfaceClasses =
    variant === 'navy'
      ? 'bg-accent text-on-accent border border-on-accent/15'
      : variant === 'surface'
        ? 'bg-surface text-ink border border-line'
        : 'bg-bg text-ink border border-line';

  const hoverClasses = hoverable
    ? 'transition-all duration-200 hover:-translate-y-1 hover:shadow-navy-lg'
    : '';

  return (
    <div
      className={`relative rounded-card-lg overflow-hidden ${surfaceClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {number !== undefined && number !== null && (
        <span
          aria-hidden="true"
          className={`absolute z-10 font-display font-extrabold tracking-tight select-none pointer-events-none ${
            numberOnImage
              ? 'top-3 right-3 rounded-full bg-bg/90 backdrop-blur-sm border border-line px-2.5 py-0.5 text-xs text-ink shadow-navy-sm'
              : `top-3.5 right-4 sm:top-4 sm:right-5 text-xs sm:text-sm ${
                  variant === 'navy' ? 'text-on-accent/45' : 'text-accent/40'
                }`
          }`}
        >
          {String(number).padStart(2, '0')}
        </span>
      )}
      {children}
    </div>
  );
}

/**
 * Small uppercase badge/chip using navy palette tokens.
 */
export function Badge({
  children,
  variant = 'soft',
  className = '',
}) {
  const styles =
    variant === 'navy'
      ? 'bg-accent text-on-accent border border-accent'
      : variant === 'outline'
        ? 'bg-transparent text-ink-muted border border-line'
        : variant === 'on-navy'
          ? 'bg-on-accent/15 text-on-accent border border-on-accent/25'
          : 'bg-accent-soft text-accent border border-accent/15';

  return (
    <span
      className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 font-body font-semibold text-[10px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.14em] leading-snug text-center ${styles} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Section header with "<NAME> · <NN>" eyebrow, giant Outfit heading, and Inter italic tagline.
 */
export function SectionHeader({
  eyebrow,
  title,
  tagline,
  actionLabel,
  actionTo,
  onAction,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const isCenter = align === 'center';
  const isNavy = theme === 'navy';

  return (
    <div
      className={`flex flex-col ${
        isCenter
          ? 'items-center text-center'
          : 'md:flex-row md:items-end md:justify-between text-left'
      } gap-4 sm:gap-6 mb-8 sm:mb-10 md:mb-14 ${className}`}
    >
      <div className={isCenter ? 'max-w-3xl mx-auto' : 'max-w-3xl'}>
        {eyebrow && (
          <p
            className={`text-eyebrow mb-2.5 sm:mb-3 ${
              isNavy ? 'text-accent-soft' : 'text-accent'
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`text-display text-[clamp(1.85rem,5.5vw,4.75rem)] ${
            isNavy ? 'text-on-accent' : 'text-ink'
          }`}
        >
          {title}
        </h2>
        {tagline && (
          <p
            className={`text-tagline text-sm sm:text-lg mt-3 sm:mt-4 ${
              isNavy ? 'text-on-accent/80' : 'text-ink-muted'
            }`}
          >
            {tagline}
          </p>
        )}
      </div>

      {actionLabel && (actionTo || onAction) && (
        <div className="shrink-0">
          <Button
            to={actionTo}
            onClick={onAction}
            variant={isNavy ? 'outline-on-navy' : 'outline'}
            showArrow
          >
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

const controlBaseClass =
  'w-full rounded-control border border-line bg-bg px-4 py-3 text-sm sm:text-base font-body text-ink placeholder:text-ink-muted/60 transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20';

/**
 * Form input with optional uppercase label and Inter italic helper/error line.
 */
export function Input({
  label,
  helper,
  error,
  id,
  className = '',
  wrapperClassName = '',
  ...props
}) {
  return (
    <div className={wrapperClassName}>
      {label && (
        <label
          htmlFor={id}
          className="block font-body font-semibold text-[11px] uppercase tracking-[0.15em] text-ink mb-2"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={`${controlBaseClass} ${
          error ? 'border-[var(--status-error-ink)]' : ''
        } ${className}`}
        {...props}
      />
      {(error || helper) && (
        <p
          className={`text-tagline text-xs mt-1.5 ${
            error ? 'text-[var(--status-error-ink)]' : 'text-ink-muted'
          }`}
        >
          {error || helper}
        </p>
      )}
    </div>
  );
}

/**
 * Form select with matching design tokens.
 */
export function Select({
  label,
  helper,
  error,
  id,
  children,
  className = '',
  wrapperClassName = '',
  ...props
}) {
  return (
    <div className={wrapperClassName}>
      {label && (
        <label
          htmlFor={id}
          className="block font-body font-semibold text-[11px] uppercase tracking-[0.15em] text-ink mb-2"
        >
          {label}
        </label>
      )}
      <select
        id={id}
        className={`${controlBaseClass} ${
          error ? 'border-[var(--status-error-ink)]' : ''
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      {(error || helper) && (
        <p
          className={`text-tagline text-xs mt-1.5 ${
            error ? 'text-[var(--status-error-ink)]' : 'text-ink-muted'
          }`}
        >
          {error || helper}
        </p>
      )}
    </div>
  );
}

/**
 * Form textarea with matching design tokens.
 */
export function Textarea({
  label,
  helper,
  error,
  id,
  className = '',
  wrapperClassName = '',
  ...props
}) {
  return (
    <div className={wrapperClassName}>
      {label && (
        <label
          htmlFor={id}
          className="block font-body font-semibold text-[11px] uppercase tracking-[0.15em] text-ink mb-2"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={`${controlBaseClass} resize-y ${
          error ? 'border-[var(--status-error-ink)]' : ''
        } ${className}`}
        {...props}
      />
      {(error || helper) && (
        <p
          className={`text-tagline text-xs mt-1.5 ${
            error ? 'text-[var(--status-error-ink)]' : 'text-ink-muted'
          }`}
        >
          {error || helper}
        </p>
      )}
    </div>
  );
}

/**
 * Accessible modal dialog with Escape and backdrop click dismissal.
 */
export function Modal({
  isOpen = true,
  onClose,
  title,
  eyebrow,
  maxWidth = 'max-w-lg',
  children,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-modal flex items-center justify-center p-3 sm:p-4 bg-ink/55 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={typeof title === 'string' ? title : 'Dialog'}
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90dvh] overflow-y-auto rounded-card-lg bg-bg border border-line shadow-navy-lg p-5 sm:p-8 text-ink`}
      >
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-accent hover:text-on-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X size={18} />
          </button>
        )}
        {(eyebrow || title) && (
          <div className="pr-10 mb-6">
            {eyebrow && <p className="text-eyebrow text-accent mb-2">{eyebrow}</p>}
            {title && (
              <h3 className="text-display text-2xl sm:text-3xl text-ink">{title}</h3>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

/**
 * Shimmer skeleton loader block using --surface-2.
 */
export function Skeleton({ className = 'h-6 w-full' }) {
  return <div className={`skeleton-surface rounded-control ${className}`} aria-hidden="true" />;
}

/**
 * Pill segmented control / tab switcher.
 */
export function Tabs({ items = [], activeId, onChange, className = '' }) {
  return (
    <div
      role="tablist"
      className={`inline-flex max-w-full items-center gap-1 rounded-full border border-line bg-surface p-1 overflow-x-auto ${className}`}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 sm:px-4 py-2 font-body text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              active
                ? 'bg-accent text-on-accent shadow-navy-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  active ? 'bg-on-accent/20 text-on-accent' : 'bg-surface-2 text-ink'
                }`}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Subtle editorial grid backdrop with outline DevOps glyphs that light up when in viewport or hovered.
 */
export function EditorialBackground({
  glyph = '</>',
  secondaryGlyph = 'CI/CD',
  theme = 'light',
}) {
  const primaryRef = useRef(null);
  const secondaryRef = useRef(null);
  const [primaryLit, setPrimaryLit] = useState(false);
  const [secondaryLit, setSecondaryLit] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setPrimaryLit(true);
      setSecondaryLit(true);
      return;
    }

    const observeGlyph = (el, setter) => {
      if (!el) return () => {};
      let rafId = null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (rafId) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            setter(entry.isIntersecting);
          });
        },
        {
          threshold: 0.25,
          rootMargin: '0px 0px -24px 0px',
        }
      );
      observer.observe(el);
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        observer.disconnect();
      };
    };

    const cleanup1 = observeGlyph(primaryRef.current, setPrimaryLit);
    const cleanup2 = observeGlyph(secondaryRef.current, setSecondaryLit);

    return () => {
      cleanup1();
      cleanup2();
    };
  }, []);

  const isNavy = theme === 'navy';
  const baseClass = isNavy ? 'glyph-outline-on-navy' : 'glyph-outline';
  const secondaryClass = isNavy
    ? 'glyph-outline-on-navy'
    : 'glyph-outline glyph-outline--accent';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-bg overflow-hidden ${
        isNavy ? 'bg-accent bg-editorial-grid-navy' : 'bg-bg bg-editorial-grid'
      }`}
    >
      {glyph && (
        <span
          ref={primaryRef}
          className={`${baseClass} ${primaryLit ? 'is-lit' : ''} relative z-[5] block w-fit opacity-70 sm:opacity-100 ${
            isNavy ? 'ml-3 sm:ml-12 mr-auto' : 'ml-auto mr-3 sm:mr-12'
          } mt-2 sm:mt-3 text-[clamp(2.1rem,9.5vw,9rem)] leading-none`}
        >
          {glyph}
        </span>
      )}
      {secondaryGlyph && (
        <span
          ref={secondaryRef}
          className={`${secondaryClass} ${secondaryLit ? 'is-lit' : ''} absolute z-[5] opacity-70 sm:opacity-100 bottom-2 sm:bottom-3 left-3 sm:left-12 text-[clamp(1.85rem,8vw,7.5rem)] leading-none`}
        >
          {secondaryGlyph}
        </span>
      )}
    </div>
  );
}
