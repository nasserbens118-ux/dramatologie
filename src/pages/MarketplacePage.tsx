import React, { useEffect, useState } from 'react';
import { mockDb, Script, User } from '../services/mockDb';
import { Search, Filter, BookOpen, User as UserIcon, Tag, Globe, MessageSquare, ShieldCheck, DollarSign, CheckCircle } from 'lucide-react';
import { Modal } from '../components/Modal';

export const MarketplacePage = () => {
  const [scripts, setScripts] = useState<Script[]>([]);
  const [users, setUsers] = useState<Record<string, User>>({});
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [languageFilter, setLanguageFilter] = useState('all');

  // Modal State
  const [selectedScript, setSelectedScript] = useState<Script | null>(null);
  const [requestSent, setRequestSent] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const allScripts = await mockDb.getAllScripts();
        const available = allScripts.filter(s => s.availableForSale);
        setScripts(available);

        // Fetch authors
        const userMap: Record<string, User> = {};
        for (const s of available) {
          if (!userMap[s.authorId]) {
            try {
              userMap[s.authorId] = await mockDb.getUser(s.authorId);
            } catch (e) {
              // Ignore
            }
          }
        }
        setUsers(userMap);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredScripts = scripts.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (users[s.authorId]?.name || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || s.textType === typeFilter;
    const matchesLang = languageFilter === 'all' || s.language === languageFilter;
    
    return matchesSearch && matchesType && matchesLang;
  });

  const handleRequestLicensing = () => {
    setRequestSent(true);
    setTimeout(() => {
      setRequestSent(false);
      setSelectedScript(null);
    }, 3000);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '1400px' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Catalogue Digital / المكتبة الرقمية</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
          Discover premium, expert-reviewed original dramatic texts. License scripts for your next theatrical production, short film, or television project.
        </p>
      </div>

      <div className="grid grid-cols-12" style={{ gap: '2rem' }}>
        
        {/* Sidebar Filters */}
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
                  placeholder="Title or author..." 
                  style={{ paddingLeft: '2.2rem' }}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label className="form-label" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Text Category</label>
              <select className="form-input" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                <option value="all">All Categories</option>
                <option value="theatre_play">Theatre Play / مسرحية</option>
                <option value="short_film">Short Film / فيلم قصير</option>
                <option value="children_theatre">Children's Theatre / مسرح الطفل</option>
                <option value="tv_drama">TV Drama / دراما تلفزيونية</option>
              </select>
            </div>

            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label className="form-label" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Language</label>
              <select className="form-input" value={languageFilter} onChange={e => setLanguageFilter(e.target.value)}>
                <option value="all">All Languages</option>
                <option value="arabic">Arabic / العربية</option>
                <option value="french">French / Français</option>
                <option value="english">English / English</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="col-span-9">
          {loading ? (
            <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading catalogue...</div>
          ) : (
            <div className="grid grid-cols-2" style={{ gap: '1.5rem' }}>
              {filteredScripts.length === 0 ? (
                <div className="col-span-2 saas-card" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No texts found matching your criteria.
                </div>
              ) : (
                filteredScripts.map(script => (
                  <div key={script.id} className="saas-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem', lineHeight: 1.3 }}>{script.title}</h3>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <UserIcon size={14} /> {users[script.authorId]?.name || 'Unknown Author'}
                        </div>
                      </div>
                      <span style={{ 
                        background: 'rgba(212,175,55,0.1)', color: 'var(--accent-secondary)', 
                        padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600,
                        border: '1px solid rgba(212,175,55,0.2)'
                      }}>
                        {script.price} DZD
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', background: 'var(--bg-tertiary)', padding: '0.2rem 0.6rem', borderRadius: '12px' }}>
                        <Tag size={12} /> {script.textType.replace('_', ' ')}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', background: 'var(--bg-tertiary)', padding: '0.2rem 0.6rem', borderRadius: '12px' }}>
                        <Globe size={12} /> <span style={{ textTransform: 'capitalize' }}>{script.language}</span>
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', background: 'rgba(138,43,226,0.1)', color: 'var(--accent-primary)', padding: '0.2rem 0.6rem', borderRadius: '12px' }}>
                        <ShieldCheck size={12} /> Expert Reviewed
                      </span>
                    </div>

                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flex: 1, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                      {script.synopsis}
                    </p>

                    <button 
                      className="btn btn-outline" 
                      style={{ marginTop: '1.5rem', width: '100%' }}
                      onClick={() => setSelectedScript(script)}
                    >
                      View Details & License
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

      </div>

      {/* Script Details Modal */}
      {selectedScript && (
        <Modal isOpen={!!selectedScript} onClose={() => { setSelectedScript(null); setRequestSent(false); }} title="Text Details / تفاصيل النص">
          {requestSent ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <CheckCircle size={48} style={{ color: 'var(--success)', margin: '0 auto 1rem auto' }} />
              <h3>Licensing Request Sent</h3>
              <p style={{ color: 'var(--text-secondary)' }}>The author and administration will contact you shortly to finalize the licensing agreement.</p>
            </div>
          ) : (
            <div>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{selectedScript.title}</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <UserIcon size={16} /> By <strong>{users[selectedScript.authorId]?.name || 'Unknown'}</strong>
              </p>

              <div className="grid grid-cols-2" style={{ gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px' }}>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.2rem' }}>Category</div>
                  <strong style={{ textTransform: 'capitalize' }}>{selectedScript.textType.replace('_', ' ')}</strong>
                </div>
                <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px' }}>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.2rem' }}>Target Audience</div>
                  <strong style={{ textTransform: 'capitalize' }}>{selectedScript.targetAudience}</strong>
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ marginBottom: '0.5rem' }}>Synopsis</h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{selectedScript.synopsis}</p>
              </div>

              {/* Simulated Analytical Scores */}
              <div style={{ border: '1px solid var(--accent-primary)', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', background: 'rgba(138,43,226,0.05)' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ShieldCheck size={18} /> Evaluation Analytics (Mock)
                </h4>
                <div className="grid grid-cols-2" style={{ gap: '1.5rem' }}>
                  <div>
                    <div className="flex justify-between" style={{ fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                      <span>Dramatic Potential</span>
                      <strong>88%</strong>
                    </div>
                    <div style={{ height: '6px', background: 'var(--bg-tertiary)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: '88%', height: '100%', background: 'var(--success)' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between" style={{ fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                      <span>Production Readiness</span>
                      <strong>92%</strong>
                    </div>
                    <div style={{ height: '6px', background: 'var(--bg-tertiary)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: '92%', height: '100%', background: '#17a2b8' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-center" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Licensing Fee</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-secondary)' }}>{selectedScript.price} DZD</div>
                </div>
                <button className="btn btn-primary" onClick={handleRequestLicensing} style={{ padding: '1rem 2rem' }}>
                  Request Licensing <MessageSquare size={16} style={{ marginLeft: '0.5rem' }} />
                </button>
              </div>
            </div>
          )}
        </Modal>
      )}

    </div>
  );
};
