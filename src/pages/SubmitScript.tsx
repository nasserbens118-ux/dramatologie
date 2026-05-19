import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockDb, TextType, Language, TargetAudience, ProjectStage, ServiceAction } from '../services/mockDb';
import { Upload, CheckCircle, ArrowLeft, ArrowRight, Check } from 'lucide-react';

export const SubmitScript = () => {
  const { user } = useAuth();
  const { t, direction } = useLanguage();
  const navigate = useNavigate();
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);
  const serviceParam = queryParams.get('service') as ServiceAction;
  
  const [loading, setLoading] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  // Multi-step Wizard Step State
  const [currentStep, setCurrentStep] = useState(1);

  // Form states
  const [title, setTitle] = useState('');
  const [textType, setTextType] = useState<TextType>('theatre_play');
  const [language, setLanguage] = useState<Language>('arabic');
  const [targetAudience, setTargetAudience] = useState<TargetAudience>('general');
  const [projectStage, setProjectStage] = useState<ProjectStage>('draft');
  
  const [textContent, setTextContent] = useState('');
  const [fileName, setFileName] = useState('');
  
  const [requestedService, setRequestedService] = useState<ServiceAction>(
    (serviceParam && [
      'dramaturgical_analysis',
      'script_doctoring',
      'dialogue_improvement',
      'character_development',
      'plot_structure',
      'adaptation',
      'full_script_writing'
    ].includes(serviceParam)) ? serviceParam : 'script_doctoring'
  );
  const [deadline, setDeadline] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    try {
      const result = await mockDb.submitDetailedRequest(
        user.id,
        {
          title,
          textType,
          language,
          targetAudience,
          projectStage,
          textContent,
          fileName,
        },
        {
          serviceType: requestedService,
          deadline,
          additionalNotes,
        }
      );
      setSubmittedId(result.request.id);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (currentStep === 1 && !title) return;
    setCurrentStep(prev => Math.min(prev + 1, 5));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  if (submittedId) {
    return (
      <div className="container animate-fade-in" style={{ padding: '6rem 2rem', textAlign: 'center', maxWidth: '600px' }}>
        <div className="saas-card" style={{ padding: '3.5rem 2rem' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            <CheckCircle size={40} style={{ color: 'var(--success)' }} />
          </div>
          <h2 style={{ marginBottom: '1rem', fontWeight: 700 }}>
            {direction === 'rtl' ? 'تم تقديم المشروع بنجاح!' : 'Projet Soumis avec Succès!'}
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem', lineHeight: 1.5 }}>
            {direction === 'rtl' ? (
              <>
                تم حفظ نصك الدرامي بنجاح في النظام. لقد بدأ نظام التشخيص بالذكاء الاصطناعي عمله وسيتم إسناد خبير لمراجعة مشروعك قريباً.
                <br /><br />
                <strong>رقم الطلب:</strong> {submittedId}
                <br />
                <strong>الحالة الفنية:</strong> في انتظار تعيين الخبير
              </>
            ) : (
              <>
                Votre script a été enregistré dans le système. L'analyse algorithmique IA a démarré et un expert vous sera affecté sous peu.
                <br /><br />
                <strong>ID de la Demande:</strong> {submittedId}
                <br />
                <strong>Statut initial:</strong> En attente d'attribution expert
              </>
            )}
          </p>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => navigate('/dashboard/client')}>
            {direction === 'rtl' ? 'العودة إلى لوحة التحكم' : 'Retourner au Tableau de Bord'}
          </button>
        </div>
      </div>
    );
  }

  const stepsLabel = direction === 'rtl' ? [
    'معلومات المشروع',
    'الجمهور واللغة',
    'الخدمة المطلوبة',
    'محتوى النص',
    'المراجعة النهائية'
  ] : [
    'Informations Projet',
    'Audience et Langue',
    'Service Requis',
    'Contenu du Texte',
    'Vérification Finale'
  ];

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem 0 4rem 0' }}>
      
      {/* Back button */}
      <button 
        className="btn btn-outline" 
        style={{ marginBottom: '1.5rem', padding: '0.4rem 0.8rem', height: '34px', gap: '0.35rem' }}
        onClick={() => navigate('/dashboard/client')}
      >
        {direction === 'rtl' ? <ArrowRight size={14} /> : <ArrowLeft size={14} />} {direction === 'rtl' ? 'إلغاء' : 'Annuler'}
      </button>

      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--accent-primary)' }}>
          {direction === 'rtl' ? 'تقديم مشروع جديد' : 'Soumettre un Nouveau Dossier'}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: 0 }}>
          {direction === 'rtl' ? 'اتبع الخطوات الإرشادية لتهيئة مشروعك الإبداعي واختيار نوع الخدمة والتقييم المناسب.' : 'Suivez les étapes guidées pour configurer votre projet littéraire et sélectionner le service d\'expertise approprié.'}
        </p>
      </div>

      {/* Progress Wizard Visualizer */}
      <div className="saas-card" style={{ padding: '1.25rem 1.5rem', marginBottom: '1.5rem' }}>
        <div className="wizard-progress">
          <div className="wizard-progress-bar" style={{ width: `${((currentStep - 1) / 4) * 100}%` }}></div>
          {stepsLabel.map((label, idx) => {
            const stepNum = idx + 1;
            const isActive = stepNum === currentStep;
            const isCompleted = stepNum < currentStep;

            return (
              <div 
                key={idx} 
                className={`wizard-step-node ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                title={label}
              >
                {isCompleted ? <Check size={14} /> : stepNum}
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          {stepsLabel.map((label, idx) => (
            <span key={idx} style={{ color: idx + 1 === currentStep ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="saas-card" style={{ padding: '2rem' }}>
        
        {/* Step 1: Project Information */}
        {currentStep === 1 && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Étape 1: Métadonnées du Projet
            </h3>
            <div className="form-group">
              <label className="form-label">Titre Unique du Projet / عنوان المشروع *</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Ex: Les Voix de l'Atlas" 
                required 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
              />
            </div>
            <div className="form-group">
              <label className="form-label">Étape de Rédaction / مرحلة الكتابة</label>
              <select className="form-input" value={projectStage} onChange={e => setProjectStage(e.target.value as ProjectStage)}>
                <option value="idea">Idée / Concept initial</option>
                <option value="draft">Premier jet / Draft complet</option>
                <option value="advanced_draft">Version avancée / Réécriture</option>
                <option value="ready_for_production">Prêt pour la production</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 2: Text Type and Audience */}
        {currentStep === 2 && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Étape 2: Genre Littéraire et Audience Cible
            </h3>
            <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Type de Support Littéraire</label>
                <select className="form-input" value={textType} onChange={e => setTextType(e.target.value as TextType)}>
                  <option value="theatre_play">Pièce de Théâtre</option>
                  <option value="short_film">Scénario de Court-Métrage</option>
                  <option value="tv_drama">Série TV / Drame</option>
                  <option value="children_theatre">Théâtre pour Enfants</option>
                  <option value="adaptation">Adaptation Littéraire</option>
                  <option value="other">Autre format</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Langue Principal de Rédaction</label>
                <select className="form-input" value={language} onChange={e => setLanguage(e.target.value as Language)}>
                  <option value="arabic">Arabe (العربية)</option>
                  <option value="french">Français (French)</option>
                  <option value="english">Anglais (English)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Audience Cible / الجمهور المستهدف</label>
              <select className="form-input" value={targetAudience} onChange={e => setTargetAudience(e.target.value as TargetAudience)}>
                <option value="children">Enfants & Jeune Public</option>
                <option value="youth">Adolescents / Jeunes Adultes</option>
                <option value="adults">Adultes</option>
                <option value="general">Tout Public</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 3: Requested Service */}
        {currentStep === 3 && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Étape 3: Choix de la Prestation Technique
            </h3>
            <div className="form-group">
              <label className="form-label">Sélectionner la Prestation Spécialisée *</label>
              <div style={{ display: 'grid', gap: '0.5rem', marginTop: '0.5rem' }}>
                {[
                  { id: 'dramaturgical_analysis', label: 'Analyse Dramaturgique Initiale (DZD 8 000)' },
                  { id: 'script_doctoring', label: 'Script Doctoring Complet (DZD 15 000)' },
                  { id: 'dialogue_improvement', label: 'Polissage des Dialogues (DZD 10 000)' },
                  { id: 'character_development', label: 'Arcs & Construction de Personnages (DZD 9 000)' },
                  { id: 'plot_structure', label: 'Restructuration de l\'Intrigue (DZD 11 000)' },
                  { id: 'adaptation', label: 'Adaptation de Roman en Drame (DZD 18 000)' },
                  { id: 'full_script_writing', label: 'Co-Écriture & Accompagnement Complet' }
                ].map(service => (
                  <label 
                    key={service.id} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem', 
                      cursor: 'pointer',
                      padding: '0.6rem 0.75rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-sm)',
                      background: requestedService === service.id ? 'var(--accent-glow)' : 'transparent',
                      borderColor: requestedService === service.id ? 'var(--accent-primary)' : 'var(--border-color)'
                    }}
                  >
                    <input 
                      type="radio" 
                      name="requestedService" 
                      value={service.id} 
                      checked={requestedService === service.id}
                      onChange={() => setRequestedService(service.id as ServiceAction)}
                      style={{ accentColor: 'var(--accent-primary)' }}
                    />
                    <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{service.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label className="form-label">Date d'Échéance Souhaitée (Optionnel)</label>
              <input type="date" className="form-input" value={deadline} onChange={e => setDeadline(e.target.value)} />
            </div>
          </div>
        )}

        {/* Step 4: Upload or Paste Text */}
        {currentStep === 4 && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Étape 4: Téléchargement ou Copie du Manuscrit
            </h3>
            
            <div className="form-group">
              <label className="form-label">Simuler le Téléchargement PDF / DOCX</label>
              <div 
                style={{ border: '2px dashed var(--border-color)', padding: '2rem', textAlign: 'center', borderRadius: '8px', cursor: 'pointer', background: 'var(--bg-primary)' }} 
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <Upload size={32} style={{ color: 'var(--accent-primary)', marginBottom: '0.75rem' }} />
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  {fileName ? <strong style={{ color: 'var(--success)' }}>{fileName}</strong> : "Cliquez ici pour sélectionner le fichier manuscrit"}
                </div>
                <input type="file" id="file-upload" style={{ display: 'none' }} onChange={handleFileChange} />
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label className="form-label">Ou Coller le Texte directement</label>
              <textarea 
                className="form-input" 
                rows={5} 
                placeholder="Copiez un extrait ou le script complet ici..." 
                value={textContent} 
                onChange={e => setTextContent(e.target.value)} 
              />
            </div>
          </div>
        )}

        {/* Step 5: Review and Submit */}
        {currentStep === 5 && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Étape 5: Vérification avant Enregistrement
            </h3>
            
            <div style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)', padding: '1.25rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Titre du Projet:</span>
                <strong>{title}</strong>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Format Littéraire:</span>
                  <strong>{textType.replace('_', ' ').toUpperCase()}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Langue & Audience:</span>
                  <strong>{language.toUpperCase()} ({targetAudience})</strong>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Prestation Technique:</span>
                  <strong style={{ color: 'var(--accent-primary)' }}>{requestedService.replace('_', ' ').toUpperCase()}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Date d'échéance souhaitée:</span>
                  <strong>{deadline || 'Standard (Sous 10 jours)'}</strong>
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Fichier chargé:</span>
                <strong>{fileName || 'Aucun fichier (Saisie brute directe)'}</strong>
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label className="form-label">Notes Spécifiques pour l'Expert</label>
              <textarea 
                className="form-input" 
                rows={3} 
                placeholder="Indiquez des détails supplémentaires..." 
                value={additionalNotes} 
                onChange={e => setAdditionalNotes(e.target.value)} 
              />
            </div>
          </div>
        )}

        {/* Wizard Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
          {currentStep > 1 ? (
            <button type="button" className="btn btn-outline" onClick={prevStep} style={{ gap: '0.35rem', display: 'flex', alignItems: 'center' }}>
              {direction === 'rtl' ? <ArrowRight size={14} /> : <ArrowLeft size={14} />} {direction === 'rtl' ? 'السابق' : 'Précédent'}
            </button>
          ) : (
            <div />
          )}

          {currentStep < 5 ? (
            <button 
              type="button" 
              className="btn btn-primary" 
              onClick={nextStep}
              disabled={currentStep === 1 && !title}
              style={{ gap: '0.35rem', display: 'flex', alignItems: 'center' }}
            >
              {direction === 'rtl' ? 'التالي' : 'Suivant'} {direction === 'rtl' ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
            </button>
          ) : (
            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={loading}
              style={{ background: 'var(--success)', color: '#FFFFFF', gap: '0.35rem', display: 'flex', alignItems: 'center' }}
            >
              {loading ? (direction === 'rtl' ? 'جاري التقديم...' : 'Soumission...') : (direction === 'rtl' ? 'تقديم الطلب المعتمد' : 'Soumettre le Dossier Securisé')}
            </button>
          )}
        </div>

      </form>
    </div>
  );
};
