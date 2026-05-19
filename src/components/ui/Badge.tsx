import React from 'react';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'default' | 'primary';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  icon?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', icon, className = '', style }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success': return { background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' };
      case 'warning': return { background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)' };
      case 'danger': return { background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' };
      case 'info': return { background: 'rgba(59, 130, 246, 0.1)', color: 'var(--info)' };
      case 'primary': return { background: 'var(--accent-glow)', color: 'var(--accent-primary)' };
      default: return { background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' };
    }
  };

  const styles = getVariantStyles();

  return (
    <span 
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold ${className}`}
      style={{ ...styles, border: `1px solid ${styles.color}20`, ...style }} // 20 is hex opacity 12%
    >
      {icon && <span style={{ display: 'inline-flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </span>
  );
};
