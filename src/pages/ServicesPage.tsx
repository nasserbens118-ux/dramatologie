import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { BookOpen, Stethoscope, Compass, RefreshCw, Smile, Landmark, GraduationCap, Check, Clock, User, Award, ArrowRight, ArrowLeft } from 'lucide-react';

interface ServiceCardProps {
  id: string;
  title: { fr: string; ar: string };
  icon: React.ReactNode;
  description: { fr: string; ar: string };
  deliverables: { fr: string[]; ar: string[] };
  deliveryTime: { fr: string; ar: string };
  targetClient: { fr: string; ar: string };
  priceRange: { fr: string; ar: string };
  serviceIdParam: string;
}

export const ServicesPage = () => {
  const { user } = useAuth();
  const { direction, language } = useLanguage();
  const navigate = useNavigate();

  const handleRequestService = (param: string) => {
    if (!user) {
      alert(
        language === 'ar'
          ? 'يرجى تسجيل الدخول ككاتب لطلب هذه الخدمة.'
          : 'Veuillez vous connecter en tant que Client pour demander un service.'
      );
      navigate('/login');
      return;
    }
    
    if (user.role !== 'client') {
      alert(
        language === 'ar'
          ? 'المؤلفون فقط يمكنهم تقديم طلبات لمراجعة النصوص.'
          : 'Seuls les clients peuvent soumettre des projets.'
      );
      return;
    }

    navigate(`/dashboard/client/submit?service=${param}`);
  };

  const services: ServiceCardProps[] = [
    {
      id: 'basic_reading',
      title: {
        fr: 'Lecture Dramaturgique Diagnostique',
        ar: 'قراءة دراماتورجية تشخيصية أساسية'
      },
      icon: <BookOpen size={36} style={{ color: 'var(--accent-primary)' }} />,
      description: {
        fr: 'Une lecture diagnostique complète de votre texte dramatique pour analyser la santé structurelle globale, le potentiel narratif et la clarté thématique.',
        ar: 'قراءة تشخيصية شاملة لِنصّك المسرحي لتحليل البنية الهيكلية العامة، والوعد السردي، والوضوح الموضوعي.'
      },
      deliverables: {
        fr: [
          "Rapport d'évaluation synthétique de 3 pages",
          "Évaluation de la solidité structurelle globale",
          "Diagnostic de clarté de l'élément déclencheur et du climax"
        ],
        ar: [
          'تقرير تقييمي ملخص من 3 صفحات لتوجيه الكاتب',
          'تقييم المتانة والتماسك الهيكلي الكلي للنص الدرامي',
          'تشخيص وضوح العقدة والحدث المحفز وذروة الأحداث ركحياً'
        ]
      },
      deliveryTime: {
        fr: '5 à 7 jours ouvrables',
        ar: 'من 5 إلى 7 أيام عمل'
      },
      targetClient: {
        fr: 'Étudiants, dramaturges amateurs et jeunes auteurs.',
        ar: 'الطلاب، الكتاب الهواة، والمؤلفون الشباب في بداية مسارهم.'
      },
      priceRange: {
        fr: '15 000 - 30 000 DZD',
        ar: '15,000 - 30,000 د.ج'
      },
      serviceIdParam: 'dramaturgical_analysis'
    },
    {
      id: 'script_doctoring',
      title: {
        fr: 'Script Doctoring & Polissage',
        ar: 'علاج النصوص وصياغة السيناريو الاحترافي'
      },
      icon: <Stethoscope size={36} style={{ color: 'var(--accent-secondary)' }} />,
      description: {
        fr: 'Chirurgie esthétique et structurelle experte sur votre script, corrigeant le rythme des dialogues, la tension narrative, les arcs des personnages et les couches sous-textuelles.',
        ar: 'تدخل هيكلي وجمالي خبير على نصك، لضبط إيقاع الحوارات، التوتر السردي، مسارات الشخصيات، والطبقات الضمنية العميقة.'
      },
      deliverables: {
        fr: [
          'Rapport de diagnostic détaillé de 15 pages',
          'Grille complète de motivation des personnages',
          'Échantillons concrets de réécriture dialogique',
          'Analyse chronologique du rythme et de la tension'
        ],
        ar: [
          'تقرير تشخيصي فني مفصل من 15 صفحة',
          'شبكة كاملة لتحليل وتطوير دوافع وأبعاد الشخصيات',
          'عينات عملية تطبيقية لإعادة صياغة الحوارات المسرحية',
          'مخطط بياني لتحليل الإيقاع والتوتر الدرامي للقصة'
        ]
      },
      deliveryTime: {
        fr: '10 à 14 jours ouvrables',
        ar: 'من 10 إلى 14 يوم عمل'
      },
      targetClient: {
        fr: 'Scénaristes professionnels, troupes de théâtre et réalisateurs indépendants.',
        ar: 'كتاب السيناريو المحترفون، الفرق المسرحية، والمخرجون المستقلون.'
      },
      priceRange: {
        fr: '60 000 - 120 000 DZD',
        ar: '60,000 - 120,000 د.ج'
      },
      serviceIdParam: 'script_doctoring'
    },
    {
      id: 'full_development',
      title: {
        fr: 'Développement Complet de Script',
        ar: 'تطوير ودعم النصوص المتكامل'
      },
      icon: <Compass size={36} style={{ color: '#17a2b8' }} />,
      description: {
        fr: 'Accompagnement professionnel rigoureux, étape par étape, depuis votre idée initiale ou synopsis jusqu\'à une version finale de production prête pour la scène.',
        ar: 'مرافقة مهنية صارمة خطوة بخطوة، بدءاً من فكرتك الأولية أو السيناريو الموجز وصولاً إلى مسودة إنتاج نهائية جاهزة للعرض الركحي.'
      },
      deliverables: {
        fr: [
          'Cartographie structurelle et synopsis bi-hebdomadaires',
          'Assistance complète pour la bible des personnages',
          'Corrections de versions et modifications de co-écriture',
          'Soutien à la rédaction du dossier de présentation (Pitch Deck)'
        ],
        ar: [
          'مخطط هيكلي وجلسات مراجعة نصف شهرية تفصيلية',
          'مساعدة شاملة في بناء ملف وملامح الشخصيات الكلية',
          'تصحيحات المسودات المتكررة وتعديلات الكتابة المشتركة الإبداعية',
          'دعم صياغة ملف عرض المشروع الفني (Pitch Deck) للجهات المنتجة'
        ]
      },
      deliveryTime: {
        fr: '2 à 3 mois',
        ar: 'من شهرين إلى 3 أشهر'
      },
      targetClient: {
        fr: 'Auteurs recherchant un partenariat de co-écriture ou un encadrement structurel rigoureux.',
        ar: 'المؤلفون الباحثون عن شراكة كتابة إبداعية أو توجيه بنوي صارم لمشاريعهم.'
      },
      priceRange: {
        fr: '150 000 - 300 000 DZD',
        ar: '150,000 - 300,000 د.ج'
      },
      serviceIdParam: 'full_script_writing'
    },
    {
      id: 'adaptation',
      title: {
        fr: 'Adaptation & Transposition Scénique',
        ar: 'خدمة الاقتباس والتحوير المسرحي'
      },
      icon: <RefreshCw size={36} style={{ color: '#ffc107' }} />,
      description: {
        fr: 'Transposition de romans littéraires, nouvelles, biographies historiques ou folklore oral en dialogues dramatiques et blocs scéniques pour le théâtre.',
        ar: 'تحويل الروايات الأدبية، القصص القصيرة، السير التاريخية، أو الفلكلور الشفهي إلى حوارات درامية وبناء ركحي جاهز للتمثيل.'
      },
      deliverables: {
        fr: [
          'Plan directeur de transposition structurelle',
          'Cartographie de l\'adaptation des personnages du roman à la scène',
          'Script entièrement formaté pour la scène ou l\'écran'
        ],
        ar: [
          'مخطط توجيهي متكامل للتحويل الهيكلي للنص الأدبي',
          'خريطة تحويل الشخصيات من أبعادها الروائية إلى أبعادها الركحية',
          'نص درامي منسق بالكامل وفق المعايير العالمية وجاهز للأداء'
        ]
      },
      deliveryTime: {
        fr: '3 à 5 semaines',
        ar: 'من 3 إلى 5 أسابيع'
      },
      targetClient: {
        fr: 'Romanciers, institutions théâtrales et maisons de production cinématographique.',
        ar: 'الروائيون، المؤسسات المسرحية، وشركات الإنتاج السينمائي والدرامي.'
      },
      priceRange: {
        fr: '80 000 - 180 000 DZD',
        ar: '80,000 - 180,000 د.ج'
      },
      serviceIdParam: 'adaptation'
    },
    {
      id: 'children_theatre',
      title: {
        fr: 'Forfait Théâtre pour Enfants',
        ar: 'حزمة مسرح الطفل والناشئة التفاعلي'
      },
      icon: <Smile size={36} style={{ color: 'var(--success)' }} />,
      description: {
        fr: 'Adaptation des structures de langage, des cadres éducatifs, des éléments fantastiques et des interactions avec le public, conçue spécifiquement pour les productions jeunesse.',
        ar: 'تكييف البنى اللغوية، الأطر التربوية، عناصر الخيال والتشويق، وتفاعل الجمهور المصمم خصيصاً لإنتاج مسرحيات الأطفال والشباب.'
      },
      deliverables: {
        fr: [
          'Audit d\'évaluation thématique et éducative',
          'Intégration d\'indices de participation active du public',
          'Liste d\'ajustements des dialogues adaptés à l\'âge'
        ],
        ar: [
          'تدقيق وتقييم فني شامل للمحتوى التربوي والموضوعي للنص',
          'دمج آليات وتوجيهات المشاركة التفاعلية الحية للجمهور الصغير',
          'قائمة تعديلات حوارية دقيقة لتناسب الفئات العمرية المستهدفة'
        ]
      },
      deliveryTime: {
        fr: '7 à 10 jours ouvrables',
        ar: 'من 7 إلى 10 أيام عمل'
      },
      targetClient: {
        fr: 'Auteurs pédagogiques, écoles et troupes théâtrales pour enfants.',
        ar: 'الكتاب التربويون، المؤسسات التعليمية، والفرق المسرحية للأطفال.'
      },
      priceRange: {
        fr: '35 000 - 70 000 DZD',
        ar: '35,000 - 70,000 د.ج'
      },
      serviceIdParam: 'character_development'
    },
    {
      id: 'institutional',
      title: {
        fr: 'Forfait Institutionnel',
        ar: 'الحزمة المؤسساتية واستشارات الهيئات'
      },
      icon: <Landmark size={36} style={{ color: 'var(--accent-primary)' }} />,
      description: {
        fr: 'Abonnements et mandats d\'accompagnement dramatique pour aider les comités de lecture institutionnels, la programmation de saison, la direction artistique et la sélection de textes de festivals.',
        ar: 'اشتراكات استشارية مستمرة لدعم لجان القراءة المؤسساتية، برمجة المواسم المسرحية، التقييم الفني، واختيار نصوص المهرجانات.'
      },
      deliverables: {
        fr: [
          'Rapport d\'audit de curation de saison et narration',
          'Facilitation des comités de lecture',
          'Évaluation prioritaire pour jusqu\'à 10 scripts reçus'
        ],
        ar: [
          'تقرير تدقيق برمجة الموسم وتوجيه التناسق السردي للمشروع',
          'تيسير وإدارة لجان القراءة والتقييم الداخلي للهيئة',
          'تقييم فني ذو أولوية قصوى لـ 10 نصوص درامية واردة للمؤسسة'
        ]
      },
      deliveryTime: {
        fr: 'Sur base d\'abonnement personnalisé',
        ar: 'حسب متطلبات العقد الاستشاري المخصص'
      },
      targetClient: {
        fr: 'Universités, Théâtres Nationaux, associations culturelles et organismes publics.',
        ar: 'الجامعات، المسارح الوطنية، الجمعيات الثقافية، والهيئات الحكومية والخاصة.'
      },
      priceRange: {
        fr: '200 000 - 500 000 DZD',
        ar: '200,000 - 500,000 د.ج'
      },
      serviceIdParam: 'dramaturgical_analysis'
    },
    {
      id: 'workshops',
      title: {
        fr: 'Forfait Atelier de Formation',
        ar: 'حزمة الورشات التكوينية والتدريب العملي'
      },
      icon: <GraduationCap size={36} style={{ color: 'var(--accent-secondary)' }} />,
      description: {
        fr: 'Programmes éducatifs sur mesure et masterclasses de coaching actif conçus pour aider les groupes à maîtriser les subtilités de l\'écriture dramatique.',
        ar: 'برامج تعليمية مخصصة وورش تدريبية تفاعلية لمساعدة المجموعات والفرق على إتقان تفاصيل وأدوات الكتابة المسرحية والدرامية.'
      },
      deliverables: {
        fr: [
          'Exercices pratiques d\'écriture dramatique et manuels',
          'Ateliers de retour d\'expérience en groupe (en ligne ou en personne)',
          'Sessions individuelles de révision de manuscrits professionnels'
        ],
        ar: [
          'تمارين عملية مكثفة في الكتابة الدرامية وكتيبات إرشادية ممتازة',
          'ورش عمل جماعية تفاعلية لتقييم الأداء والمراجعة (عن بُعد أو حضورياً)',
          'جلسات استشارية فردية لمراجعة وتدقيق المسودات الإبداعية خطوة بخطوة'
        ]
      },
      deliveryTime: {
        fr: 'Planifié selon accord',
        ar: 'مجدول وموزع حسب الاتفاق المسبق'
      },
      targetClient: {
        fr: 'Départements académiques, cercles d\'écriture indépendants et formations d\'entreprises.',
        ar: 'الأقسام الأكاديمية والجامعية، نوادي الكتابة المستقلة، والتدريب المهني للمؤسسات.'
      },
      priceRange: {
        fr: '25 000 - 50 000 DZD',
        ar: '25,000 - 50,000 د.ج'
      },
      serviceIdParam: 'dialogue_improvement'
    }
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '1400px' }}>
      
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
          {language === 'ar' ? 'باقة الخدمات الدرامية والأسعار' : 'Services & Tarifs'}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
          {language === 'ar'
            ? 'اكتشف باقة خدماتنا الاحترافية في مجال الدراماتورجي، علاج النصوص، والتطوير الإبداعي. اختر الباقة المثالية لرفع جودة عملك الفني.'
            : 'Explorez notre suite professionnelle de dramaturgy, de script-doctoring et d\'écriture dramatique. Trouvez le niveau parfait pour élever votre projet de création.'}
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-2" style={{ gap: '2rem' }}>
        {services.map(service => (
          <div key={service.id} className="saas-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', textAlign: direction === 'rtl' ? 'right' : 'left' }}>
            
            {/* Service Header */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'start', 
              marginBottom: '1.5rem',
              flexDirection: direction === 'rtl' ? 'row-reverse' : 'row',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
                <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {service.icon}
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.4rem', lineHeight: 1.3, color: 'var(--accent-primary)', fontWeight: 700 }}>
                    {language === 'ar' ? service.title.ar : service.title.fr}
                  </h3>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {service.serviceIdParam.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>
              <div style={{ textAlign: direction === 'rtl' ? 'left' : 'right', flexShrink: 0 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {language === 'ar' ? 'فئة السعر المتوقعة' : 'Tarification'}
                </div>
                <strong style={{ fontSize: '1.25rem', color: 'var(--accent-secondary)' }}>
                  {language === 'ar' ? service.priceRange.ar : service.priceRange.fr}
                </strong>
              </div>
            </div>

            {/* Description */}
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2rem' }}>
              {language === 'ar' ? service.description.ar : service.description.fr}
            </p>

            {/* Service Metadata */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: '1.5rem', 
              marginBottom: '2rem', 
              borderTop: '1px solid var(--border-color)', 
              borderBottom: '1px solid var(--border-color)', 
              padding: '1.25rem 0',
              direction: direction
            }}>
              <div style={{ display: 'flex', alignItems: 'start', gap: '0.5rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
                <Clock size={16} style={{ color: 'var(--accent-primary)', marginTop: '3px', flexShrink: 0 }} />
                <div style={{ textAlign: direction === 'rtl' ? 'right' : 'left' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {language === 'ar' ? 'مدة التسليم الفني' : 'Délai de Livraison'}
                  </div>
                  <strong style={{ fontSize: '0.9rem' }}>
                    {language === 'ar' ? service.deliveryTime.ar : service.deliveryTime.fr}
                  </strong>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'start', gap: '0.5rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
                <User size={16} style={{ color: 'var(--accent-primary)', marginTop: '3px', flexShrink: 0 }} />
                <div style={{ textAlign: direction === 'rtl' ? 'right' : 'left' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {language === 'ar' ? 'الفئة المستهدفة' : 'Public Cible'}
                  </div>
                  <strong style={{ fontSize: '0.9rem' }}>
                    {language === 'ar' ? service.targetClient.ar : service.targetClient.fr}
                  </strong>
                </div>
              </div>
            </div>

            {/* Deliverables List */}
            <div style={{ flex: 1, marginBottom: '2.5rem' }}>
              <h4 style={{ 
                marginBottom: '0.75rem', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                fontSize: '0.95rem', 
                color: 'var(--text-primary)',
                flexDirection: direction === 'rtl' ? 'row-reverse' : 'row'
              }}>
                <Award size={16} style={{ color: 'var(--accent-secondary)' }} /> 
                <span>{language === 'ar' ? 'المخرجات والتقارير المرفقة:' : 'Livrables inclus dans la prestation :'}</span>
              </h4>
              <ul style={{ paddingLeft: 0, margin: 0, listStyle: 'none' }}>
                {(language === 'ar' ? service.deliverables.ar : service.deliverables.fr).map((del, idx) => (
                  <li key={idx} style={{ 
                    display: 'flex', 
                    alignItems: 'start', 
                    gap: '0.5rem', 
                    marginBottom: '0.5rem', 
                    color: 'var(--text-secondary)', 
                    fontSize: '0.95rem',
                    flexDirection: direction === 'rtl' ? 'row-reverse' : 'row'
                  }}>
                    <Check size={16} style={{ color: 'var(--success)', marginTop: '3px', flexShrink: 0 }} />
                    <span style={{ textAlign: direction === 'rtl' ? 'right' : 'left' }}>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <button 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
              onClick={() => handleRequestService(service.serviceIdParam)}
            >
              {language === 'ar' ? 'تقديم طلب مراجعة النص الآن' : 'Demander cette Prestation'}
              {direction === 'rtl' ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </button>

          </div>
        ))}
      </div>

    </div>
  );
};
