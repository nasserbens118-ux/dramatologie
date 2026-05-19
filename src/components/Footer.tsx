import React from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export const Footer = () => {
  const location = useLocation();
  const { language } = useLanguage();

  // Hide global footer on landing page to avoid duplicates
  if (location.pathname === '/') {
    return null;
  }

  return (
    <footer style={{ 
      padding: '2.5rem 2rem', 
      borderTop: '1px solid var(--border-color)', 
      textAlign: 'center', 
      background: 'var(--bg-secondary)', 
      marginTop: 'auto' 
    }}>
      <p style={{ margin: 0, fontWeight: 700, color: 'var(--accent-primary)', fontSize: '0.95rem' }}>
        {language === 'ar' ? 'خدمات دراماتورجي — تميز فني وتدقيق النصوص' : 'Dramaturgui Services / خدمات دراماتورجيا'}
      </p>
      <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        {language === 'ar' 
          ? 'منصة الخدمات المسرحية والسينمائية المتكاملة للكتاب المحترفين والهيئات'
          : 'Projet Labellisé « Startup » • Incubateur Universitaire • Algiers, Algeria'}
      </p>
      <p style={{ margin: '1rem 0 0 0', fontSize: '0.75rem', color: 'var(--text-muted)', opacity: 0.8 }}>
        &copy; {new Date().getFullYear()} {language === 'ar' ? 'دراماتورجي. جميع الحقوق محفوظة.' : 'Dramaturgui. All rights reserved.'}
      </p>
    </footer>
  );
};
