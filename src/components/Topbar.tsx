import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockDb, Notification } from '../services/mockDb';
import { Bell, Search, Menu, User, LogOut, ChevronDown, Check, X, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TopbarProps {
  onToggleSidebar: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const { language, setLanguage, t, direction } = useLanguage();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    if (!user) return;
    const fetchNotifs = async () => {
      const data = await mockDb.getNotifications(user.id);
      setNotifications(data);
    };
    fetchNotifs();
    const interval = setInterval(fetchNotifs, 5000);
    return () => clearInterval(interval);
  }, [user]);

  if (!user) return null;

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAsRead = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await mockDb.markNotificationAsRead(id);
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const getWorkspaceTitle = () => {
    switch (user.role) {
      case 'client': return t('workspace.client');
      case 'expert': return t('workspace.expert');
      case 'admin': return t('workspace.admin');
      default: return t('menu.dashboard');
    }
  };

  return (
    <header className="saas-topbar">
      {/* Left section: Drawer Toggle + Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button 
          onClick={onToggleSidebar}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.25rem' }}
          className="btn-drawer-toggle"
        >
          <Menu size={20} style={{ color: 'var(--text-secondary)' }} />
        </button>
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>DRAMATURGUI</span>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>{getWorkspaceTitle()}</h2>
        </div>
      </div>

      {/* Middle section: Global Search Bar */}
      <div style={{ display: 'flex', alignItems: 'center', position: 'relative', flex: 1, maxWidth: '360px', margin: '0 2rem' }}>
        <Search size={16} style={{ position: 'absolute', left: direction === 'rtl' ? 'auto' : '10px', right: direction === 'rtl' ? '10px' : 'auto', color: 'var(--text-muted)' }} />
        <input 
          type="text" 
          placeholder={t('search.placeholder')} 
          className="form-input" 
          style={{ paddingLeft: direction === 'rtl' ? '1rem' : '2rem', paddingRight: direction === 'rtl' ? '2rem' : '1rem', height: '34px', fontSize: '0.825rem', background: 'var(--bg-primary)' }}
        />
      </div>

      {/* Right section: Notifications + Profile Avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', position: 'relative' }}>
        
        {/* Language Switcher */}
        <div style={{ display: 'flex', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '30px', padding: '2px', gap: '2px' }}>
          <button 
            onClick={() => setLanguage('fr')}
            style={{ 
              border: 'none', 
              background: language === 'fr' ? 'var(--accent-primary)' : 'transparent', 
              color: language === 'fr' ? '#FFFDF9' : 'var(--text-secondary)',
              padding: '0.25rem 0.6rem',
              fontSize: '0.7rem',
              fontWeight: 700,
              borderRadius: '20px',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            FR
          </button>
          <button 
            onClick={() => setLanguage('ar')}
            style={{ 
              border: 'none', 
              background: language === 'ar' ? 'var(--accent-primary)' : 'transparent', 
              color: language === 'ar' ? '#FFFDF9' : 'var(--text-secondary)',
              padding: '0.25rem 0.6rem',
              fontSize: '0.7rem',
              fontWeight: 700,
              borderRadius: '20px',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            AR
          </button>
        </div>
        
        {/* Notification bell popover */}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => { setShowNotifications(!showNotifications); setShowProfileMenu(false); }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative', padding: '0.25rem', display: 'flex', alignItems: 'center' }}
          >
            <Bell size={18} style={{ color: 'var(--text-secondary)' }} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '0',
                right: '0',
                width: '15px',
                height: '15px',
                background: 'var(--accent-primary)',
                color: '#FFFDF9',
                fontSize: '0.6rem',
                fontWeight: 800,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--bg-secondary)'
              }}>
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifications && (
            <div className="saas-card" style={{
              position: 'absolute',
              top: '40px',
              right: '0',
              width: '320px',
              maxHeight: '380px',
              padding: '1rem',
              zIndex: 100,
              boxShadow: 'var(--shadow-lg)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              flexDirection: 'column',
              animation: 'fadeIn 0.15s ease'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>Notifications Récentes</span>
                <span style={{ fontSize: '0.75rem', background: 'var(--accent-glow)', color: 'var(--accent-primary)', padding: '0.1rem 0.4rem', borderRadius: '10px', fontWeight: 600 }}>{unreadCount} nouvelles</span>
              </div>
              <div style={{ overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {notifications.length === 0 ? (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0', fontSize: '0.8rem' }}>Aucune notification</div>
                ) : (
                  notifications.map(n => (
                    <div 
                      key={n.id} 
                      style={{
                        padding: '0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        background: n.read ? 'transparent' : 'var(--bg-tertiary)',
                        borderLeft: `3px solid ${n.type === 'alert' ? 'var(--danger)' : n.type === 'warning' ? 'var(--warning)' : 'var(--accent-primary)'}`,
                        fontSize: '0.78rem',
                        position: 'relative'
                      }}
                    >
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.15rem' }}>{n.title}</div>
                      <div style={{ color: 'var(--text-secondary)', lineHeight: 1.3 }}>{n.message}</div>
                      {!n.read && (
                        <button 
                          onClick={(e) => handleMarkAsRead(n.id, e)}
                          style={{
                            position: 'absolute', top: '6px', right: '6px', border: 'none', background: 'none', cursor: 'pointer',
                            color: 'var(--success)'
                          }}
                          title="Marquer comme lu"
                        >
                          <Check size={14} />
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile dropdown */}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => { setShowProfileMenu(!showProfileMenu); setShowNotifications(false); }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-glow)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--accent-primary)', fontSize: '0.85rem' }}>
              {user.avatar || user.name.charAt(0)}
            </div>
            <ChevronDown size={14} style={{ color: 'var(--text-secondary)' }} />
          </button>

          {showProfileMenu && (
            <div className="saas-card" style={{
              position: 'absolute',
              top: '40px',
              right: '0',
              width: '200px',
              padding: '0.75rem',
              zIndex: 100,
              boxShadow: 'var(--shadow-lg)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
              animation: 'fadeIn 0.15s ease'
            }}>
              <div style={{ padding: '0.5rem 0.75rem', borderBottom: '1px solid var(--border-color)', marginBottom: '0.25rem' }}>
                <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{user.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email}</div>
              </div>
              <Link 
                to={`/dashboard/${user.role}`}
                onClick={() => setShowProfileMenu(false)}
                className="saas-nav-link"
                style={{ fontSize: '0.8rem', padding: '0.4rem 0.75rem' }}
              >
                <User size={14} style={{ marginLeft: direction === 'rtl' ? '0.5rem' : '0', marginRight: direction === 'rtl' ? '0' : '0.5rem' }} /> {t('profile')}
              </Link>
              <button 
                onClick={logout}
                className="saas-nav-link"
                style={{ fontSize: '0.8rem', padding: '0.4rem 0.75rem', border: 'none', background: 'none', width: '100%', cursor: 'pointer', textAlign: direction === 'rtl' ? 'right' : 'left' }}
              >
                <LogOut size={14} style={{ color: 'var(--danger)', marginLeft: direction === 'rtl' ? '0.5rem' : '0', marginRight: direction === 'rtl' ? '0' : '0.5rem' }} />
                <span style={{ color: 'var(--danger)' }}>{t('logout')}</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};
