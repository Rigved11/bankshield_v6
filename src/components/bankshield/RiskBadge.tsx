import type { Transaction } from '../../types/bankshield';
import { cn, getRiskBgColor } from '../../lib/bankshield-utils';

interface RiskBadgeProps {
  level: Transaction['riskLevel'];
  score?: number;
  size?: 'sm' | 'md';
  className?: string;
}

const LABELS: Record<Transaction['riskLevel'], string> = {
  low: 'Low Risk',
  medium: 'Medium',
  high: 'High Risk',
  critical: 'Critical',
};

const DOTS: Record<Transaction['riskLevel'], string> = {
  low: 'bg-green-500',
  medium: 'bg-amber-500',
  high: 'bg-orange-500',
  critical: 'bg-red-500',
};

export const RiskBadge = ({ level, score, size = 'sm', className }: RiskBadgeProps) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        getRiskBgColor(level),
        className
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full', DOTS[level])} />
      {LABELS[level]}
      {score !== undefined && <span className="opacity-70">({score})</span>}
    </span>
  );
};

// Risk Meter bar
interface RiskMeterProps {
  score: number;
  showLabel?: boolean;
  className?: string;
}

export const RiskMeter = ({ score, showLabel = true, className }: RiskMeterProps) => {
  const pct = Math.min((score / 1000) * 100, 100);
  const color =
    score < 300 ? 'bg-green-500' :
    score < 600 ? 'bg-amber-500' :
    score < 800 ? 'bg-orange-500' :
    'bg-red-500';

  return (
    <div className={cn('space-y-1', className)}>
      {showLabel && (
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Risk Score</span>
          <span className="font-medium text-foreground">{score}/1000</span>
        </div>
      )}
      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-700', color)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
