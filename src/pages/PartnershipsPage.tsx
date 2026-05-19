import React, { useState } from 'react';
import { mockDb, Partner } from '../services/mockDb';
import { Award, Landmark, PlayCircle, GraduationCap, Users, School, Globe, MessageSquare, CheckCircle, Handshake } from 'lucide-react';

export const PartnershipsPage = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState<Partner['type']>('university');
  const [requestedPartnership, setRequestedPartnership] = useState<Partner['requestedPartnership']>('training');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await mockDb.submitPartnershipRequest({
        name,
        contactPerson,
        email,
        phone,
        type,
        requestedPartnership,
        message
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        // Reset form
        setName('');
        setContactPerson('');
        setEmail('');
        setPhone('');
        setType('university');
        setRequestedPartnership('training');
        setMessage('');
      }, 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const sectors = [
    { name: 'University Incubators', arabic: 'الحاضنات الجامعية', icon: <GraduationCap size={24} style={{ color: 'var(--accent-primary)' }} />, desc: 'Bridging scholarly research, student talent, and entrepreneurial startup frameworks.' },
    { name: 'Theatre Institutions', arabic: 'المؤسسات المسرحية', icon: <Landmark size={24} style={{ color: 'var(--accent-secondary)' }} />, desc: 'Partnering on script doctoring, staging committees, and actor workshops.' },
    { name: 'Cultural Cooperatives', arabic: 'التعاونيات الثقافية', icon: <Users size={24} style={{ color: 'var(--success)' }} />, desc: 'Enabling local artistic independence and community stage productions.' },
    { name: 'Film & TV Companies', arabic: 'شركات الإنتاج السينمائي والتلفزيوني', icon: <PlayCircle size={24} style={{ color: '#17a2b8' }} />, desc: 'Script doctoring and adapting literary publications for modern Algerian screenplays.' },
    { name: 'Schools & Academies', arabic: 'المدارس والمعاهد التعليمية', icon: <School size={24} style={{ color: '#ffc107' }} />, desc: 'Integrating fundamental creative dramaturgy programs in curricula.' },
    { name: 'Cultural Associations', arabic: 'الجمعيات الثقافية', icon: <Globe size={24} style={{ color: 'var(--accent-primary)' }} />, desc: 'Fostering cultural preservation and playwriting platforms throughout Algeria.' }
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '1400px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', color: 'var(--text-primary)' }}>
          <Handshake size={42} style={{ color: 'var(--accent-secondary)' }} /> B2B Partnerships / الشراكات المؤسساتية
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
          Connect with Dramaturgui Services to institutionalize script curation, access professional dramaturgical reviews, or co-develop writing workshops.
        </p>
      </div>

      <div className="grid grid-cols-12" style={{ gap: '3rem' }}>
        
        {/* Left Side: Potential sectors */}
        <div className="col-span-6">
          <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            Who We Partner With / شركاؤنا المحتملون
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2.5rem' }}>
            We work with public, private, and academic institutions in the Arab world to build sustainable pathways for cultural production. Our partnerships cover co-writing initiatives, regional playwriting committees, academic placements, and professional licensing pathways.
          </p>

          <div className="grid grid-cols-2" style={{ gap: '1.5rem' }}>
            {sectors.map((sec, idx) => (
              <div key={idx} style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div style={{ padding: '0.4rem', background: 'var(--bg-tertiary)', borderRadius: '6px' }}>{sec.icon}</div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.05rem' }}>{sec.name}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-heading)' }}>{sec.arabic}</span>
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>{sec.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Partnership request form */}
        <div className="col-span-6">
          <div className="saas-card" style={{ padding: '3rem', border: '1px solid rgba(212,175,55,0.2)' }}>
            
            {success ? (
              <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <CheckCircle size={56} style={{ color: 'var(--success)', margin: '0 auto 1.5rem auto' }} />
                <h3>Proposal Submitted Successfully!</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Our B2B relations team will review your proposal and contact you within 2 business days.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Submit Partnership Proposal / تقديم طلب شراكة</h3>
                
                <div className="form-group">
                  <label className="form-label">Institution Name / اسم المؤسسة *</label>
                  <input type="text" className="form-input" required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. University of Algiers II" />
                </div>

                <div className="form-group">
                  <label className="form-label">Contact Person / الشخص المسؤول *</label>
                  <input type="text" className="form-input" required value={contactPerson} onChange={e => setContactPerson(e.target.value)} placeholder="e.g. Dr. Kamel" />
                </div>

                <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input type="email" className="form-input" required value={email} onChange={e => setEmail(e.target.value)} placeholder="e.g. contact@univ.dz" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input type="tel" className="form-input" required value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. +213 21 00 00 00" />
                  </div>
                </div>

                <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Institution Type *</label>
                    <select className="form-input" value={type} onChange={e => setType(e.target.value as any)}>
                      <option value="university">University / جامعة</option>
                      <option value="theatre">National/Regional Theatre / مسرح الوطني</option>
                      <option value="cooperative">Cultural Cooperative / تعاونية ثقافية</option>
                      <option value="production_company">Production Co. / شركة إنتاج</option>
                      <option value="institute">Art Institute / معهد فنون</option>
                      <option value="school">School / مدرسة</option>
                      <option value="association">Cultural Association / جمعية ثقافية</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Requested Partnership *</label>
                    <select className="form-input" value={requestedPartnership} onChange={e => setRequestedPartnership(e.target.value as any)}>
                      <option value="training">Training Workshops / تدريب</option>
                      <option value="script_development">Script Development / تطوير نصوص</option>
                      <option value="text_licensing">Text Licensing / تراخيص النصوص</option>
                      <option value="student_internship">Student Internship / تربص طلابي</option>
                      <option value="cultural_production">Cultural Production / إنتاج مشترك</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Message / Details of Proposal *</label>
                  <textarea className="form-input" rows={4} required value={message} onChange={e => setMessage(e.target.value)} placeholder="Briefly describe what you expect to achieve through this partnership..." />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem', padding: '1rem' }} disabled={loading}>
                  {loading ? 'Submitting Proposal...' : 'Send Partnership Request'}
                </button>
              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
