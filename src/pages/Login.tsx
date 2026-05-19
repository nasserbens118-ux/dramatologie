import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { UserCircle, Shield, Briefcase, Key, Globe } from 'lucide-react';

export const Login = () => {
  const { user, login, loading } = useAuth();
  const { t, direction, language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  
  // Custom manual input state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // If already logged in, redirect to respective dashboard
  if (user) {
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }

  const handleDemoLogin = async (demoEmail: string) => {
    try {
      setError('');
      await login(demoEmail, 'demo123');
      // The AuthContext will update, but we also redirect explicitly
      if (demoEmail.includes('client')) navigate('/dashboard/client');
      else if (demoEmail.includes('expert')) navigate('/dashboard/expert');
      else if (demoEmail.includes('admin')) navigate('/dashboard/admin');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
    }
  };

  const handleManualLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError('');
      await login(email, password);
      // Navigation is handled via user effect or component remount, but let's be explicit
      if (email.includes('client')) navigate('/dashboard/client');
      else if (email.includes('expert')) navigate('/dashboard/expert');
      else if (email.includes('admin')) navigate('/dashboard/admin');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 2rem 4rem 2rem', maxWidth: '1000px' }}>
      
      {/* Floating Language Switcher for logged-out users */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem', gap: '0.5rem' }}>
        <button 
          onClick={() => setLanguage(language === 'fr' ? 'ar' : 'fr')}
          className="btn btn-outline" 
          style={{ padding: '0.4rem 0.8rem', height: '34px', fontSize: '0.8rem', gap: '0.35rem' }}
        >
          <Globe size={14} />
          {language === 'fr' ? 'العربية (AR)' : 'Français (FR)'}
        </button>
      </div>

      <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
        {/* Demo Roles Section */}
        <div className="saas-card text-center" style={{ flex: '1', minWidth: '300px' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>
            {direction === 'rtl' ? 'بوابة المعاينة السريعة' : 'Demo Portal'}
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            {direction === 'rtl' ? 'اختر شخصية تجريبية لاستكشاف منصة دراماتورجي على الفور.' : 'Select a demo persona to explore the Dramaturgui Services platform instantly.'}
          </p>
          
          {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', padding: '0.5rem', background: 'rgba(220, 53, 69, 0.1)', borderRadius: '4px' }}>{error}</div>}

          <div className="grid gap-4">
            <button 
              className="btn btn-outline" 
              style={{ justifyContent: 'flex-start', padding: '1rem', display: 'flex', alignItems: 'center' }}
              onClick={() => handleDemoLogin('client@dramaturgui.demo')}
              disabled={loading}
            >
              <UserCircle size={24} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
              <div style={{ textAlign: direction === 'rtl' ? 'right' : 'left', marginLeft: direction === 'rtl' ? '0' : '1rem', marginRight: direction === 'rtl' ? '1rem' : '0' }}>
                <div style={{ fontWeight: 600 }}>{direction === 'rtl' ? 'معاينة الكاتب / المؤلف' : 'Client Demo'}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>client@dramaturgui.demo</div>
              </div>
            </button>

            <button 
              className="btn btn-outline" 
              style={{ justifyContent: 'flex-start', padding: '1rem', display: 'flex', alignItems: 'center' }}
              onClick={() => handleDemoLogin('expert@dramaturgui.demo')}
              disabled={loading}
            >
              <Briefcase size={24} style={{ color: '#28a745', flexShrink: 0 }} />
              <div style={{ textAlign: direction === 'rtl' ? 'right' : 'left', marginLeft: direction === 'rtl' ? '0' : '1rem', marginRight: direction === 'rtl' ? '1rem' : '0' }}>
                <div style={{ fontWeight: 600 }}>{direction === 'rtl' ? 'معاينة الخبير / المقيّم' : 'Expert / Dramaturg Demo'}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>expert@dramaturgui.demo</div>
              </div>
            </button>

            <button 
              className="btn btn-outline" 
              style={{ justifyContent: 'flex-start', padding: '1rem', display: 'flex', alignItems: 'center' }}
              onClick={() => handleDemoLogin('admin@dramaturgui.demo')}
              disabled={loading}
            >
              <Shield size={24} style={{ color: '#dc3545', flexShrink: 0 }} />
              <div style={{ textAlign: direction === 'rtl' ? 'right' : 'left', marginLeft: direction === 'rtl' ? '0' : '1rem', marginRight: direction === 'rtl' ? '1rem' : '0' }}>
                <div style={{ fontWeight: 600 }}>{direction === 'rtl' ? 'معاينة المدير العام' : 'Admin Demo'}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>admin@dramaturgui.demo</div>
              </div>
            </button>
          </div>
        </div>

        {/* Manual Login Section */}
        <div className="saas-card" style={{ flex: '1', minWidth: '300px' }}>
          <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
            {direction === 'rtl' ? 'تسجيل دخول يدوي' : 'Manual Login'}
          </h2>
          <form onSubmit={handleManualLogin}>
            <div className="form-group">
              <label className="form-label">{direction === 'rtl' ? 'البريد الإلكتروني' : 'Email Address'}</label>
              <input 
                type="email" 
                className="form-input" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@dramaturgui.demo"
                required 
              />
            </div>
            <div className="form-group">
              <label className="form-label">{direction === 'rtl' ? 'كلمة المرور' : 'Password'}</label>
              <input 
                type="password" 
                className="form-input" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }} disabled={loading}>
              <Key size={18} /> {loading ? (direction === 'rtl' ? 'جاري تسجيل الدخول...' : 'Signing In...') : (direction === 'rtl' ? 'دخول آمن للمنصة' : 'Sign In')}
            </button>
          </form>
        </div>
      </div>

    </div>
  );
};
