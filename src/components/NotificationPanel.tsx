import React, { useState, useEffect } from 'react';
import { Bell, Check, Info, AlertTriangle, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { mockDb, Notification } from '../services/mockDb';

interface NotificationPanelProps {
  userId: string;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({ userId }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const data = await mockDb.getNotifications(userId);
      setNotifications(data);
    } catch (err) {
      console.error('Error fetching notifications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
    // Poll every 5 seconds for live simulation demo
    const interval = setInterval(fetchNotifications, 5000);
    return () => clearInterval(interval);
  }, [userId]);

  const handleMarkAsRead = async (id: string) => {
    try {
      await mockDb.markNotificationAsRead(id);
      setNotifications(prev => 
        prev.map(n => n.id === id ? { ...n, read: true } : n)
      );
    } catch (err) {
      console.error(err);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotifIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={18} style={{ color: 'var(--success)' }} />;
      case 'warning':
        return <AlertCircle size={18} style={{ color: 'var(--warning)' }} />;
      case 'alert':
        return <AlertTriangle size={18} style={{ color: '#dc3545' }} />;
      default:
        return <Info size={18} style={{ color: '#17a2b8' }} />;
    }
  };

  const getNotifStyles = (notif: Notification) => {
    const borderLeftColor = 
      notif.type === 'success' ? 'var(--success)' :
      notif.type === 'warning' ? 'var(--warning)' :
      notif.type === 'alert' ? '#dc3545' : '#17a2b8';

    return {
      borderLeft: `4px solid ${borderLeftColor}`,
      background: notif.read ? 'rgba(0,0,0,0.02)' : 'rgba(92, 6, 23, 0.04)',
      opacity: notif.read ? 0.75 : 1,
      transition: 'all 0.3s ease'
    };
  };

  return (
    <div className="saas-card mb-8" style={{ padding: '1.25rem' }}>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div style={{ position: 'relative' }}>
            <Bell size={22} style={{ color: 'var(--accent-primary)' }} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-6px',
                right: '-6px',
                background: 'var(--accent-primary)',
                color: 'white',
                fontSize: '0.7rem',
                fontWeight: 700,
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
              }}>
                {unreadCount}
              </span>
            )}
          </div>
          <div>
            <h4 style={{ margin: 0, fontSize: '1.1rem' }}>
              Centre de Notifications / مركز التنبيهات
            </h4>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              Notifications et alertes de suivi en temps réel
            </span>
          </div>
        </div>
        <button 
          className="btn btn-outline" 
          style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', gap: '0.25rem' }}
          onClick={fetchNotifications}
        >
          <RefreshCw size={12} /> Actualiser
        </button>
      </div>

      {loading ? (
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '1rem' }}>
          Chargement des alertes...
        </div>
      ) : notifications.length === 0 ? (
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '1.5rem', background: 'rgba(0,0,0,0.01)', borderRadius: '6px' }}>
          Aucune notification active / لا توجد تنبيهات نشطة
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '0.75rem', maxHeight: '250px', overflowY: 'auto', paddingRight: '0.25rem' }}>
          {notifications.map(notif => (
            <div 
              key={notif.id} 
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                padding: '0.85rem 1rem',
                borderRadius: '6px',
                gap: '1rem',
                ...getNotifStyles(notif)
              }}
            >
              <div style={{ display: 'flex', gap: '1rem', flex: 1 }}>
                <div style={{ marginTop: '2px' }}>
                  {getNotifIcon(notif.type)}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="flex justify-between items-center mb-1">
                    <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                      {notif.title}
                    </strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {notif.message}
                  </p>
                </div>
              </div>
              {!notif.read && (
                <button 
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '4px',
                    cursor: 'pointer',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-secondary)',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                  onClick={() => handleMarkAsRead(notif.id)}
                  title="Marquer comme lu"
                >
                  <Check size={14} style={{ color: 'var(--success)' }} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
