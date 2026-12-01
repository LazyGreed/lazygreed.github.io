import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface SectionHeadingProps {
  label: string;
  actionLabel?: string;
  actionTo?: string;
  rightLabel?: string;
  className?: string;
}

export function SectionHeading({
  label,
  actionLabel,
  actionTo,
  rightLabel,
  className = '',
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DCDDD5] pb-4 ${className}`}
    >
      <h2 className="font-mono text-xs tracking-[0.12em] text-[#656A67] uppercase">
        {label}
      </h2>
      {actionLabel && actionTo ? (
        <Link
          to={actionTo}
          className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.06em] text-[#17191B] uppercase transition-colors duration-150 hover:text-[#485BFF] whitespace-nowrap shrink-0"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      ) : (
        rightLabel && (
          <span className="font-mono text-xs tracking-[0.12em] text-[#656A67] uppercase whitespace-nowrap shrink-0">
            {rightLabel}
          </span>
        )
      )}
    </div>
  );
}
