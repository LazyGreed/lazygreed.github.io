import { ReactNode } from 'react';

interface TechnicalFigureProps {
  figureNumber: string;
  kindLabel: string;
  caption: string;
  children: ReactNode;
  className?: string;
}

export function TechnicalFigure({
  figureNumber,
  kindLabel,
  caption,
  children,
  className = '',
}: TechnicalFigureProps) {
  return (
    <figure className={`border border-[#DCDDD5] bg-[#F7F7F2] ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCDDD5] px-4 py-2.5">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#17191B]">
          {figureNumber}
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#656A67]">
          {kindLabel}
        </span>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
      <figcaption className="border-t border-[#DCDDD5] px-4 py-3 font-sans leading-relaxed text-sm text-[#656A67]">
        {caption}
      </figcaption>
    </figure>
  );
}
