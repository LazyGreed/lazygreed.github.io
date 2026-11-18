import { ReactNode } from 'react';

interface EditorialContainerProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'header' | 'footer' | 'main';
}

export function EditorialContainer({
  children,
  className = '',
  as: Component = 'div',
}: EditorialContainerProps) {
  return (
    <Component
      className={`mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-12 xl:px-[72px] ${className}`}
    >
      {children}
    </Component>
  );
}
