import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'accent';
  onClick?: () => void;
}

export default function KPICard({ title, value, icon: Icon, trend, variant = 'default', onClick }: KPICardProps) {
  const variantStyles = {
    default: 'bg-card',
    primary: 'bg-primary text-primary-foreground',
    accent: 'bg-accent text-accent-foreground',
  };

  const iconStyles = {
    default: 'bg-primary/10 text-primary',
    primary: 'bg-white/20 text-white',
    accent: 'bg-white/20 text-white',
  };

  return (
    <div
      className={`${variantStyles[variant]} border border-border ${onClick ? 'cursor-pointer hover:scale-105 transition-transform' : ''}`}
      style={{ padding: '24px', borderRadius: '12px' }}
      onClick={onClick}
    >
      <div className="flex items-start justify-between" style={{ marginBottom: '16px' }}>
        <div>
          <p className={variant === 'default' ? 'text-muted-foreground' : 'opacity-90'} style={{ fontSize: '14px', marginBottom: '8px' }}>
            {title}
          </p>
          <p style={{ fontSize: '28px', fontWeight: 500, lineHeight: '1.2', margin: 0 }}>{value}</p>
        </div>
        <div className={`${iconStyles[variant]} flex items-center justify-center`} style={{ width: '48px', height: '48px', borderRadius: '10px' }}>
          <Icon className="w-6 h-6" />
        </div>
      </div>

      {trend && (
        <div className="flex items-center" style={{ gap: '4px' }}>
          <span className={trend.isPositive ? 'text-success' : 'text-destructive'} style={{ fontSize: '12px', fontWeight: 500 }}>
            {trend.isPositive ? '↑' : '↓'} {trend.value}
          </span>
          <span className={variant === 'default' ? 'text-muted-foreground' : 'opacity-70'} style={{ fontSize: '12px' }}>
            vs mes anterior
          </span>
        </div>
      )}
    </div>
  );
}
