import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockDb, ServiceRequest, User, Script, Workshop, Partner } from '../services/mockDb';
import { 
  Users, BookOpen, Clock, CheckCircle, Calendar, ShoppingBag, 
  DollarSign, Activity, Award, PlusCircle, Shield, AlertTriangle 
} from 'lucide-react';
import { Modal } from '../components/Modal';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { DataTable } from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/EmptyState';

type Tab = 'overview' | 'requests' | 'users' | 'workshops' | 'marketplace' | 'partners';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const { t, direction } = useLanguage();
  const location = useLocation();
  
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [requestSubTab, setRequestSubTab] = useState<'all' | 'pending' | 'delayed' | 'completed'>('all');
  const [loading, setLoading] = useState(true);

  // Data States
  const [users, setUsers] = useState<User[]>([]);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [scripts, setScripts] = useState<Script[]>([]);
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);

  // Modals State
  const [isWorkshopModalOpen, setIsWorkshopModalOpen] = useState(false);
  const [newWorkshop, setNewWorkshop] = useState<{
    title: string;
    date: string;
    instructor: string;
    description: string;
    capacity: number;
    duration: string;
    format: 'online' | 'in_person' | 'hybrid';
    level: 'beginner' | 'intermediate' | 'advanced';
    price: number;
  }>({
    title: '',
    date: '',
    instructor: '',
    description: '',
    capacity: 20,
    duration: '4 Weeks (12 Hours)',
    format: 'online',
    level: 'beginner',
    price: 15000
  });
  
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
  const [selectedExpert, setSelectedExpert] = useState('');

  const loadData = async () => {
    try {
      const [u, r, s, w, p] = await Promise.all([
        mockDb.getAllUsers(),
        mockDb.getAllRequests(),
        mockDb.getAllScripts(),
        mockDb.getWorkshops(),
        mockDb.getAllPartners()
      ]);
      setUsers(u);
      setRequests(r);
      setScripts(s);
      setWorkshops(w);
      setPartners(p);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Hash synchronizer for Sidebar Navigation Clicks
  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash && ['overview', 'requests', 'users', 'workshops', 'marketplace', 'partners'].includes(hash)) {
      setActiveTab(hash as Tab);
    }
  }, [location.hash]);

  // Computed Metrics
  const clientsCount = users.filter(u => u.role === 'client').length;
  const expertsCount = users.filter(u => u.role === 'expert').length;
  
  const pendingRequestsCount = requests.filter(r => r.status !== 'completed' && r.status !== 'report_ready').length;
  const completedRequestsCount = requests.filter(r => r.status === 'completed' || r.status === 'report_ready').length;
  
  const isRequestDelayed = (req: ServiceRequest) => {
    if (req.status === 'completed' || req.status === 'report_ready') return false;
    if (!req.deadline) return false;
    const deadlineDate = new Date(req.deadline);
    const currentDate = new Date('2026-05-18');
    return deadlineDate < currentDate;
  };
  const delayedRequestsCount = requests.filter(isRequestDelayed).length;

  const marketplaceCount = scripts.filter(s => s.availableForSale).length;
  const totalEnrollments = workshops.reduce((sum, w) => sum + w.enrolled, 0);
  
  const estimatedRevenue = (completedRequestsCount * 15000) + (totalEnrollments * 5000);

  // Actions
  const handleAddWorkshop = async (e: React.FormEvent) => {
    e.preventDefault();
    await mockDb.createWorkshop(newWorkshop);
    setIsWorkshopModalOpen(false);
    setNewWorkshop({
      title: '',
      date: '',
      instructor: '',
      description: '',
      capacity: 20,
      duration: '4 Weeks (12 Hours)',
      format: 'online',
      level: 'beginner',
      price: 15000
    });
    loadData();
  };

  const handleAssignExpert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRequest && selectedExpert) {
      await mockDb.updateRequestStatus(selectedRequest.id, 'in_progress', selectedExpert);
      setIsAssignModalOpen(false);
      setSelectedRequest(null);
      setSelectedExpert('');
      loadData();
    }
  };

  const handleApprovePartner = async (partnerId: string) => {
    try {
      await mockDb.approvePartner(partnerId);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handlePromoteToExpert = async (userId: string) => {
    try {
      await mockDb.promoteToExpert(userId);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '80vh', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--text-secondary)' }}>{direction === 'rtl' ? 'جاري تحميل لوحة التحكم...' : 'Loading Admin Workspace...'}</div>
      </div>
    );
  }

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

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      <PageHeader 
        title={t('workspace.admin')}
        subtitle={direction === 'rtl' ? 'متابعة المعاملات والطلبات، اعتماد الشراكات الاستراتيجية للمسرح وتعيين الخبراء.' : 'Suivi des transactions, validation des partenariats, et attribution des manuscrits.'}
        actions={
          <button className="btn btn-primary" onClick={() => setIsWorkshopModalOpen(true)} style={{ gap: '0.4rem' }}>
            <PlusCircle size={16} /> {direction === 'rtl' ? 'إنشاء ورشة عمل' : 'Créer un Atelier'}
          </button>
        }
      />

      {/* 2. Top Navigation Tabs */}
      <div style={{ display: 'flex', gap: '0.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.25rem', overflowX: 'auto' }}>
        {[
          { id: 'overview', label: direction === 'rtl' ? 'نظرة عامة' : 'Vue d\'Ensemble', icon: Activity },
          { id: 'requests', label: direction === 'rtl' ? 'متابعة المشاريع' : 'Suivi Projets', icon: Clock },
          { id: 'users', label: direction === 'rtl' ? 'المستخدمين والخبراء' : 'Utilisateurs & Experts', icon: Users },
          { id: 'workshops', label: direction === 'rtl' ? 'إدارة الورش' : 'Gestion Ateliers', icon: Calendar },
          { id: 'marketplace', label: direction === 'rtl' ? 'المتجر الأدبي' : 'Marché Littéraire', icon: ShoppingBag },
          { id: 'partners', label: direction === 'rtl' ? 'شراكات الحاضنة' : 'Partenariats Incubateur', icon: Award }
        ].map(tab => (
          <button 
            key={tab.id}
            id={`tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id as Tab)}
            style={{
              padding: '0.6rem 1.1rem', background: 'none', border: 'none', 
              borderBottom: activeTab === tab.id ? '2px solid var(--accent-primary)' : '2px solid transparent',
              color: activeTab === tab.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
              fontWeight: activeTab === tab.id ? 700 : 500,
              fontSize: '0.85rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem',
              transition: 'all 0.15s ease'
            }}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="grid grid-cols-6" style={{ gap: '1rem' }}>
            <StatCard title="Revenu Global" value={`${estimatedRevenue.toLocaleString()} DZD`} icon={<DollarSign size={20} />} variant="success" />
            <StatCard title="Total Comptes" value={users.length} icon={<Users size={20} />} variant="info" subtitle={`${clientsCount} Aut. | ${expertsCount} Exp.`} />
            <StatCard title="Demandes Actives" value={pendingRequestsCount} icon={<Clock size={20} />} variant="warning" />
            <StatCard title="Projets En Retard" value={delayedRequestsCount} icon={<AlertTriangle size={20} />} variant="danger" />
            <StatCard title="Expertises Clôturées" value={completedRequestsCount} icon={<CheckCircle size={20} />} variant="success" />
            <StatCard title="Boutique" value={`${marketplaceCount} Textes`} icon={<ShoppingBag size={20} />} variant="primary" />
          </div>

          <div className="grid grid-cols-4" style={{ gap: '1.25rem' }}>
            <div className="saas-card" style={{ textAlign: 'center', padding: '1.25rem' }}>
              <BookOpen size={24} style={{ color: 'var(--text-secondary)', margin: '0 auto 0.5rem auto' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{scripts.length}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total Scripts</div>
            </div>
            <div className="saas-card" style={{ textAlign: 'center', padding: '1.25rem' }}>
              <Calendar size={24} style={{ color: 'var(--text-secondary)', margin: '0 auto 0.5rem auto' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{totalEnrollments}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Inscriptions Ateliers</div>
            </div>
            <div className="saas-card" style={{ textAlign: 'center', padding: '1.25rem' }}>
              <Award size={24} style={{ color: 'var(--text-secondary)', margin: '0 auto 0.5rem auto' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{partners.length}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Partenaires</div>
            </div>
            <div className="saas-card" style={{ textAlign: 'center', padding: '1.25rem' }}>
              <Shield size={24} style={{ color: 'var(--text-secondary)', margin: '0 auto 0.5rem auto' }} />
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{expertsCount}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Professeurs Agréés</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="saas-card" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '1rem' }}>Distribution des Statuts</h3>
              <div style={{ display: 'flex', height: '24px', borderRadius: '12px', overflow: 'hidden', marginBottom: '1.25rem' }}>
                <div style={{ width: `${(pendingRequestsCount/requests.length || 0)*100}%`, background: 'var(--warning)' }}></div>
                <div style={{ width: `${((requests.length - pendingRequestsCount - completedRequestsCount)/requests.length || 0)*100}%`, background: 'var(--info)' }}></div>
                <div style={{ width: `${(completedRequestsCount/requests.length || 0)*100}%`, background: 'var(--success)' }}></div>
              </div>
              <div className="flex justify-between" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><span style={{ width: '8px', height: '8px', background: 'var(--warning)', borderRadius: '50%' }}></span> En cours</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><span style={{ width: '8px', height: '8px', background: 'var(--info)', borderRadius: '50%' }}></span> Diagnostic IA</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><span style={{ width: '8px', height: '8px', background: 'var(--success)', borderRadius: '50%' }}></span> Terminés</span>
              </div>
            </div>

            <div className="saas-card" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '1.25rem' }}>Croissance Mensuelle (Simulation)</h3>
              <div style={{ height: '90px', display: 'flex', alignItems: 'flex-end', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.25rem' }}>
                <div style={{ flex: 1, background: 'rgba(92,6,23,0.1)', height: '20%', borderRadius: '3px 3px 0 0' }}></div>
                <div style={{ flex: 1, background: 'rgba(92,6,23,0.25)', height: '40%', borderRadius: '3px 3px 0 0' }}></div>
                <div style={{ flex: 1, background: 'rgba(92,6,23,0.45)', height: '55%', borderRadius: '3px 3px 0 0' }}></div>
                <div style={{ flex: 1, background: 'rgba(92,6,23,0.7)', height: '80%', borderRadius: '3px 3px 0 0' }}></div>
                <div style={{ flex: 1, background: 'var(--accent-primary)', height: '100%', borderRadius: '3px 3px 0 0' }}></div>
              </div>
              <div className="flex justify-between" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                <span>Janvier</span><span>Février</span><span>Mars</span><span>Avril</span><span>Mai</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: REQUESTS TRACKING */}
      {activeTab === 'requests' && (
        <div className="saas-card" style={{ padding: '1.5rem' }}>
          
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, margin: 0 }}>Régulation des Dossiers Dramaturgiques</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Supervisez les affectations et le respect des échéances par les experts</span>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', overflowX: 'auto' }}>
            {[
              { id: 'all', label: 'Tous les projets', count: requests.length },
              { id: 'pending', label: 'En attente d\'expert', count: requests.filter(r => r.status !== 'completed' && r.status !== 'report_ready' && !isRequestDelayed(r)).length },
              { id: 'delayed', label: 'En retard ⚠️', count: requests.filter(isRequestDelayed).length, isWarning: true },
              { id: 'completed', label: 'Terminés', count: requests.filter(r => r.status === 'completed' || r.status === 'report_ready').length }
            ].map(sub => (
              <button
                key={sub.id}
                id={`sub-tab-${sub.id}`}
                onClick={() => setRequestSubTab(sub.id as any)}
                style={{
                  padding: '0.35rem 0.85rem',
                  borderRadius: '20px',
                  fontSize: '0.78rem',
                  fontWeight: requestSubTab === sub.id ? 700 : 500,
                  background: requestSubTab === sub.id ? (sub.isWarning ? 'var(--danger)' : 'var(--accent-primary)') : 'var(--bg-tertiary)',
                  color: requestSubTab === sub.id ? 'white' : 'var(--text-secondary)',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease'
                }}
              >
                {sub.label}
                <span style={{ 
                  fontSize: '0.7rem', 
                  padding: '0.05rem 0.35rem', 
                  borderRadius: '10px', 
                  background: requestSubTab === sub.id ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.05)',
                  color: requestSubTab === sub.id ? 'white' : 'var(--text-secondary)'
                }}>
                  {sub.count}
                </span>
              </button>
            ))}
          </div>

          <DataTable 
            data={requests.filter(req => {
              if (requestSubTab === 'all') return true;
              if (requestSubTab === 'pending') return req.status !== 'completed' && req.status !== 'report_ready' && !isRequestDelayed(req);
              if (requestSubTab === 'delayed') return isRequestDelayed(req);
              if (requestSubTab === 'completed') return req.status === 'completed' || req.status === 'report_ready';
              return true;
            })}
            columns={[
              {
                key: 'title',
                header: 'Titre & Prestation',
                render: (req) => (
                  <div>
                    <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {req.title}
                      {isRequestDelayed(req) && <Badge variant="danger">Retard</Badge>}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      ID: {req.id} • {req.serviceType.replace('_', ' ').toUpperCase()}
                    </div>
                  </div>
                )
              },
              {
                key: 'status',
                header: 'Statut',
                render: (req) => renderStatusBadge(req.status)
              },
              {
                key: 'client',
                header: 'Auteur',
                render: (req) => <span>{users.find(u => u.id === req.clientId)?.name || 'Inconnu'}</span>
              },
              {
                key: 'expert',
                header: 'Expert Dramaturge',
                render: (req) => (
                  <span style={{ fontWeight: req.expertId ? 600 : 'normal', color: req.expertId ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                    {req.expertId ? (users.find(u => u.id === req.expertId)?.name || 'Prof. Agréé') : 'Non assigné'}
                  </span>
                )
              },
              {
                key: 'deadline',
                header: 'Échéance Limite',
                render: (req) => <span style={{ color: isRequestDelayed(req) ? 'var(--danger)' : 'inherit' }}>{req.deadline || 'Standard'}</span>
              },
              {
                key: 'actions',
                header: '',
                align: 'right' as const,
                render: (req) => (
                  <button 
                    id={`assign-btn-${req.id}`}
                    className="btn btn-outline" 
                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', height: 'auto' }}
                    onClick={() => { setSelectedRequest(req); setIsAssignModalOpen(true); }}
                  >
                    {!req.expertId ? 'Assigner Expert' : 'Réassigner'}
                  </button>
                )
              }
            ]}
            keyExtractor={(req) => req.id}
            emptyState={
              <EmptyState 
                title="Aucun projet"
                description="Aucune demande dramatique ne correspond à ce filtre."
              />
            }
          />
        </div>
      )}

      {/* TAB CONTENT: USERS MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="saas-card" style={{ padding: '1.5rem' }}>
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, margin: 0 }}>Base de Données Utilisateurs</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Gerez les privilèges d'accès et promouvez les auteurs émérites</span>
          </div>

          <DataTable 
            data={users}
            columns={[
              {
                key: 'name',
                header: 'Nom / Identité',
                render: (u) => (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600 }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--accent-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 700 }}>
                      {u.avatar || u.name.charAt(0)}
                    </div>
                    {u.name}
                  </div>
                )
              },
              {
                key: 'email',
                header: 'Email de Connexion'
              },
              {
                key: 'role',
                header: 'Rôle Système',
                render: (u) => (
                  <span style={{ 
                    padding: '0.15rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase',
                    background: u.role === 'expert' ? 'rgba(139, 92, 246, 0.08)' : u.role === 'admin' ? 'var(--accent-glow)' : 'var(--bg-tertiary)',
                    color: u.role === 'expert' ? '#8b5cf6' : u.role === 'admin' ? 'var(--accent-primary)' : 'var(--text-secondary)'
                  }}>
                    {u.role}
                  </span>
                )
              },
              {
                key: 'actions',
                header: '',
                align: 'right' as const,
                render: (u) => (
                  u.role === 'client' && (
                    <button 
                      className="btn btn-outline" 
                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.72rem', height: '28px' }}
                      onClick={() => handlePromoteToExpert(u.id)}
                    >
                      Promouvoir Expert
                    </button>
                  )
                )
              }
            ]}
            keyExtractor={(u) => u.id}
          />
        </div>
      )}

      {/* TAB CONTENT: WORKSHOPS LIST */}
      {activeTab === 'workshops' && (
        <div className="saas-card" style={{ padding: '1.5rem' }}>
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, margin: 0 }}>Planification des Ateliers</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Supervisez le taux de remplissage et les formateurs agrées</span>
            </div>
            <button className="btn btn-primary" onClick={() => setIsWorkshopModalOpen(true)} style={{ height: '32px', fontSize: '0.75rem' }}>
              Ajouter un Atelier
            </button>
          </div>

          <DataTable 
            data={workshops}
            columns={[
              {
                key: 'title',
                header: 'Titre de l\'Atelier',
                render: (w) => <span style={{ fontWeight: 600 }}>{w.title}</span>
              },
              {
                key: 'date',
                header: 'Date Session',
                render: (w) => <span>{new Date(w.date).toLocaleDateString()}</span>
              },
              {
                key: 'instructor',
                header: 'Formateur / Instructeur'
              },
              {
                key: 'enrolled',
                header: 'Inscriptions & Remplissage',
                render: (w) => (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '200px' }}>
                    <div style={{ flex: 1, background: 'var(--bg-tertiary)', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: `${(w.enrolled/w.capacity)*100}%`, height: '100%', background: 'var(--accent-primary)' }}></div>
                    </div>
                    <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{w.enrolled} / {w.capacity}</span>
                  </div>
                )
              }
            ]}
            keyExtractor={(w) => w.id}
          />
        </div>
      )}

      {/* TAB CONTENT: MARKETPLACE */}
      {activeTab === 'marketplace' && (
        <div className="saas-card" style={{ padding: '1.5rem' }}>
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, margin: 0 }}>Textes Disponibles sur la Boutique</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Modérez les publications et fixez les royalties du startup</span>
          </div>

          <DataTable 
            data={scripts}
            columns={[
              {
                key: 'title',
                header: 'Titre du Script',
                render: (s) => <span style={{ fontWeight: 600 }}>{s.title}</span>
              },
              {
                key: 'author',
                header: 'Auteur / Dramaturge',
                render: (s) => <span>{users.find(u => u.id === s.authorId)?.name || 'Anonyme'}</span>
              },
              {
                key: 'status',
                header: 'Statut Boutique',
                render: (s) => (
                  <span style={{ 
                    padding: '0.15rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700,
                    background: s.availableForSale ? 'rgba(16, 185, 129, 0.08)' : 'var(--bg-tertiary)',
                    color: s.availableForSale ? 'var(--success)' : 'var(--text-secondary)'
                  }}>
                    {s.availableForSale ? 'Publié / en Vente' : 'Privé / Archivé'}
                  </span>
                )
              },
              {
                key: 'price',
                header: 'Tarif Fixé (DZD)',
                align: 'right' as const,
                render: (s) => <span style={{ fontWeight: 600 }}>{s.price > 0 ? `${s.price.toLocaleString()} DZD` : 'Gratuit'}</span>
              }
            ]}
            keyExtractor={(s) => s.id}
          />
        </div>
      )}

      {/* TAB CONTENT: PARTNERSHIPS */}
      {activeTab === 'partners' && (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="saas-card" style={{ padding: '1.5rem' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Clock size={18} style={{ color: 'var(--warning)' }} /> Demandes de Partenariats en Attente ({partners.filter(p => p.status === 'pending').length})
              </h3>
            </div>
            
            <DataTable 
              data={partners.filter(p => p.status === 'pending')}
              columns={[
                {
                  key: 'name',
                  header: 'Établissement',
                  render: (p) => <span style={{ fontWeight: 600 }}>{p.name}</span>
                },
                {
                  key: 'contact',
                  header: 'Représentant & Contacts',
                  render: (p) => (
                    <div>
                      <strong>{p.contactPerson}</strong>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{p.email} • {p.phone}</div>
                    </div>
                  )
                },
                {
                  key: 'focus',
                  header: 'Focus Partenariat',
                  render: (p) => (
                    <div>
                      <span style={{ display: 'block', textTransform: 'capitalize', fontWeight: 600 }}>{p.type.replace('_', ' ')}</span>
                      <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--accent-secondary)' }}>{p.requestedPartnership.replace('_', ' ')}</span>
                    </div>
                  )
                },
                {
                  key: 'message',
                  header: 'Proposition',
                  render: (p) => (
                    <span style={{ display: 'block', maxWidth: '220px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={p.message}>
                      {p.message}
                    </span>
                  )
                },
                {
                  key: 'actions',
                  header: '',
                  align: 'right' as const,
                  render: (p) => (
                    <button 
                      className="btn btn-outline" 
                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.72rem', borderColor: 'var(--success)', color: 'var(--success)', height: '28px' }}
                      onClick={() => handleApprovePartner(p.id)}
                    >
                      Approuver Partenaire
                    </button>
                  )
                }
              ]}
              keyExtractor={(p) => p.id}
              emptyState={
                <EmptyState 
                  title="Aucune demande"
                  description="Aucune demande de partenariat active en attente de modération."
                />
              }
            />
          </div>

          <div className="saas-card" style={{ padding: '1.5rem' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={18} style={{ color: 'var(--success)' }} /> Partenaires Institutionnels Actifs ({partners.filter(p => p.status === 'active').length})
              </h3>
            </div>
            
            {partners.filter(p => p.status === 'active').length === 0 ? (
              <EmptyState 
                title="Aucune convention active"
                description="Aucun partenaire n'a été approuvé pour le moment."
              />
            ) : (
              <div className="grid grid-cols-3" style={{ gap: '1.25rem' }}>
                {partners.filter(p => p.status === 'active').map(p => (
                  <div key={p.id} style={{ border: '1px solid var(--border-color)', padding: '1.1rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-primary)', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)' }}>
                      <Award size={18} />
                    </div>
                    <div>
                      <h4 style={{ margin: '0 0 0.15rem 0', fontSize: '0.85rem', fontWeight: 700 }}>{p.name}</h4>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'capitalize', display: 'block' }}>
                        {p.type.replace('_', ' ')} • <span style={{ color: 'var(--accent-secondary)' }}>{p.requestedPartnership?.replace('_', ' ')}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODALS */}
      
      {/* Create Workshop Modal */}
      <Modal isOpen={isWorkshopModalOpen} onClose={() => setIsWorkshopModalOpen(false)} title="Créer un Nouvel Atelier de Formation">
        <form onSubmit={handleAddWorkshop}>
          <div className="form-group">
            <label className="form-label">Titre de la Formation / Atelier</label>
            <input type="text" className="form-input" placeholder="Ex: Écriture théâtrale avancée" required value={newWorkshop.title} onChange={e => setNewWorkshop({...newWorkshop, title: e.target.value})} />
          </div>
          <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Date Session</label>
              <input type="datetime-local" className="form-input" required value={newWorkshop.date} onChange={e => setNewWorkshop({...newWorkshop, date: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Capacité (Sièges)</label>
              <input type="number" className="form-input" required value={newWorkshop.capacity} onChange={e => setNewWorkshop({...newWorkshop, capacity: parseInt(e.target.value)})} />
            </div>
          </div>
          <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Durée Totale</label>
              <input type="text" className="form-input" placeholder="e.g. 4 semaines (12 heures)" required value={newWorkshop.duration} onChange={e => setNewWorkshop({...newWorkshop, duration: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Tarif Inscription (DZD)</label>
              <input type="number" className="form-input" required value={newWorkshop.price} onChange={e => setNewWorkshop({...newWorkshop, price: parseInt(e.target.value)})} />
            </div>
          </div>
          <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Format de Séance</label>
              <select className="form-input" value={newWorkshop.format} onChange={e => setNewWorkshop({...newWorkshop, format: e.target.value as any})}>
                <option value="online">Online / عن بعد</option>
                <option value="in_person">In Person / حضورياً</option>
                <option value="hybrid">Hybrid / هجين</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Niveau d'Intégration</label>
              <select className="form-input" value={newWorkshop.level} onChange={e => setNewWorkshop({...newWorkshop, level: e.target.value as any})}>
                <option value="beginner">Beginner / مبتدئ</option>
                <option value="intermediate">Intermediate / متوسط</option>
                <option value="advanced">Advanced / متقدم</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Nom du Formateur Instructeur</label>
            <input type="text" className="form-input" required placeholder="Ex: Dr. Kamel Benbakir" value={newWorkshop.instructor} onChange={e => setNewWorkshop({...newWorkshop, instructor: e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">Description Globale du Programme</label>
            <textarea className="form-input" rows={3} required placeholder="Détaillez le planning..." value={newWorkshop.description} onChange={e => setNewWorkshop({...newWorkshop, description: e.target.value})} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Ajouter l'Atelier</button>
        </form>
      </Modal>

      {/* Assign Expert Modal */}
      <Modal isOpen={isAssignModalOpen} onClose={() => setIsAssignModalOpen(false)} title="Attribution Dossier à un Expert Dramaturge">
        <form onSubmit={handleAssignExpert}>
          <div style={{ marginBottom: '1.25rem', background: 'var(--bg-primary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.85rem' }}>
            <strong>Script / Projet:</strong> {selectedRequest?.title}
            <br />
            <span style={{ color: 'var(--text-secondary)', display: 'block', marginTop: '0.15rem' }}>Type de Prestation: {selectedRequest?.serviceType.replace('_', ' ').toUpperCase()}</span>
          </div>
          <div className="form-group">
            <label className="form-label">Sélectionner le Professeur / Expert Agréé</label>
            <select id="select-expert-dropdown" className="form-input" required value={selectedExpert} onChange={e => setSelectedExpert(e.target.value)}>
              <option value="">Sélectionner un enseignant...</option>
              {users.filter(u => u.role === 'expert').map(expert => (
                <option key={expert.id} value={expert.id}>{expert.name} ({expert.email})</option>
              ))}
            </select>
          </div>
          <button id="submit-assign-btn" type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={!selectedExpert}>Confirmer l'Affectation</button>
        </form>
      </Modal>

    </div>
  );
};
