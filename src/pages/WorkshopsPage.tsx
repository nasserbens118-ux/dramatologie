import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { mockDb, Workshop, WorkshopRegistration } from '../services/mockDb';
import { Calendar, Clock, MapPin, Users, BookOpen, Filter, Search, Award, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const WorkshopsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [userRegs, setUserRegs] = useState<WorkshopRegistration[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [formatFilter, setFormatFilter] = useState('all');

  const [registeredId, setRegisteredId] = useState<string | null>(null);

  const loadData = async () => {
    try {
      const list = await mockDb.getWorkshops();
      setWorkshops(list);

      if (user) {
        const regs = await mockDb.getUserRegistrations(user.id);
        setUserRegs(regs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const handleRegister = async (workshopId: string) => {
    if (!user) {
      alert('Veuillez vous connecter en tant que Client pour vous inscrire! / Please log in to register.');
      navigate('/login');
      return;
    }

    try {
      await mockDb.registerForWorkshop(user.id, workshopId);
      setRegisteredId(workshopId);
      loadData();
      setTimeout(() => setRegisteredId(null), 3000);
    } catch (err: any) {
      alert(err.message || 'Error registering');
    }
  };

  const filteredWorkshops = workshops.filter(w => {
    const matchesSearch = w.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          w.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = levelFilter === 'all' || w.level === levelFilter;
    const matchesFormat = formatFilter === 'all' || w.format === formatFilter;

    return matchesSearch && matchesLevel && matchesFormat;
  });

  const isRegistered = (workshopId: string) => {
    return userRegs.some(r => r.workshopId === workshopId);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '1400px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Ateliers de Formation / الورشات التدريبية</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
          Master dramatic writing and theatrical production. Join specialized classes led by academic and professional industry experts in Algeria.
        </p>
      </div>

      <div className="grid grid-cols-12" style={{ gap: '2rem' }}>
        
        {/* Filters Sidebar */}
        <div className="col-span-3">
          <div className="saas-card" style={{ padding: '1.5rem', position: 'sticky', top: '2rem' }}>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={18} /> Filters
            </h3>

            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Search</label>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', top: '10px', left: '10px', color: 'var(--text-secondary)' }} />
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Instructor or topic..." 
                  style={{ paddingLeft: '2.2rem' }}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label className="form-label" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Skill Level</label>
              <select className="form-input" value={levelFilter} onChange={e => setLevelFilter(e.target.value)}>
                <option value="all">All Levels</option>
                <option value="beginner">Beginner / مبتدئ</option>
                <option value="intermediate">Intermediate / متوسط</option>
                <option value="advanced">Advanced / متقدم</option>
              </select>
            </div>

            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label className="form-label" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Format</label>
              <select className="form-input" value={formatFilter} onChange={e => setFormatFilter(e.target.value)}>
                <option value="all">All Formats</option>
                <option value="online">Online / عن بعد</option>
                <option value="in_person">In Person / حضورياً</option>
                <option value="hybrid">Hybrid / هجين</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="col-span-9">
          {loading ? (
            <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading schedule...</div>
          ) : (
            <div className="grid grid-cols-2" style={{ gap: '1.5rem' }}>
              {filteredWorkshops.length === 0 ? (
                <div className="col-span-2 saas-card" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No training workshops match your selection.
                </div>
              ) : (
                filteredWorkshops.map(w => {
                  const registered = isRegistered(w.id);
                  const justRegistered = registeredId === w.id;
                  
                  return (
                    <div key={w.id} className="saas-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                      <div className="flex justify-between items-start mb-4">
                        <span style={{ 
                          background: w.level === 'advanced' ? 'rgba(220,53,69,0.1)' : w.level === 'intermediate' ? 'rgba(255,193,7,0.1)' : 'rgba(40,167,69,0.1)',
                          color: w.level === 'advanced' ? 'var(--warning)' : w.level === 'intermediate' ? 'var(--accent-secondary)' : 'var(--success)',
                          padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                          {w.level}
                        </span>
                        <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-secondary)' }}>
                          {w.price.toLocaleString()} DZD
                        </span>
                      </div>

                      <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.3rem', lineHeight: 1.3 }}>{w.title}</h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flex: 1, marginBottom: '1.5rem' }}>
                        {w.description}
                      </p>

                      {/* Workshop Metadata */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Clock size={14} /> {w.duration}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', textTransform: 'capitalize' }}>
                          <MapPin size={14} /> {w.format}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Award size={14} /> {w.instructor}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Users size={14} /> {w.enrolled} / {w.capacity} Seats
                        </div>
                      </div>

                      {registered ? (
                        <button className="btn btn-outline" style={{ width: '100%', borderColor: 'var(--success)', color: 'var(--success)', cursor: 'default' }} disabled>
                          <CheckCircle size={16} style={{ marginRight: '0.5rem' }} /> Registered
                        </button>
                      ) : justRegistered ? (
                        <button className="btn btn-outline" style={{ width: '100%', borderColor: 'var(--success)', color: 'var(--success)' }} disabled>
                          Confirming...
                        </button>
                      ) : (
                        <button 
                          className="btn btn-primary" 
                          style={{ width: '100%' }}
                          onClick={() => handleRegister(w.id)}
                          disabled={w.enrolled >= w.capacity}
                        >
                          {w.enrolled >= w.capacity ? 'Fully Booked' : 'Register Now'}
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
