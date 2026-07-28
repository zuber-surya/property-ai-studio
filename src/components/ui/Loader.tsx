import React from 'react';
import { Loader2 } from 'lucide-react';

// Spinner
export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
}

const spinnerSizes = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-10 h-10',
};

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className = '', label }) => {
  return (
    <div className="inline-flex items-center gap-2">
      <Loader2 className={`animate-spin text-stone-800 ${spinnerSizes[size]} ${className}`} />
      {label && <span className="text-xs font-bold text-stone-600">{label}</span>}
    </div>
  );
};

// Skeleton
export interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  width,
  height,
  rounded = 'xl',
}) => {
  return (
    <div
      style={{ width, height }}
      className={`animate-pulse bg-stone-200/80 rounded-${rounded} ${className}`}
    />
  );
};

// Progress Bar
export interface ProgressProps {
  value: number; // 0 to 100
  max?: number;
  label?: string;
  showValue?: boolean;
  color?: 'default' | 'emerald' | 'amber' | 'rose' | 'blue';
}

const progressColors = {
  default: 'bg-stone-900',
  emerald: 'bg-emerald-600',
  amber: 'bg-amber-500',
  rose: 'bg-rose-600',
  blue: 'bg-blue-600',
};

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  label,
  showValue = false,
  color = 'default',
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className="space-y-1.5 w-full">
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs font-bold text-stone-700">
          {label && <span>{label}</span>}
          {showValue && <span>{Math.round(percentage)}%</span>}
        </div>
      )}
      <div className="w-full bg-stone-200 rounded-full h-2.5 overflow-hidden">
        <div
          className={`h-full transition-all duration-300 rounded-full ${progressColors[color]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
