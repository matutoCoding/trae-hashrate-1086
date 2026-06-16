import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  change?: string;
  icon: LucideIcon;
  color: string;
  className?: string;
}

export function StatCard({ title, value, unit, change, icon: Icon, color, className }: StatCardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-xl p-6 shadow-sm border border-stone-100 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-stone-500 font-medium">{title}</p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-stone-800">{value}</span>
            {unit && <span className="text-sm text-stone-500">{unit}</span>}
          </div>
          {change && (
            <p className="mt-2 text-xs text-emerald-600 font-medium flex items-center gap-1">
              <span className="w-0 h-0 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-emerald-500"></span>
              {change}
            </p>
          )}
        </div>
        <div
          className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center',
            color
          )}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}
