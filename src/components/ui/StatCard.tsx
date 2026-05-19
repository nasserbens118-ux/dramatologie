import React from 'react';

type StatCardVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'primary';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  variant?: StatCardVariant;
  subtitle?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon, variant = 'default', subtitle }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success': return { bg: 'rgba(16, 185, 129, 0.08)', color: 'var(--success)' };
      case 'warning': return { bg: 'rgba(245, 158, 11, 0.08)', color: 'var(--warning)' };
      case 'danger': return { bg: 'rgba(239, 68, 68, 0.08)', color: 'var(--danger)' };
      case 'info': return { bg: 'rgba(59, 130, 246, 0.08)', color: 'var(--info)' };
      case 'primary': return { bg: 'var(--accent-glow)', color: 'var(--accent-primary)' };
      default: return { bg: 'var(--bg-tertiary)', color: 'var(--text-secondary)' };
    }
  };

  const styles = getVariantStyles();

  return (
    <div className="saas-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
        <div style={{ 
          width: '42px', height: '42px', borderRadius: '8px', 
          background: styles.bg, color: styles.color,
          display: 'flex', alignItems: 'center', justifyContent: 'center' 
        }}>
          {icon}
        </div>
        <div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
            {value}
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {title}
          </div>
        </div>
      </div>
      {subtitle && (
        <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          {subtitle}
        </div>
      )}
    </div>
  );
};
