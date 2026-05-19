import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockDb, ServiceRequest, Script, Workshop, Report, AiReport } from '../services/mockDb';
import { 
  FileText, Clock, CheckCircle, Calendar, PlusCircle, 
  PlayCircle, Sparkles, Cpu, Layers, BookOpen
} from 'lucide-react';
import { Modal } from '../components/Modal';
import { AiReportViewer } from '../components/AiReportViewer';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { DataTable } from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/EmptyState';

export const ClientDashboard = () => {
  const { user } = useAuth();
  const { t, direction } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [scripts, setScripts] = useState<Script[]>([]);
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [registeredWorkshops, setRegisteredWorkshops] = useState<Workshop[]>([]);
  const [reportView, setReportView] = useState<Report | null>(null);
  
  // AI States
  const [aiReportData, setAiReportData] = useState<AiReport | null>(null);
  const [activeScriptForAi, setActiveScriptForAi] = useState<Script | null>(null);
  const [isAiLoading, setIsAiLoading] = useState<string | null>(null);
  
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [newRequest, setNewRequest] = useState({ scriptId: '', serviceType: 'script_doctoring', title: '', description: '' });

  const loadData = async () => {
    if (!user) return;
    const reqs = await mockDb.getClientRequests(user.id);
    const scrps = await mockDb.getClientScripts(user.id);
    const wrkps = await mockDb.getWorkshops();
    
    setRequests(reqs);
    setScripts(scrps);
    setWorkshops(wrkps);

    const regs = await mockDb.getUserRegistrations(user.id);
    const registeredList = wrkps.filter(w => regs.some(r => r.workshopId === w.id));
    setRegisteredWorkshops(registeredList);
  };

  useEffect(() => {
    loadData();
  }, [user]);

  // Handle URL hashes for smooth navigation triggers
  useEffect(() => {
    if (location.hash === '#requests') {
      const el = document.getElementById('requests-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (location.hash === '#ai-analysis') {
      const el = document.getElementById('ai-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (location.hash === '#reports') {
      const el = document.getElementById('requests-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash, requests]);

  const handleRequestService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await mockDb.requestService(user.id, newRequest.serviceType as any, newRequest.title, newRequest.description, newRequest.scriptId);
    setIsRequestModalOpen(false);
    setNewRequest({ scriptId: '', serviceType: 'script_doctoring', title: '', description: '' });
    loadData();
  };

  const handleGenerateAiReport = async (script: Script) => {
    setIsAiLoading(script.id);
    try {
      const report = await mockDb.generateMockAiReport(script.id);
      setActiveScriptForAi(script);
      setAiReportData(report);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(null);
    }
  };

  const handleRequestExpertReview = async (serviceId: string) => {
    if (!user || !activeScriptForAi) return;
    await mockDb.requestService(
      user.id, 
      serviceId as any, 
      `Expert Review: ${activeScriptForAi.title}`, 
      'Generated automatically from AI Report recommendations.', 
      activeScriptForAi.id
    );
    setAiReportData(null);
    setActiveScriptForAi(null);
    loadData();
  };

  const handleViewReport = async (reportId?: string) => {
    if (!reportId) return;
    try {
      const report = await mockDb.getReport(reportId);
      setReportView(report);
    } catch (err) {
      console.error(err);
    }
  };

  const getExpertName = (expertId?: string) => {
    if (!expertId) return 'Pending / قيد التعيين';
    if (expertId === 'u2') return 'Dr. Kamel Benbakir';
    if (expertId === 'u9') return 'Prof. Nadia Djerrah';
    if (expertId === 'u10') return 'Mourad Ait-Ouarab';
    return `Expert #${expertId}`;
  };

  const renderStatusBadge = (status: string) => {
    switch (status) {
      case 'submitted':
        return <Badge variant="info">{direction === 'rtl' ? 'تم الإرسال' : 'Soumis'}</Badge>;
      case 'pending_assignment':
        return <Badge variant="warning">{direction === 'rtl' ? 'في انتظار الخبير' : 'Attente Expert'}</Badge>;
      case 'ai_analysis':
        return <Badge variant="primary" icon={<Sparkles size={12} className="mr-1" />}>{direction === 'rtl' ? 'تشخيص ذكي' : 'Diagnostic IA'}</Badge>;
      case 'expert_review':
        return <Badge variant="warning">{direction === 'rtl' ? 'مراجعة الخبير' : 'Revue Expert'}</Badge>;
      case 'client_revision':
        return <Badge variant="danger">{direction === 'rtl' ? 'تعديل مطلوب' : 'Révision Requise'}</Badge>;
      case 'report_ready':
        return <Badge variant="success">{direction === 'rtl' ? 'التقرير جاهز' : 'Rapport Prêt'}</Badge>;
      case 'completed':
        return <Badge variant="success">{direction === 'rtl' ? 'مكتمل' : 'Terminé'}</Badge>;
      default:
        return <Badge>{status.replace('_', ' ').toUpperCase()}</Badge>;
    }
  };

  const requestsColumns = [
    {
      key: 'title',
      header: direction === 'rtl' ? 'المشروع' : 'Projet',
      render: (req: ServiceRequest) => (
        <div>
          <div style={{ fontWeight: 600 }}>{req.title}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{req.serviceType.replace('_', ' ').toUpperCase()}</div>
        </div>
      )
    },
    {
      key: 'status',
      header: direction === 'rtl' ? 'الحالة' : 'Statut',
      render: (req: ServiceRequest) => renderStatusBadge(req.status)
    },
    {
      key: 'expert',
      header: direction === 'rtl' ? 'الخبير' : 'Expert',
      render: (req: ServiceRequest) => (
        <span style={{ fontSize: '0.85rem' }}>{getExpertName(req.expertId)}</span>
      )
    },
    {
      key: 'lastUpdate',
      header: direction === 'rtl' ? 'آخر تحديث' : 'Mise à jour',
      render: (req: ServiceRequest) => (
        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          {req.lastUpdate ? new Date(req.lastUpdate).toLocaleDateString() : new Date(req.createdAt).toLocaleDateString()}
        </span>
      )
    },
    {
      key: 'actions',
      header: '',
      align: 'right' as const,
      render: (req: ServiceRequest) => (
        (req.status === 'completed' || req.status === 'report_ready') && req.reportId ? (
          <button 
            className="btn btn-outline" 
            style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', height: 'auto' }} 
            onClick={() => handleViewReport(req.reportId)}
          >
            <Layers size={14} style={{ marginRight: '0.25rem' }} /> {direction === 'rtl' ? 'عرض التقرير' : 'Consulter Rapport'}
          </button>
        ) : (
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{direction === 'rtl' ? 'قيد المعالجة' : 'En cours'}</span>
        )
      )
    }
  ];

  const scriptsColumns = [
    {
      key: 'title',
      header: direction === 'rtl' ? 'عنوان النص الدرامي' : 'Titre du Script',
      render: (s: Script) => (
        <div>
          <div style={{ fontWeight: 600 }}>{s.title}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.genre}</div>
        </div>
      )
    },
    {
      key: 'actions',
      header: '',
      align: 'right' as const,
      render: (s: Script) => (
        <button 
          className="btn btn-outline" 
          style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', height: 'auto', color: 'var(--accent-primary)', borderColor: 'var(--accent-primary)' }}
          onClick={() => handleGenerateAiReport(s)}
          disabled={isAiLoading === s.id}
        >
          <Sparkles size={14} style={{ marginRight: '0.25rem' }} /> 
          {isAiLoading === s.id ? (direction === 'rtl' ? 'جاري التشخيص...' : 'Diagnostic en cours...') : (direction === 'rtl' ? 'التحليل الذكي' : 'Diagnostic IA')}
        </button>
      )
    }
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      <PageHeader 
        title={t('workspace.client')}
        subtitle={t('client.dashboard.subtitle')}
        actions={
          <>
            <button className="btn btn-primary" onClick={() => navigate('/dashboard/client/submit')} style={{ gap: '0.4rem' }}>
              <PlusCircle size={16} /> {direction === 'rtl' ? 'نص جديد' : 'Nouveau Script'}
            </button>
            <button className="btn btn-outline" onClick={() => setIsRequestModalOpen(true)} style={{ gap: '0.4rem' }}>
              <PlayCircle size={16} /> {direction === 'rtl' ? 'طلب خبير' : 'Demander Expertise'}
            </button>
          </>
        }
      />

      <div className="grid grid-cols-4" style={{ gap: '1.25rem' }}>
        <StatCard title={t('client.stat.submitted')} value={scripts.length} icon={<FileText size={20} />} variant="primary" />
        <StatCard title={direction === 'rtl' ? 'الطلبات النشطة' : 'Demandes Actives'} value={requests.filter(r => r.status !== 'completed' && r.status !== 'report_ready').length} icon={<Clock size={20} />} variant="warning" />
        <StatCard title={direction === 'rtl' ? 'التقارير المتوفرة' : 'Rapports Disponibles'} value={requests.filter(r => r.status === 'completed' || r.status === 'report_ready').length} icon={<CheckCircle size={20} />} variant="success" />
        <StatCard title={direction === 'rtl' ? 'الورش المحجوزة' : 'Ateliers Réservés'} value={registeredWorkshops.length} icon={<Calendar size={20} />} variant="info" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 320px', gap: '1.5rem', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div id="requests-section" className="saas-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, margin: '0 0 1rem 0' }}>{direction === 'rtl' ? 'متابعة تقييم الخبراء' : 'Suivi des Expertises'}</h3>
            <DataTable 
              data={requests}
              columns={requestsColumns}
              keyExtractor={(r) => r.id}
              emptyState={
                <EmptyState 
                  icon={<Layers size={32} />}
                  title={direction === 'rtl' ? 'لا توجد طلبات نشطة' : 'Aucune demande active'}
                  description={direction === 'rtl' ? 'لم تقم بطلب مراجعة من الخبراء بعد.' : "Vous n'avez pas encore demandé d'expertise pour vos scripts."}
                  action={
                    <button className="btn btn-primary" onClick={() => setIsRequestModalOpen(true)}>
                      {direction === 'rtl' ? 'طلب خبير' : 'Demander Expertise'}
                    </button>
                  }
                />
              }
            />
          </div>

          <div id="ai-section" className="saas-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, margin: '0 0 1rem 0' }}>{direction === 'rtl' ? 'نصوصي وتحليلات الذكاء الاصطناعي' : 'Mes Textes & Analyses IA'}</h3>
            <DataTable 
              data={scripts}
              columns={scriptsColumns}
              keyExtractor={(s) => s.id}
              emptyState={
                <EmptyState 
                  icon={<BookOpen size={32} />}
                  title={t('client.empty.title')}
                  description={t('client.empty.desc')}
                  action={
                    <button className="btn btn-primary" onClick={() => navigate('/dashboard/client/submit')}>
                      {t('menu.submit')}
                    </button>
                  }
                />
              }
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="saas-card" style={{ background: 'linear-gradient(135deg, var(--accent-primary), #3b030e)', color: '#FFFDF9', border: 'none', position: 'relative', overflow: 'hidden', padding: '1.5rem' }}>
            <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1 }}>
              <Cpu size={120} />
            </div>
            <div style={{ position: 'relative', zIndex: 2 }}>
              <Badge variant="default" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: 'none', marginBottom: '0.75rem' }}>
                PREMIUM AI
              </Badge>
              <h4 style={{ color: '#FFFFFF', fontSize: '1.1rem', margin: '0 0 0.5rem 0', fontWeight: 600 }}>
                Diagnostic IA
              </h4>
              <p style={{ color: '#E5E7EB', fontSize: '0.85rem', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                Évaluez le rythme, les arcs et les dialogues instantanément.
              </p>
              <button 
                className="btn btn-accent" 
                style={{ width: '100%', background: '#FFFFFF', color: 'var(--accent-primary)', border: 'none' }}
                onClick={() => {
                  const el = document.getElementById('ai-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Lancer une Analyse IA
              </button>
            </div>
          </div>

          <div className="saas-card" style={{ padding: '1.5rem' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '1rem' }}>Mes Ateliers</h4>
            {registeredWorkshops.length === 0 ? (
              <EmptyState 
                icon={<Calendar size={24} />}
                title="Aucun atelier"
                description="Inscrivez-vous à un atelier pratique."
                action={
                  <button className="btn btn-outline" style={{ fontSize: '0.75rem' }} onClick={() => navigate('/workshops')}>
                    Parcourir
                  </button>
                }
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {registeredWorkshops.map(w => (
                  <div key={w.id} style={{ border: '1px solid var(--border-color)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-primary)' }}>
                    <div className="flex justify-between items-start">
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{w.title}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{new Date(w.date).toLocaleDateString()}</div>
                      </div>
                      <Badge variant="success">Inscrit</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Request Service Modal */}
      <Modal isOpen={isRequestModalOpen} onClose={() => setIsRequestModalOpen(false)} title="Demander un Service / طلب خدمة">
        <form onSubmit={handleRequestService}>
          <div className="form-group">
            <label className="form-label">Titre de la demande</label>
            <input type="text" className="form-input" required value={newRequest.title} onChange={e => setNewRequest({...newRequest, title: e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">Service Requis</label>
            <select className="form-input" value={newRequest.serviceType} onChange={e => setNewRequest({...newRequest, serviceType: e.target.value})}>
              <option value="script_doctoring">Script Doctoring</option>
              <option value="text_transformation">Adaptation & Transformation</option>
              <option value="dramaturgy_consultation">Consultation</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Texte lié (Optionnel)</label>
            <select className="form-input" value={newRequest.scriptId} onChange={e => setNewRequest({...newRequest, scriptId: e.target.value})}>
              <option value="">Sélectionner un texte...</option>
              {scripts.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Description détaillée</label>
            <textarea className="form-input" rows={4} required value={newRequest.description} onChange={e => setNewRequest({...newRequest, description: e.target.value})} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Soumettre la Demande</button>
        </form>
      </Modal>

      {/* View Report Modal */}
      <Modal isOpen={!!reportView} onClose={() => setReportView(null)} title="Rapport d'Expertise">
        {reportView && (
          <div>
            <div style={{ marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Résumé Clinique</span>
              <p style={{ fontWeight: 600, fontSize: '0.95rem', margin: '0.25rem 0 0 0', color: 'var(--text-primary)' }}>{reportView.summary}</p>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Analyse Détaillée</span>
              <div style={{ background: 'var(--bg-primary)', padding: '1rem', borderRadius: '8px', fontSize: '0.85rem', lineHeight: '1.7', whiteSpace: 'pre-line', border: '1px solid var(--border-color)', marginTop: '0.25rem' }}>
                {reportView.content}
              </div>
            </div>
            <button className="btn btn-outline" style={{ marginTop: '1.5rem', width: '100%' }} onClick={() => setReportView(null)}>Fermer</button>
          </div>
        )}
      </Modal>

      <AiReportViewer 
        isOpen={!!aiReportData} 
        onClose={() => { setAiReportData(null); setActiveScriptForAi(null); }}
        report={aiReportData}
        scriptTitle={activeScriptForAi?.title || ''}
        onRequestExpertReview={handleRequestExpertReview}
      />
    </div>
  );
};
