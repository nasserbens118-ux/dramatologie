import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  LayoutDashboard, PlusCircle, FileText, Cpu, Layers, 
  ShoppingBag, Calendar, MessageSquare, Settings, Users, 
  Award, Activity, LogOut, BookOpen, ShieldAlert
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const { t, direction } = useLanguage();
  const location = useLocation();

  if (!user) return null;

  const getMenuLinks = () => {
    switch (user.role) {
      case 'client':
        return [
          { label: t('menu.dashboard'), path: '/dashboard/client', hash: 'overview', icon: LayoutDashboard },
          { label: t('menu.submit'), path: '/dashboard/client/submit', icon: PlusCircle },
          { label: t('menu.myRequests'), path: '/dashboard/client', hash: 'requests', icon: FileText },
          { label: t('menu.aiAnalysis'), path: '/dashboard/client', hash: 'ai-analysis', icon: Cpu },
          { label: t('menu.expertReports'), path: '/dashboard/client', hash: 'reports', icon: Layers },
          { label: t('menu.marketplace'), path: '/marketplace', icon: ShoppingBag },
          { label: t('menu.workshops'), path: '/workshops', icon: Calendar },
          { label: t('menu.messages'), path: '#', icon: MessageSquare },
          { label: t('menu.settings'), path: '#', icon: Settings },
        ];
      case 'expert':
        return [
          { label: t('menu.dashboard'), path: '/dashboard/expert', hash: 'overview', icon: LayoutDashboard },
          { label: t('menu.assigned'), path: '/dashboard/expert', hash: 'assigned', icon: FileText },
          { label: t('menu.reviews'), path: '/dashboard/expert', hash: 'reviews', icon: Cpu },
          { label: t('menu.reportsReady'), path: '/dashboard/expert', hash: 'completed', icon: Layers },
          { label: t('menu.clientsFeedback'), path: '#', icon: MessageSquare },
          { label: t('menu.calendar'), path: '#', icon: Calendar },
          { label: t('menu.settings'), path: '#', icon: Settings },
        ];
      case 'admin':
        return [
          { label: t('menu.dashboard'), path: '/dashboard/admin', hash: 'overview', icon: LayoutDashboard },
          { label: t('menu.users'), path: '/dashboard/admin', hash: 'users', icon: Users },
          { label: t('menu.requestsTracking'), path: '/dashboard/admin', hash: 'requests', icon: ClockIcon },
          { label: t('menu.adminWorkshops'), path: '/dashboard/admin', hash: 'workshops', icon: Calendar },
          { label: t('menu.catalog'), path: '/dashboard/admin', hash: 'marketplace', icon: ShoppingBag },
          { label: t('menu.partners'), path: '/dashboard/admin', hash: 'partners', icon: Award },
          { label: t('menu.globalAnalytics'), path: '/dashboard/admin', hash: 'overview', icon: Activity },
          { label: t('menu.settings'), path: '#', icon: Settings },
        ];
      default:
        return [];
    }
  };

  // Workaround since Clock icon isn't directly matching lucide-react standard
  const ClockIcon = FileText;

  const links = getMenuLinks();

  return (
    <aside className={`saas-sidebar ${isOpen ? 'open' : ''}`}>
      {/* Brand Header */}
      <div style={{ height: '60px', padding: '0 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <BookOpen style={{ color: 'var(--accent-primary)', width: '22px', height: '22px' }} />
        <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
          {t('brand.title')} 
          <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.35rem', background: 'var(--accent-glow)', color: 'var(--accent-primary)', borderRadius: '4px', marginLeft: direction === 'rtl' ? '0' : '0.25rem', marginRight: direction === 'rtl' ? '0.25rem' : '0' }}>SaaS</span>
        </span>
      </div>

      {/* User Quick Info */}
      <div style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.01)' }}>
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--accent-glow)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--accent-primary)' }}>
          {user.avatar || user.name.charAt(0)}
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div style={{ fontWeight: 600, fontSize: '0.85rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user.name}</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px' }}>{user.role}</span>
        </div>
      </div>

      {/* Links Navigation */}
      <nav style={{ flex: 1, padding: '1.25rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', overflowY: 'auto' }}>
        {links.map((link, idx) => {
          const toPath = link.hash ? `${link.path}#${link.hash}` : link.path;
          const isActive = link.hash
            ? location.pathname === link.path && location.hash === `#${link.hash}`
            : location.pathname === link.path;

          const IconComponent = link.icon;

          return (
            <Link 
              key={idx} 
              to={toPath} 
              onClick={onClose}
              className={`saas-nav-link ${isActive ? 'active' : ''}`}
            >
              <IconComponent size={16} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Quick Logout */}
      <div style={{ padding: '1rem 0.75rem', borderTop: '1px solid var(--border-color)' }}>
        <button 
          onClick={logout} 
          className="saas-nav-link" 
          style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: direction === 'rtl' ? 'right' : 'left' }}
        >
          <LogOut size={16} style={{ color: 'var(--danger)', marginLeft: direction === 'rtl' ? '0.75rem' : '0', marginRight: direction === 'rtl' ? '0' : '0.75rem' }} />
          <span style={{ color: 'var(--danger)' }}>{t('logout')}</span>
        </button>
      </div>
    </aside>
  );
};
