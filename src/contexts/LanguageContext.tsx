import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'fr' | 'ar';

interface LanguageContextType {
  language: Language;
  direction: 'ltr' | 'rtl';
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  fr: {
    // Brand & Workspace titles
    'brand.title': 'Dramaturgui',
    'workspace.client': 'Espace Auteur',
    'workspace.expert': 'Espace Expert',
    'workspace.admin': 'Console d\'Administration',
    'search.placeholder': 'Rechercher des scripts, analyses, expertises...',
    'logout': 'Se déconnecter',
    'profile': 'Mon Profil',

    // Sidebar Items
    'menu.dashboard': 'Tableau de bord',
    'menu.submit': 'Soumettre un Script',
    'menu.myRequests': 'Mes Demandes',
    'menu.aiAnalysis': 'Diagnostic IA',
    'menu.expertReports': 'Rapports d\'Experts',
    'menu.marketplace': 'Boutique de Textes',
    'menu.workshops': 'Ateliers Pratiques',
    'menu.messages': 'Messages (Simulé)',
    'menu.settings': 'Paramètres',
    'menu.assigned': 'Projets Assignés',
    'menu.reviews': 'Revues Techniques',
    'menu.reportsReady': 'Rapports Prêts',
    'menu.clientsFeedback': 'Retours Clients',
    'menu.calendar': 'Calendrier Pro',
    'menu.users': 'Utilisateurs & Experts',
    'menu.requestsTracking': 'Suivi des Demandes',
    'menu.adminWorkshops': 'Ateliers Formation',
    'menu.catalog': 'Catalogue Marché',
    'menu.partners': 'Partenaires Incubateur',
    'menu.globalAnalytics': 'Analyses Globales',

    // Client Dashboard
    'client.dashboard.title': 'Statistiques de vos œuvres',
    'client.dashboard.subtitle': 'Suivez en temps réel le statut d\'évaluation de vos manuscrits dramatiques.',
    'client.stat.submitted': 'Scripts Déposés',
    'client.stat.ai': 'Analyses IA Terminées',
    'client.stat.expert': 'Évaluations d\'Experts',
    'client.stat.certified': 'Certifications Validées',
    'client.table.title': 'Demandes de Prestations Récentes',
    'client.btn.new': 'Nouvelle Prestation',
    'client.empty.title': 'Aucun manuscrit soumis',
    'client.empty.desc': 'Commencez par soumettre votre premier manuscrit pour bénéficier d\'un diagnostic expert.',
    'client.btn.submitFirst': 'Soumettre un manuscrit',

    // Expert Dashboard
    'expert.dashboard.title': 'Espace Évaluation & Diagnostic',
    'expert.dashboard.subtitle': 'Accédez aux scripts assignés, lancez des analyses dramatiques et certifiez vos critiques.',
    'expert.stat.new': 'Nouveaux Projets',
    'expert.stat.review': 'En Cours de Revue',
    'expert.stat.delayed': 'Échéances dépassées',
    'expert.stat.validated': 'Rapports Validés',
    'expert.table.title': 'File d\'Attente des Revues',
    'expert.table.subtitle': 'Gérez vos diagnostics et rédactions de rapports',
    'expert.norms.title': 'Normes Startup.dz',
    'expert.norms.desc': 'Nos rapports d\'expertises font foi pour les dossiers d\'incubateurs universitaires en Algérie. Respectez la grille analytique :',
    'expert.notes.title': 'Bloc-Notes Expert',
    'expert.notes.save': 'Enregistrer Notes',
    'expert.perf.title': 'Performances',
    'expert.perf.done': 'Rapports terminés',
    'expert.perf.avg': 'Délai moyen',
    'expert.perf.score': 'Score d\'évaluation',

    // Request & Grid Actions
    'action.analyze': 'Analyser',
    'action.claim': 'Prendre en charge ce projet',
    'action.fillTemplate': '🪄 Remplir avec un modèle',
    'action.askRevision': 'Demander des Corrections',
    'action.validateReport': 'Valider & Certifier le Rapport Final',
    'action.backQueue': 'Retour à la file d\'attente',
    'status.unassigned': 'Manuscrit Non Assigné',
    'status.unassigned.desc': 'Ce projet dramatique n\'a pas encore d\'expert attitré dans le système. Prenez-le en charge pour rédiger votre étude.',

    // Common
    'btn.close': 'Fermer',
    'btn.save': 'Enregistrer',
    'btn.cancel': 'Annuler',
    'loading': 'Chargement...'
  },
  ar: {
    // Brand & Workspace titles
    'brand.title': 'دراماتورجي',
    'workspace.client': 'فضاء الكاتب',
    'workspace.expert': 'فضاء الخبير',
    'workspace.admin': 'لوحة الإدارة والتحكم',
    'search.placeholder': 'البحث عن نصوص، تحليلات، تقارير...',
    'logout': 'تسجيل الخروج',
    'profile': 'الملف الشخصي',

    // Sidebar Items
    'menu.dashboard': 'لوحة التحكم',
    'menu.submit': 'تقديم نص درامي',
    'menu.myRequests': 'طلباتي الإبداعية',
    'menu.aiAnalysis': 'التحليل الذكي (IA)',
    'menu.expertReports': 'تقارير الخبراء',
    'menu.marketplace': 'متجر النصوص',
    'menu.workshops': 'الورش التطبيقية',
    'menu.messages': 'الرسائل (محاكاة)',
    'menu.settings': 'الإعدادات',
    'menu.assigned': 'المشاريع المسندة',
    'menu.reviews': 'المراجعات الفنية',
    'menu.reportsReady': 'التقارير الجاهزة',
    'menu.clientsFeedback': 'آراء الكتاب',
    'menu.calendar': 'التقويم المهني',
    'menu.users': 'المستخدمون والخبراء',
    'menu.requestsTracking': 'متابعة الطلبات',
    'menu.adminWorkshops': 'ورش التدريب',
    'menu.catalog': 'دليل المتجر',
    'menu.partners': 'شركاء الحاضنة',
    'menu.globalAnalytics': 'التحليلات العامة',

    // Client Dashboard
    'client.dashboard.title': 'إحصاءات أعمالك الإبداعية',
    'client.dashboard.subtitle': 'تابع حالة مراجعة نصوصك وتقارير الخبراء والذكاء الاصطناعي مباشرة وبكل دقة.',
    'client.stat.submitted': 'نصوص مودعة',
    'client.stat.ai': 'تحليلات ذكية جاهزة',
    'client.stat.expert': 'تقييمات الخبراء',
    'client.stat.certified': 'شهادات معتمدة',
    'client.table.title': 'طلبات الخدمات الأخيرة',
    'client.btn.new': 'طلب خدمة جديدة',
    'client.empty.title': 'لا توجد نصوص درامية مودعة حالياً',
    'client.empty.desc': 'ابدأ بتقديم نصك الأول للحصول على تشخيص فني دقيق من الخبراء ونظام الذكاء الاصطناعي.',
    'client.btn.submitFirst': 'تقديم نص درامي جديد',

    // Expert Dashboard
    'expert.dashboard.title': 'منصة التقييم والتشخيص الفني',
    'expert.dashboard.subtitle': 'تصفح النصوص المسندة إليك، قم بإجراء التحليلات الدرامية واعتماد التقارير.',
    'expert.stat.new': 'مشاريع جديدة',
    'expert.stat.review': 'قيد المراجعة الفنية',
    'expert.stat.delayed': 'متجاوزة للوقت',
    'expert.stat.validated': 'تقارير معتمدة',
    'expert.table.title': 'قائمة انتظار المراجعات والتقارير',
    'expert.table.subtitle': 'قم بإدارة التشخيصات الفنية وصياغة التقارير النهائية',
    'expert.norms.title': 'معايير Startup.dz',
    'expert.norms.desc': 'تقاريرنا الفنية معتمدة رسمياً لملفات حاضنات الأعمال الجامعية في الجزائر. يرجى الالتزام بالمعايير التالية :',
    'expert.notes.title': 'مفكرة الخبير السريعة',
    'expert.notes.save': 'حفظ الملاحظات',
    'expert.perf.title': 'مؤشرات الأداء',
    'expert.perf.done': 'التقارير المنجزة',
    'expert.perf.avg': 'معدل الوقت',
    'expert.perf.score': 'تقييم الخبراء',

    // Request & Grid Actions
    'action.analyze': 'بدء التحليل',
    'action.claim': 'تبني المشروع وبدء المراجعة',
    'action.fillTemplate': '🪄 تعبئة تلقائية بنموذج احترافي',
    'action.askRevision': 'طلب تعديلات من الكاتب',
    'action.validateReport': 'اعتماد وتوثيق التقرير النهائي',
    'action.backQueue': 'العودة لقائمة الانتظار',
    'status.unassigned': 'نص غير مسند لخبير',
    'status.unassigned.desc': 'هذا المشروع الدرامي لم يتم إسناده لخبير بعد. يرجى تبني المشروع للبدء في صياغة تقرير التقييم.',

    // Common
    'btn.close': 'إغلاق',
    'btn.save': 'حفظ التغييرات',
    'btn.cancel': 'إلغاء',
    'loading': 'جاري التحميل...'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('dramaturgui_lang');
    return (saved === 'ar' || saved === 'fr') ? saved : 'fr';
  });

  const direction = language === 'ar' ? 'rtl' : 'ltr';

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('dramaturgui_lang', lang);
  };

  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = language;
    
    // Add dynamic CSS class to body for custom layout adjustments
    if (direction === 'rtl') {
      document.body.classList.add('rtl');
      document.body.classList.remove('ltr');
    } else {
      document.body.classList.add('ltr');
      document.body.classList.remove('rtl');
    }
  }, [language, direction]);

  const t = (key: string): string => {
    const trans = translations[language];
    if (trans && trans[key]) {
      return trans[key];
    }
    // Fallback to french if not found in current language
    const fallback = translations['fr'][key];
    return fallback || key;
  };

  return (
    <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
