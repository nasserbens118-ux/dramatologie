import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { BookOpen, UserCircle, LogOut } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { direction, language } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  // Hide the global Navbar on the Landing page since it renders its own full custom header.
  if (location.pathname === '/') {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{ 
      padding: '1rem 2rem', 
      borderBottom: '1px solid var(--border-color)', 
      background: '#FFFFFF', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      flexDirection: direction === 'rtl' ? 'row-reverse' : 'row'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-primary)', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
        <BookOpen style={{ color: 'var(--accent-primary)' }} />
        <span style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--accent-primary)', fontFamily: 'var(--font-heading)' }}>
          {language === 'ar' ? 'دراماتورجي' : 'Dramaturgui'}
        </span>
      </Link>
      
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
        <Link to="/services" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
          {language === 'ar' ? 'الخدمات' : 'Services'}
        </Link>
        <Link to="/marketplace" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
          {language === 'ar' ? 'المتجر' : 'Scripts'}
        </Link>
        <Link to="/workshops" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
          {language === 'ar' ? 'الورشات' : 'Workshops'}
        </Link>
        <Link to="/partnerships" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
          {language === 'ar' ? 'الشراكات' : 'Partnerships'}
        </Link>
        
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
            <Link to={`/dashboard/${user.role}`} className="nav-link" style={{ color: 'var(--accent-primary)', fontWeight: 700, fontSize: '0.9rem' }}>
              {language === 'ar' ? 'تجربة المنصة' : 'Portal Demo'}
            </Link>
            <button id="logout-btn" onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.45rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.35rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
              <LogOut size={14} /> 
              <span>{language === 'ar' ? 'خروج' : 'Logout'}</span>
            </button>
          </div>
        ) : (
          <Link to="/login" className="btn btn-primary" style={{ padding: '0.55rem 1.25rem', borderRadius: '6px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.35rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
            <UserCircle size={16} /> 
            <span>{language === 'ar' ? 'بوابة المعاينة' : 'Accéder Demo'}</span>
          </Link>
        )}
      </div>
    </nav>
  );
};
