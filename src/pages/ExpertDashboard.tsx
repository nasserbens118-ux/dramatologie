import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockDb, ServiceRequest, User } from '../services/mockDb';
import { 
  FileText, Clock, CheckCircle, Search, Filter, 
  Layers, AlertTriangle, Calendar, Award, UserCheck, Play 
} from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { DataTable } from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/EmptyState';

export const ExpertDashboard = () => {
  const { user } = useAuth();
  const { t, direction } = useLanguage();
  const navigate = useNavigate();
  
  const [allRequests, setAllRequests] = useState<ServiceRequest[]>([]);
  const [users, setUsers] = useState<Record<string, User>>({});
  const [filter, setFilter] = useState<'all' | 'new' | 'review' | 'revision' | 'completed'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const reqs = await mockDb.getAllRequests();
        // Filter requests assigned to this expert (or pending assignment so they can see them if admin permits)
        const expertReqs = reqs.filter(r => r.expertId === user?.id || r.status === 'pending_assignment');
        setAllRequests(expertReqs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
        
        // Fetch users for the requests to display names
        const userMap: Record<string, User> = {};
        for (const r of expertReqs) {
          if (!userMap[r.clientId]) {
            try {
              userMap[r.clientId] = await mockDb.getUser(r.clientId);
            } catch (e) {
              // Ignore if mock user not found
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
  }, [user]);

  const filteredRequests = allRequests.filter(r => {
    if (filter === 'all') return true;
    if (filter === 'new') return r.status === 'submitted' || r.status === 'pending_assignment';
    if (filter === 'review') return r.status === 'ai_analysis' || r.status === 'expert_review';
    if (filter === 'revision') return r.status === 'client_revision';
    if (filter === 'completed') return r.status === 'report_ready' || r.status === 'completed';
    return true;
  });

  const renderStatusBadge = (status: string) => {
    switch (status) {
      case 'submitted':
        return <Badge variant="info">{direction === 'rtl' ? 'تم الإرسال' : 'Soumis'}</Badge>;
      case 'pending_assignment':
        return <Badge variant="warning">{direction === 'rtl' ? 'في انتظار الخبير' : 'Attente Expert'}</Badge>;
      case 'ai_analysis':
        return <Badge variant="primary">{direction === 'rtl' ? 'تشخيص ذكي' : 'Diagnostic IA'}</Badge>;
      case 'expert_review':
        return <Badge variant="warning">{direction === 'rtl' ? 'مراجعة الخبير' : 'Revue Expert'}</Badge>;
      case 'client_revision':
        return <Badge variant="danger">{direction === 'rtl' ? 'تعديل مطلوب' : 'Révision Requise'}</Badge>;
      case 'report_ready':
        return <Badge variant="success">{direction === 'rtl' ? 'التقرير جاهز' : 'Rapport Prêt'}</Badge>;
      case 'completed':
        return <Badge variant="success">{direction === 'rtl' ? 'مكتمل' : 'Terminé'}</Badge>;
      default:
        return <Badge>{status.toUpperCase().replace('_', ' ')}</Badge>;
    }
  };

  const getPriorityBadge = (req: ServiceRequest) => {
    if (req.status === 'client_revision' || isRequestDelayed(req)) {
      return <Badge variant="danger">{direction === 'rtl' ? 'مرتفعة' : 'Élevée'}</Badge>;
    }
    if (!req.expertId) {
      return <Badge variant="warning">{direction === 'rtl' ? 'متوسطة' : 'Moyenne'}</Badge>;
    }
    return <Badge variant="info">{direction === 'rtl' ? 'عادية' : 'Standard'}</Badge>;
  };

  const isRequestDelayed = (req: ServiceRequest) => {
    if (req.status === 'completed' || req.status === 'report_ready') return false;
    if (!req.deadline) return false;
    return new Date('2026-05-18') > new Date(req.deadline);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '80vh', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--text-secondary)' }}>{direction === 'rtl' ? 'جاري تحميل فضاء الخبير...' : 'Chargement du workspace Expert...'}</div>
      </div>
    );
  }

  const columns = [
    {
      key: 'title',
      header: direction === 'rtl' ? 'المشروع المسرحي' : 'Projet Dramatique',
      render: (req: ServiceRequest) => (
        <div>
          <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {req.title}
            {getPriorityBadge(req)}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            ID: {req.id} • Prestation: {req.serviceType.replace('_', ' ').toUpperCase()}
          </div>
        </div>
      )
    },
    {
      key: 'client',
      header: direction === 'rtl' ? 'الكاتب' : 'Auteur',
      render: (req: ServiceRequest) => (
        <span>{users[req.clientId]?.name || (direction === 'rtl' ? 'كاتب ناشئ' : 'Jeune Auteur')}</span>
      )
    },
    {
      key: 'status',
      header: direction === 'rtl' ? 'الحالة' : 'Statut',
      render: (req: ServiceRequest) => renderStatusBadge(req.status)
    },
    {
      key: 'deadline',
      header: direction === 'rtl' ? 'الإستحقاق' : 'Échéance',
      render: (req: ServiceRequest) => (
        <span style={{ color: isRequestDelayed(req) ? 'var(--danger)' : 'inherit', fontWeight: isRequestDelayed(req) ? 600 : 'normal' }}>
          {req.deadline || (direction === 'rtl' ? 'عادي' : 'Standard')}
        </span>
      )
    },
    {
      key: 'actions',
      header: '',
      align: 'right' as const,
      render: (req: ServiceRequest) => (
        <button 
          className="btn btn-primary" 
          style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', height: 'auto' }}
          onClick={() => navigate(`/dashboard/expert/request/${req.id}`)}
        >
          {direction === 'rtl' ? 'بدء التحليل' : 'Analyser'} <Play size={10} style={{ marginLeft: direction === 'rtl' ? '0' : '0.25rem', marginRight: direction === 'rtl' ? '0.25rem' : '0', display: 'inline', transform: direction === 'rtl' ? 'scaleX(-1)' : 'none' }} />
        </button>
      )
    }
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      <PageHeader 
        title={t('expert.dashboard.title')}
        subtitle={t('expert.dashboard.subtitle')}
        actions={
          <span style={{ fontSize: '0.85rem', background: 'var(--accent-glow)', color: 'var(--accent-primary)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)', fontWeight: 700 }}>
            {user?.name}
          </span>
        }
      />

      <div className="grid grid-cols-4" style={{ gap: '1.25rem' }}>
        <StatCard 
          title={t('expert.stat.new')} 
          value={allRequests.filter(r => r.status === 'submitted' || r.status === 'pending_assignment').length} 
          icon={<Clock size={20} />} 
          variant="warning" 
        />
        <StatCard 
          title={t('expert.stat.review')} 
          value={allRequests.filter(r => r.status === 'ai_analysis' || r.status === 'expert_review').length} 
          icon={<FileText size={20} />} 
          variant="primary" 
        />
        <StatCard 
          title={t('expert.stat.delayed')} 
          value={allRequests.filter(isRequestDelayed).length} 
          icon={<AlertTriangle size={20} />} 
          variant="danger" 
        />
        <StatCard 
          title={t('expert.stat.validated')} 
          value={allRequests.filter(r => r.status === 'report_ready' || r.status === 'completed').length} 
          icon={<CheckCircle size={20} />} 
          variant="success" 
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 320px', gap: '1.5rem', alignItems: 'start' }}>
        
        <div className="saas-card" style={{ padding: '1.5rem' }}>
          <div className="flex justify-between items-center mb-4" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, margin: 0 }}>{t('expert.table.title')}</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t('expert.table.subtitle')}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={16} style={{ color: 'var(--text-muted)' }} />
              <select 
                className="form-input" 
                style={{ width: 'auto', height: '32px', padding: direction === 'rtl' ? '0 1.5rem 0 0.5rem' : '0 0.5rem 0 1.5rem', fontSize: '0.8rem' }} 
                value={filter} 
                onChange={e => setFilter(e.target.value as any)}
              >
                <option value="all">{direction === 'rtl' ? 'جميع المشاريع' : 'Tous les Projets'}</option>
                <option value="new">{direction === 'rtl' ? 'مشاريع جديدة' : 'Nouveaux / Non assignés'}</option>
                <option value="review">{direction === 'rtl' ? 'قيد المراجعة الفنية' : 'En Cours de Revue'}</option>
                <option value="revision">{direction === 'rtl' ? 'تعديلات مطلوبة' : 'Corrections demandées'}</option>
                <option value="completed">{direction === 'rtl' ? 'تقارير مكتملة' : 'Rapports Clôturés'}</option>
              </select>
            </div>
          </div>

          <DataTable 
            data={filteredRequests}
            columns={columns}
            keyExtractor={(req) => req.id}
            onRowClick={(req) => navigate(`/dashboard/expert/request/${req.id}`)}
            emptyState={
              <EmptyState 
                icon={<Layers size={32} />}
                title={direction === 'rtl' ? 'لا توجد مشاريع في هذا القسم' : 'Aucun projet dans cette catégorie'}
                description={direction === 'rtl' ? 'لا توجد أي طلبات مطابقة للمعايير المحددة.' : "Il n'y a actuellement aucune demande correspondant au filtre sélectionné."}
              />
            }
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="saas-card" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <Award size={18} style={{ color: 'var(--accent-primary)' }} />
              <h4 style={{ fontSize: '0.9rem', fontWeight: 600, margin: 0 }}>{t('expert.norms.title')}</h4>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4, margin: '0 0 1rem 0' }}>
              {t('expert.norms.desc')}
            </p>
            <ul style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', paddingLeft: direction === 'rtl' ? '0' : '1.25rem', paddingRight: direction === 'rtl' ? '1.25rem' : '0', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <li>{direction === 'rtl' ? 'البنية الدرامية (أرسطية أو معاصرة)' : 'Structure aristotélicienne ou contemporaine'}</li>
              <li>{direction === 'rtl' ? 'مصداقية الحوارات (المحلية والكلاسيكية)' : 'Crédibilité des dialogues (locaux & classiques)'}</li>
              <li>{direction === 'rtl' ? 'الأقواس الدرامية والصراعات للشخصيات' : 'Arcs conflictuels des personnages'}</li>
              <li>{direction === 'rtl' ? 'دراسة الجدوى المسرحية (ميزانية الإنتاج)' : 'Étude de faisabilité scénique (B2B Budget)'}</li>
            </ul>
          </div>

          <div className="saas-card" style={{ padding: '1.25rem' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem' }}>{t('expert.notes.title')}</h4>
            <textarea 
              className="form-input" 
              rows={6} 
              placeholder={direction === 'rtl' ? 'اكتب ملاحظاتك السريعة هنا...' : 'Notes rapides...'}
              style={{ fontSize: '0.78rem', lineHeight: 1.4 }}
            />
            <button className="btn btn-primary" style={{ width: '100%', fontSize: '0.78rem', height: '32px', marginTop: '0.75rem' }}>
              {t('expert.notes.save')}
            </button>
          </div>

          <div className="saas-card" style={{ padding: '1.25rem', background: 'var(--bg-secondary)' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.75rem', color: 'var(--text-muted)' }}>{t('expert.perf.title')}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.78rem' }}>
              <div className="flex justify-between">
                <span>{t('expert.perf.done')}:</span>
                <strong>{allRequests.filter(r => r.status === 'completed' && r.expertId === user?.id).length}</strong>
              </div>
              <div className="flex justify-between">
                <span>{t('expert.perf.avg')}:</span>
                <strong>{direction === 'rtl' ? '4.8 أيام' : '4.8 jours'}</strong>
              </div>
              <div className="flex justify-between">
                <span>{t('expert.perf.score')}:</span>
                <strong style={{ color: 'var(--accent-secondary)' }}>4.9 / 5★</strong>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
