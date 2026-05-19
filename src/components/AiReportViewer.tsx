import React from 'react';
import { AiReport } from '../services/mockDb';
import { X, Sparkles, Send, CheckCircle2, AlertCircle } from 'lucide-react';

interface AiReportViewerProps {
  isOpen: boolean;
  onClose: () => void;
  report: AiReport | null;
  scriptTitle: string;
  onRequestExpertReview: (serviceId: string) => void;
}

export const AiReportViewer = ({ isOpen, onClose, report, scriptTitle, onRequestExpertReview }: AiReportViewerProps) => {
  if (!isOpen || !report) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(17, 24, 39, 0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 2000, backdropFilter: 'blur(4px)', padding: '1.5rem'
    }}>
      <div className="animate-fade-in" style={{
        background: 'var(--bg-secondary)', 
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        width: '100%', maxWidth: '900px', 
        maxHeight: '90vh', display: 'flex', flexDirection: 'column',
        position: 'relative', overflow: 'hidden', boxShadow: 'var(--shadow-lg)'
      }}>
        
        {/* Header */}
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-primary)' }}>
          <div className="flex items-center gap-2">
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)' }}>
              <Sparkles size={18} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>Diagnostic Littéraire Algorithmique IA</h2>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>Manuscrit analysé: <strong style={{ color: 'var(--text-primary)' }}>{scriptTitle}</strong></div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Top Scores */}
          <div className="grid grid-cols-3" style={{ gap: '1rem' }}>
            
            <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', border: '1px solid var(--border-color)', borderTop: '3px solid var(--accent-primary)' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600 }}>Potentiel Dramatique</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-primary)', marginTop: '0.25rem' }}>{report.scores.dramaticPotential} / 100</div>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', border: '1px solid var(--border-color)', borderTop: '3px solid var(--success)' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600 }}>Viabilité de Scène</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--success)', marginTop: '0.25rem' }}>{report.scores.productionReadiness} / 100</div>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', border: '1px solid var(--border-color)', borderTop: '3px solid var(--warning)' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600 }}>Originalité du Concept</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--warning)', marginTop: '0.25rem' }}>{report.scores.originality} / 100</div>
            </div>

          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) 1fr', gap: '1.5rem' }}>
            
            {/* Left Column: Diagnostics text blocks */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>Évaluation Synthétique</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.825rem', lineHeight: 1.5, margin: 0 }}>{report.generalEvaluation}</p>
              </div>
              
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>Structure Dramatique & Conflits</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.825rem', lineHeight: 1.5, marginBottom: '0.35rem' }}><strong>Structure:</strong> {report.dramaticStructure}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.825rem', lineHeight: 1.5, margin: 0 }}><strong>Intensité Conflit:</strong> {report.conflictClarity}</p>
              </div>

              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>Personnages & Dialogues</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.825rem', lineHeight: 1.5, marginBottom: '0.35rem' }}><strong>Construction Psychologique:</strong> {report.characterConsistency}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.825rem', lineHeight: 1.5, margin: 0 }}><strong>Qualité Rythmique:</strong> {report.dialogueQuality}</p>
              </div>

              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>Rhythme & Faisabilité (B2B Budget)</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.825rem', lineHeight: 1.5, marginBottom: '0.35rem' }}><strong>Rythme des scènes:</strong> {report.sceneRhythm}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.825rem', lineHeight: 1.5, margin: 0 }}><strong>Faisabilité Budgétaire:</strong> {report.productionFeasibility}</p>
              </div>

            </div>

            {/* Right Column: Key listings in SaaS style cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              <div style={{ background: 'rgba(16, 185, 129, 0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
                <h4 style={{ color: 'var(--success)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.825rem', fontWeight: 700 }}>
                  <CheckCircle2 size={16} /> Forces Majeures
                </h4>
                <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', margin: 0, fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  {report.strengths.map((str, idx) => <li key={idx}>{str}</li>)}
                </ul>
              </div>

              <div style={{ background: 'rgba(245, 158, 11, 0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(245, 158, 11, 0.15)' }}>
                <h4 style={{ color: 'var(--warning)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.825rem', fontWeight: 700 }}>
                  <AlertCircle size={16} /> Points d'Améliorations
                </h4>
                <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', margin: 0, fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  {report.weaknesses.map((wk, idx) => <li key={idx}>{wk}</li>)}
                </ul>
              </div>

              <div style={{ background: 'var(--accent-glow)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(92, 6, 23, 0.1)' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.825rem', fontWeight: 700 }}>
                  <Sparkles size={16} style={{ color: 'var(--accent-secondary)' }} /> Recommandations Neuronales
                </h4>
                <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', margin: 0, fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  {report.recommendations.map((rec, idx) => <li key={idx}>{rec}</li>)}
                </ul>
              </div>

            </div>

          </div>

        </div>

        {/* Footer CTA */}
        <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid var(--border-color)', background: 'var(--bg-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginBottom: '0.15rem', fontWeight: 600 }}>Action Recommandée:</div>
            <strong style={{ textTransform: 'capitalize', fontSize: '0.85rem', color: 'var(--accent-primary)' }}>{report.suggestedNextService.replace('_', ' ').toUpperCase()}</strong>
          </div>
          <button 
            className="btn btn-primary" 
            style={{ height: '36px', fontSize: '0.8rem', gap: '0.4rem' }}
            onClick={() => onRequestExpertReview(report.suggestedNextService)}
          >
            <Send size={14} /> Envoyer à un Expert Universitaire
          </button>
        </div>

      </div>
    </div>
  );
};
