import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockDb, ServiceRequest, Script, User } from '../services/mockDb';
import { ArrowLeft, ArrowRight, User as UserIcon, FileText, Send, AlertCircle, CheckCircle, Clock } from 'lucide-react';

export const ExpertRequestDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { t, direction } = useLanguage();
  const navigate = useNavigate();

  const [request, setRequest] = useState<ServiceRequest | null>(null);
  const [script, setScript] = useState<Script | null>(null);
  const [client, setClient] = useState<User | null>(null);
  const [aiSummary, setAiSummary] = useState<string>('Diagnostic IA initial en cours de génération...');
  
  const [status, setStatus] = useState<ServiceRequest['status']>('pending');
  const [expertNotes, setExpertNotes] = useState('');
  const [finalRecommendations, setFinalRecommendations] = useState('');
  
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadDetails = async () => {
      if (!id) return;
      try {
        const req = await mockDb.getRequest(id);
        setRequest(req);
        setStatus(req.status);
        
        const cli = await mockDb.getUser(req.clientId);
        setClient(cli);

        if (req.scriptId) {
          const scr = await mockDb.getScript(req.scriptId);
          setScript(scr);
          
          // Auto-generate AI summary for context
          mockDb.generateMockAiReport(scr.id).then(ai => {
            setAiSummary(`${ai.generalEvaluation} \n\nForces Clés: ${ai.strengths.join(', ')}`);
          });
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadDetails();
  }, [id]);

  const handleStatusChange = async (newStatus: ServiceRequest['status']) => {
    if (!request || !user) return;
    setStatus(newStatus);
    const updated = await mockDb.updateRequestStatus(request.id, newStatus, user.id);
    setRequest(updated);
  };

  const handleClaimRequest = async () => {
    if (!request || !user) return;
    try {
      const updated = await mockDb.updateRequestStatus(request.id, 'expert_review', user.id);
      setRequest(updated);
      setStatus('expert_review');
    } catch (err) {
      console.error(err);
    }
  };

  const handleFillTemplate = () => {
    setExpertNotes(`1. ÉVALUATION GÉNÉRALE DE L'ŒUVRE
- Note d'intention & originalité : Excellent point de départ. Le sujet aborde avec brio des thématiques locales très fortes (conflit générationnel, modernité vs tradition).
- Réception du public cible : Cohérence parfaite avec les attentes d'un public de théâtre contemporain algérien.

2. STRUCTURE ET RYTHME DRAMATIQUE
- Exposition : L'introduction des personnages et de l'incident déclencheur est solide.
- Acte II (Conflit central) : Très bonne tension, mais le climax mériterait un rythme plus soutenu. Les dialogues de confrontation doivent être resserrés pour éviter les longueurs d'exposition.
- Résolution : Dénouement puissant et émouvant, très théâtral.

3. DIALOGUES ET CARACTÉRISATION
- Crédibilité : Les répliques en Darja (arabe dialectal) sont d'une authenticité remarquable.
- Profondeur des personnages : Les motivations du protagoniste sont claires. Les personnages secondaires ont besoin d'être un peu plus étoffés.`);

    setFinalRecommendations(`1. Réduire les monologues explicatifs de l'acte II de 20% pour privilégier l'action sous-jacente (le non-dit).
2. Ajouter un effet de son/lumière contrasté pour matérialiser le passage du temps entre les scènes 3 et 4.
3. Le manuscrit est à 90% prêt pour être présenté au comité de lecture du Théâtre National Algérien (TNA).`);
    
    // Move status to in progress
    if (status === 'submitted' || status === 'pending_assignment') {
      handleStatusChange('expert_review');
    }
  };

  const handleSendReport = async () => {
    if (!request || !user) return;
    setSubmitting(true);
    try {
      const content = `EXPERT NOTES:\n${expertNotes}\n\nFINAL RECOMMENDATIONS:\n${finalRecommendations}`;
      const summary = `Expert review completed. Status: ${status.replace('_', ' ')}`;
      await mockDb.submitExpertReport(request.id, user.id, content, summary);
      navigate('/dashboard/expert');
    } catch (err) {
      console.error(err);
      setSubmitting(false);
    }
  };

  if (!request) {
    return (
      <div style={{ display: 'flex', minHeight: '80vh', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--text-secondary)' }}>{direction === 'rtl' ? 'جاري تحميل تفاصيل المشروع الفني...' : 'Chargement du projet dramatique...'}</div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '3rem' }}>
      
      {/* Back button */}
      <button 
        className="btn btn-outline" 
        style={{ width: 'fit-content', height: '34px', padding: '0.4rem 0.8rem', gap: '0.35rem' }}
        onClick={() => navigate('/dashboard/expert')}
      >
        {direction === 'rtl' ? <ArrowRight size={14} /> : <ArrowLeft size={14} />} {direction === 'rtl' ? 'العودة لقائمة الانتظار' : 'Retour à la file d\'attente'}
      </button>

      {/* Claim Project Banner if unassigned */}
      {!request.expertId && (
        <div className="saas-card animate-fade-in animate-pulse" style={{ background: 'var(--accent-glow)', border: '1px solid rgba(92,6,23,0.15)', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <AlertCircle size={16} /> {direction === 'rtl' ? 'نص غير مسند لخبير' : 'Manuscrit Non Assigné'}
            </h3>
            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {direction === 'rtl' ? 'هذا المشروع الدرامي لم يتم إسناده لخبير بعد. يرجى تبني المشروع للبدء في صياغة تقرير التقييم.' : 'Ce projet dramatique n\'a pas encore d\'expert attitré dans le système. Prenez-le en charge pour rédiger votre étude.'}
            </p>
          </div>
          <button className="btn btn-primary" onClick={handleClaimRequest} style={{ height: '36px', fontSize: '0.8rem', padding: '0 1rem' }}>
            {direction === 'rtl' ? 'تبني المشروع وبدء المراجعة' : 'Prendre en charge ce projet'}
          </button>
        </div>
      )}

      {/* Header Area */}
      <div style={{ background: '#FFFFFF', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.5rem 1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', boxShadow: 'var(--shadow-sm)' }}>
        <div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--accent-primary)' }}>
            {direction === 'rtl' ? 'تقييم ودراسة:' : 'Évaluation:'} {request.title}
          </h1>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <span>{direction === 'rtl' ? 'الخدمة المطلوبة:' : 'Service Requis:'} <strong style={{ color: 'var(--text-primary)' }}>{request.serviceType.replace(/_/g, ' ').toUpperCase()}</strong></span>
            <span>{direction === 'rtl' ? 'تاريخ التقديم:' : 'Soumis le:'} <strong>{new Date(request.createdAt).toLocaleDateString()}</strong></span>
            {request.deadline && <span>{direction === 'rtl' ? 'تاريخ الاستحقاق:' : 'Échéance:'} <strong style={{ color: 'var(--danger)' }}>{new Date(request.deadline).toLocaleDateString()}</strong></span>}
          </div>
        </div>
        
        {/* Status drop selector */}
        <div style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
          <Clock size={14} style={{ color: 'var(--text-secondary)' }} />
          <strong>{direction === 'rtl' ? 'الحالة الحالية:' : 'Statut Actuel:'}</strong>
          <select 
            className="form-input" 
            style={{ width: 'auto', padding: direction === 'rtl' ? '0 0.25rem 0 1.5rem' : '0 1.5rem 0 0.25rem', height: '26px', border: 'none', background: 'transparent', color: 'var(--accent-primary)', fontWeight: 700, margin: 0 }}
            value={status}
            onChange={e => handleStatusChange(e.target.value as any)}
          >
            <option value="submitted">{direction === 'rtl' ? 'تم الإرسال / جديد' : 'Soumis / Nouveau'}</option>
            <option value="pending">{direction === 'rtl' ? 'قيد الانتظار' : 'En attente'}</option>
            <option value="pending_assignment">{direction === 'rtl' ? 'في انتظار الخبير' : 'Attente Expert'}</option>
            <option value="ai_analysis">{direction === 'rtl' ? 'تشخيص ذكي' : 'Diagnostic IA'}</option>
            <option value="expert_review">{direction === 'rtl' ? 'مراجعة الخبير' : 'Revue Expert'}</option>
            <option value="in_progress">{direction === 'rtl' ? 'تحت مراجعة الخبير' : 'Sous Revue Expert'}</option>
            <option value="needs_revision">{direction === 'rtl' ? 'تعديل مطلوب' : 'Révision demandée'}</option>
            <option value="client_revision">{direction === 'rtl' ? 'مراجعة العميل' : 'Révision Client'}</option>
            <option value="completed">{direction === 'rtl' ? 'مكتمل فنيّاً' : 'Expertise Clôturée'}</option>
            <option value="report_ready">{direction === 'rtl' ? 'التقرير جاهز' : 'Rapport Prêt'}</option>
          </select>
        </div>
      </div>

      {/* Main Work Area */}
      <div style={{ display: 'grid', gridTemplateColumns: '380px minmax(0, 1fr)', gap: '1.5rem', alignItems: 'start' }}>
        
        {/* Left Column: Dossier Context */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Client profile */}
          <div className="saas-card" style={{ padding: '1.25rem' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, margin: '0 0 0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.35rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <UserIcon size={16} /> Fiche Auteur Client
            </h3>
            {client ? (
              <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div>
                  <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.72rem' }}>Nom du Porteur:</span>
                  <strong>{client.name}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.72rem' }}>Adresse Email:</span>
                  <strong>{client.email}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.72rem' }}>Note spécifique client:</span>
                  <p style={{ margin: '0.25rem 0 0 0', lineHeight: 1.4, color: 'var(--text-primary)', background: 'var(--bg-tertiary)', padding: '0.5rem', borderRadius: '4px' }}>
                    {request.additionalNotes || 'Aucune consigne spécifique.'}
                  </p>
                </div>
              </div>
            ) : (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Chargement de l'auteur...</span>
            )}
          </div>

          {/* Script metadata */}
          {script && (
            <div className="saas-card" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 700, margin: '0 0 0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.35rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <FileText size={16} /> Métadonnées Manuscrit
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.8rem', marginBottom: '1rem' }}>
                <div>
                  <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.72rem' }}>Format:</span>
                  <strong>{script.textType.replace('_', ' ').toUpperCase()}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.72rem' }}>Langue:</span>
                  <strong style={{ textTransform: 'capitalize' }}>{script.language}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.72rem' }}>Audience Cible:</span>
                  <strong style={{ textTransform: 'capitalize' }}>{script.targetAudience}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.72rem' }}>Stade de l'œuvre:</span>
                  <strong style={{ textTransform: 'capitalize' }}>{script.projectStage.replace('_', ' ')}</strong>
                </div>
              </div>
              <div style={{ background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 700, marginBottom: '0.25rem' }}>Synopsis & Note d'intention</span>
                <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-primary)' }}>
                  {script.synopsis || 'Aucun synopsis n\'a été fourni avec le manuscrit.'}
                </p>
              </div>
            </div>
          )}

          {/* AI Pre-Analysis */}
          <div className="saas-card" style={{ padding: '1.25rem', background: 'var(--accent-glow)', border: '1px solid rgba(92, 6, 23, 0.1)' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, margin: '0 0 0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-primary)', borderBottom: '1px solid rgba(92, 6, 23, 0.15)', paddingBottom: '0.5rem' }}>
              <AlertCircle size={16} /> Diagnostic Algorithmique IA
            </h3>
            <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
              {aiSummary}
            </p>
          </div>

        </div>

        {/* Right Column: Professional evaluation workspace */}
        <div className="saas-card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span>Grille d'Évaluation Scénique & Dramaturgique</span>
            <button 
              type="button"
              className="btn btn-outline"
              onClick={handleFillTemplate}
              style={{ height: '28px', fontSize: '0.75rem', padding: '0 0.75rem', borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)', gap: '0.25rem' }}
            >
              🪄 Remplir avec un modèle
            </button>
          </h2>
          
          <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 700 }}>Critiques Analytiques & Notes de Structure *</label>
            <textarea 
              className="form-input" 
              style={{ minHeight: '260px', resize: 'vertical', fontSize: '0.85rem', lineHeight: 1.5 }}
              placeholder="Rédigez l'étude dramaturgique ici. Soyez exhaustif et constructif (personnages, rythme, structure, conflit principal, cohérence dialogique)..."
              value={expertNotes}
              onChange={e => setExpertNotes(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label className="form-label" style={{ fontSize: '0.85rem', fontWeight: 700 }}>Recommandations Littéraires & Actions Correctives</label>
            <textarea 
              className="form-input" 
              rows={4}
              style={{ fontSize: '0.85rem', lineHeight: 1.5 }}
              placeholder="Listez les actions correctives concrètes et les pistes de réécriture pour l'auteur ou le metteur en scène..."
              value={finalRecommendations}
              onChange={e => setFinalRecommendations(e.target.value)}
            />
          </div>

          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
            <button 
              type="button"
              className="btn btn-outline" 
              onClick={() => handleStatusChange('client_revision')}
              style={{ borderColor: 'var(--warning)', color: 'var(--warning)' }}
            >
              Demander des Corrections
            </button>
            <button 
              type="button"
              className="btn btn-primary" 
              onClick={handleSendReport}
              disabled={submitting || !expertNotes}
              style={{ gap: '0.35rem' }}
            >
              <Send size={14} /> 
              {submitting ? 'Validation...' : 'Valider & Certifier le Rapport Final'}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
