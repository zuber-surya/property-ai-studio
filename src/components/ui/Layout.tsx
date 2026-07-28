import React from 'react';

// Container
export interface ContainerProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
}

const containerSizes = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-7xl',
  xl: 'max-w-[1400px]',
  full: 'max-w-full',
};

export const Container: React.FC<ContainerProps> = ({
  children,
  size = 'lg',
  className = '',
}) => {
  return (
    <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${containerSizes[size]} ${className}`}>
      {children}
    </div>
  );
};

// Responsive Grid
export interface GridProps {
  children: React.ReactNode;
  cols?: 1 | 2 | 3 | 4 | 6;
  gap?: 2 | 4 | 6 | 8;
  className?: string;
}

const gridCols = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
};

const gridGaps = {
  2: 'gap-2',
  4: 'gap-4',
  6: 'gap-6',
  8: 'gap-8',
};

export const Grid: React.FC<GridProps> = ({
  children,
  cols = 3,
  gap = 6,
  className = '',
}) => {
  return <div className={`grid ${gridCols[cols]} ${gridGaps[gap]} ${className}`}>{children}</div>;
};

// Stack (Flex column/row)
export interface StackProps {
  children: React.ReactNode;
  direction?: 'col' | 'row';
  align?: 'start' | 'center' | 'end' | 'between';
  gap?: 1 | 2 | 3 | 4 | 6 | 8;
  className?: string;
}

export const Stack: React.FC<StackProps> = ({
  children,
  direction = 'col',
  align = 'start',
  gap = 4,
  className = '',
}) => {
  const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    between: 'items-center justify-between',
  };

  return (
    <div
      className={`flex ${
        direction === 'col' ? 'flex-col' : 'flex-row'
      } ${alignClasses[align]} gap-${gap} ${className}`}
    >
      {children}
    </div>
  );
};

// Page Header
export interface PageHeaderProps {
  title: string;
  description?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  badge,
  actions,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-200">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight">{title}</h1>
          {badge}
        </div>
        {description && <p className="text-sm text-stone-500 font-medium">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
};
