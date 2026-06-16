import { cn } from '@/lib/utils';
import { BatchStatus, OrderStatus, statusLabels, statusColors, orderStatusLabels, orderStatusColors } from '@/types';

interface StatusBadgeProps {
  status: BatchStatus | OrderStatus;
  type?: 'batch' | 'order';
  className?: string;
}

export function StatusBadge({ status, type = 'batch', className }: StatusBadgeProps) {
  const label = type === 'batch'
    ? statusLabels[status as BatchStatus]
    : orderStatusLabels[status as OrderStatus];
  const colorClass = type === 'batch'
    ? statusColors[status as BatchStatus]
    : orderStatusColors[status as OrderStatus];

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-all duration-300',
        colorClass,
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse"></span>
      {label}
    </span>
  );
}
