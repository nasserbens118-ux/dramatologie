import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  ArrowRight, ArrowLeft, PenTool, BookOpen, UserCheck, 
  Lightbulb, ShieldAlert, Cpu, Sparkles, Layers,
  GraduationCap, Briefcase, PlayCircle, Star, CheckCircle, Globe
} from 'lucide-react';

export const Landing = () => {
  const navigate = useNavigate();
  const { direction, language, setLanguage } = useLanguage();

  const isAr = language === 'ar';

  return (
    <div className="animate-fade-in" style={{ background: 'var(--bg-primary)', minHeight: '100vh', direction: direction }}>
      
      {/* HEADER NAV */}
      <header style={{ 
        background: '#FFFFFF', 
        borderBottom: '1px solid var(--border-color)', 
        position: 'sticky', 
        top: 0, 
        zIndex: 100,
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div className="container" style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          height: '70px',
          flexDirection: direction === 'rtl' ? 'row-reverse' : 'row'
        }}>
          {/* Brand Logo Group */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
            <div style={{ 
              width: '38px', 
              height: '38px', 
              borderRadius: '8px', 
              background: 'var(--accent-primary)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: 'white',
              fontWeight: 800,
              fontSize: '1.25rem'
            }}>
              D
            </div>
            <div style={{ textAlign: direction === 'rtl' ? 'right' : 'left' }}>
              <strong style={{ fontSize: '1.1rem', color: 'var(--accent-primary)', display: 'block', lineHeight: 1.1 }}>
                {isAr ? 'دراماتورجي' : 'DRAMATURGUI'}
              </strong>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>
                {isAr ? 'منصة خدمات الفنون الركحية' : 'Services & Lab'}
              </span>
            </div>
          </div>

          {/* Navigation Links (fully localized) */}
          <nav style={{ display: 'flex', gap: '2rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }} className="hide-mobile">
            <a href="#services" style={{ textDecoration: 'none', color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600 }}>
              {isAr ? 'الخدمات الفنية' : 'Services'}
            </a>
            <a href="#innovation" style={{ textDecoration: 'none', color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600 }}>
              {isAr ? 'الذكاء الاصطناعي' : 'Technologie'}
            </a>
            <a href="#segmentation" style={{ textDecoration: 'none', color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600 }}>
              {isAr ? 'الفئات المستهدفة' : 'Publics'}
            </a>
          </nav>

          {/* Interactive Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
            <button 
              onClick={() => setLanguage(language === 'fr' ? 'ar' : 'fr')}
              className="btn btn-outline"
              style={{ padding: '0.4rem 0.8rem', height: '40px', fontSize: '0.8rem', gap: '0.35rem', display: 'flex', alignItems: 'center', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}
            >
              <Globe size={14} />
              <span>{language === 'fr' ? 'AR' : 'FR'}</span>
            </button>

            <button className="btn btn-primary" onClick={() => navigate('/login')} style={{ height: '40px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.35rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
              <span>{isAr ? 'دخول بوابة المعاينة' : 'Accéder au Portail Demo'}</span>
              {direction === 'rtl' ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
            </button>
          </div>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section style={{ 
        padding: '6rem 2rem 5rem 2rem',
        textAlign: 'center',
        background: 'linear-gradient(180deg, #FFFFFF 0%, var(--bg-primary) 100%)',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          
          {/* Badge */}
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            padding: '0.5rem 1.25rem', 
            background: 'rgba(92,6,23,0.05)', 
            color: 'var(--accent-primary)', 
            borderRadius: '30px', 
            marginBottom: '2rem', 
            fontWeight: 700, 
            fontSize: '0.85rem', 
            border: '1px solid rgba(92,6,23,0.15)',
            flexDirection: direction === 'rtl' ? 'row-reverse' : 'row'
          }}>
            <Sparkles size={14} /> 
            <span>{isAr ? 'المنصة الاحترافية للخدمات المسرحية والدراماتورجي' : "Plateforme de Dramaturgie & d'Écriture"}</span>
          </div>

          {/* Slogan Title */}
          <h1 style={{ 
            fontSize: '3.75rem', 
            lineHeight: 1.15, 
            fontWeight: 800, 
            marginBottom: '1.5rem', 
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em'
          }}>
            {isAr ? (
              <>
                التميز في الكتابة الدرامية <br />
                <span style={{ color: 'var(--accent-primary)' }}>في خدمة الإبداع والإنتاج المسرحي</span>
              </>
            ) : (
              <>
                L'excellence de l'écriture dramatique <br />
                <span style={{ color: 'var(--accent-primary)' }}>au service de la production</span>
              </>
            )}
          </h1>

          {/* Subtitle */}
          <h2 style={{ 
            fontSize: '1.75rem', 
            fontWeight: 500, 
            color: 'var(--text-secondary)', 
            marginBottom: '2.5rem', 
            fontFamily: 'Cairo, sans-serif' 
          }}>
            {isAr ? 'الارتقاء بالبنية الدرامية وجودة النصوص المسرحية والسينمائية' : 'Optimisez la structure dramatique et la qualité de vos textes scéniques'}
          </h2>

          {/* Paragraph */}
          <p style={{ 
            fontSize: '1.15rem', 
            color: 'var(--text-secondary)', 
            marginBottom: '3rem', 
            lineHeight: 1.65,
            maxWidth: '750px',
            margin: '0 auto 3rem auto'
          }}>
            {isAr 
              ? 'اربط نصوصك الإبداعية بنخبة من الخبراء المعتمدين، واحصل على تقارير تشخيصية فورية مدعومة بالذكاء الاصطناعي لتطوير أعمالك المسرحية وتأهيلها للعرض.'
              : 'Connectez vos manuscrits à des experts agréés, accédez à des diagnostics structurels par Intelligence Artificielle et préparez vos œuvres pour le plateau.'}
          </p>

          {/* Centered CTA Buttons (Fixed & fully localized) */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            gap: '1rem', 
            flexWrap: 'wrap', 
            width: '100%',
            flexDirection: direction === 'rtl' ? 'row-reverse' : 'row'
          }}>
            <button 
              className="btn btn-primary" 
              style={{ padding: '0.85rem 2.5rem', fontSize: '1rem', height: '50px', display: 'flex', alignItems: 'center', gap: '0.5rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }} 
              onClick={() => navigate('/login')}
            >
              <span>{isAr ? 'الدخول للتجربة الحية' : 'Lancer la Démo Live'}</span>
              {direction === 'rtl' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
            </button>
            <a 
              href="#services" 
              className="btn btn-outline" 
              style={{ padding: '0.85rem 2.5rem', fontSize: '1rem', height: '50px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {isAr ? 'اكتشف الحل الكامل' : 'Découvrir la solution'}
            </a>
          </div>
        </div>
      </section>



      {/* 3. PROBLEM & SOLUTION SECTION */}
      <section id="services" style={{ padding: '5rem 2rem', background: '#FFFFFF' }}>
        <div className="container">
          <div className="grid grid-cols-2" style={{ gap: '4rem', alignItems: 'center' }}>
            <div style={{ textAlign: direction === 'rtl' ? 'right' : 'left' }}>
              <div style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.35rem', 
                color: 'var(--danger)', 
                fontWeight: 700, 
                fontSize: '0.85rem', 
                marginBottom: '1rem',
                textTransform: 'uppercase',
                flexDirection: direction === 'rtl' ? 'row-reverse' : 'row'
              }}>
                <ShieldAlert size={16} /> 
                <span>{isAr ? 'تحديات الكتابة المسرحية والركحية' : 'Le Défi Dramatique'}</span>
              </div>
              <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1.5rem', lineHeight: 1.25 }}>
                {isAr ? 'تقريب الممارسة الأكاديمية النظرية من متطلبات خشبة الإنتاج' : 'Rapprocher la recherche académique du plateau de production'}
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {isAr 
                  ? 'على الرغم من الثراء الثقافي الكبير، إلا أن العديد من النصوص الإبداعية تعاني من نقاط ضعف في البناء الدرامي والهيكل العام (الصراع، الإيقاع، وتجويد لغة الحوارات).'
                  : "Malgré la richesse culturelle, de nombreuses créations souffrent de faiblesses dans la bâtisse dramatique globale (conflit, rythme, dialogues)."}
              </p>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {isAr 
                  ? 'الفجوة بين الدراسات النظرية والممارسة المسرحية والسينمائية العملية تحد من تأثير وجودة الأعمال. منصة دراماتورجي تسد هذه الثغرة عبر تقديم بنية متكاملة للتدقيق والتقييم الفني المعتمد.'
                  : "L'isolement entre l'enseignement théorique universitaire et la pratique théâtrale limite l'impact de nos productions. Dramaturgui résout cela en fournissant une infrastructure d'audit certifiée."}
              </p>
            </div>
            <div className="saas-card" style={{ 
              padding: '2.5rem', 
              [direction === 'rtl' ? 'borderRight' : 'borderLeft']: '4px solid var(--accent-primary)',
              [direction === 'rtl' ? 'borderLeft' : 'borderRight']: 'none',
              background: 'var(--bg-primary)',
              textAlign: direction === 'rtl' ? 'right' : 'left'
            }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem' }}>
                {isAr ? 'الركائز الفنية الأساسية للمنصة' : 'Les piliers de notre plateforme'}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
                  <CheckCircle size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '0.2rem' }} />
                  <div>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)', display: 'block' }}>
                      {isAr ? 'معايير جودة أكاديمية صارمة' : 'Standards de Qualité'}
                    </strong>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      {isAr ? 'بنية فنية متوافقة مع أحدث الدراسات الهيكلية في دراسات المسرح العربي.' : "Une structure analytique rigoureuse pour l'innovation culturelle."}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
                  <CheckCircle size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '0.2rem' }} />
                  <div>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)', display: 'block' }}>
                      {isAr ? 'نخبة من الخبراء الأكاديميين المعتمدين' : 'Sélection d\'Experts Agréés'}
                    </strong>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      {isAr ? 'يتم تقييم وتصحيح نصوصكم حصرياً من طرف أساتذة ومختصين معتمدين في الدراماتورجي.' : "Vos projets sont évalués uniquement par des enseignants en dramaturgie certifiés."}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
                  <CheckCircle size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '0.2rem' }} />
                  <div>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)', display: 'block' }}>
                      {isAr ? 'متجر إبداعي وسوق نصوص آمن' : 'Place de Marché Sécurisée'}
                    </strong>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      {isAr ? 'مساحة متكاملة لحماية حقوق الكاتب وعرض النصوص الممتازة الجاهزة للإنتاج ركحياً.' : "Une boutique intégrée pour protéger et proposer des manuscrits prêts au plateau."}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES MODULES */}
      <section style={{ padding: '5rem 2rem', background: 'var(--bg-primary)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container text-center" style={{ maxWidth: '800px', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem' }}>
            {isAr ? 'وحدات ومجالات الخبرة الفنية' : 'Modules & Expertises du Hub'}
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            {isAr 
              ? 'مجموعة من الخدمات المهنية المصممة خصيصاً لبناء وثقل وتطوير مسارات نصوصكم المسرحية.'
              : 'Une gamme de prestations professionnelles conçues pour structurer et élever vos manuscrits.'}
          </p>
        </div>

        <div className="container grid grid-cols-3" style={{ gap: '1.5rem' }}>
          <div className="saas-card" style={{ padding: '2rem', textAlign: direction === 'rtl' ? 'right' : 'left' }}>
            <PenTool size={36} style={{ color: 'var(--accent-primary)', marginBottom: '1.25rem' }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              {isAr ? 'تقويم النصوص (Script Doctoring)' : 'Script Doctoring'}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.5 }}>
              {isAr 
                ? 'تدخلات هيكلية دقيقة لضبط إيقاع الحبكة، وتماسك الفصول، والتحضير للركح والإنتاج السينمائي.'
                : "Interventions chirurgicales sur la structure narrative, le rythme et la résolution des conflits de scènes."}
            </p>
          </div>
          <div className="saas-card" style={{ padding: '2rem', textAlign: direction === 'rtl' ? 'right' : 'left' }}>
            <Layers size={36} style={{ color: 'var(--accent-secondary)', marginBottom: '1.25rem' }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              {isAr ? 'اقتباس وتحوير النصوص' : 'Adaptation de Textes'}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.5 }}>
              {isAr 
                ? 'أدوات متطورة لتحويل الروايات الكلاسيكية أو السير التاريخية إلى نصوص مسرحية قابلة للأداء.'
                : "Outils d'adaptation de romans classiques ou d'archives historiques en structures purement théâtrales."}
            </p>
          </div>
          <div className="saas-card" style={{ padding: '2rem', textAlign: direction === 'rtl' ? 'right' : 'left' }}>
            <Lightbulb size={36} style={{ color: 'var(--accent-primary)', marginBottom: '1.25rem' }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              {isAr ? 'الاستشارات الدراماتورجية' : 'Consultation Dramaturgique'}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.5 }}>
              {isAr 
                ? 'مرافقة مستمرة للمخرجين والفرق المسرحية طوال فترة التدريبات وحتى العرض العام الأول.'
                : "Suivi et accompagnement continu des metteurs en scène et troupes durant tout le cycle des répétitions."}
            </p>
          </div>
        </div>
      </section>

      {/* 5. INNOVATION SECTION */}
      <section id="innovation" style={{ padding: '5rem 2rem', background: '#FFFFFF', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container grid grid-cols-2" style={{ gap: '4rem', alignItems: 'center' }}>
          <div className="saas-card" style={{ padding: '2rem', border: '1px solid var(--accent-primary)', background: '#111827', boxShadow: 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexDirection: direction === 'rtl' ? 'row-reverse' : 'row' }}>
              <span style={{ color: '#9CA3AF', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                {isAr ? 'سجلات نظام التشخيص [ كاتب-AI ] //' : 'Engine Logs [ Kateb-AI ] //'}
              </span>
              <Sparkles size={16} style={{ color: 'var(--accent-secondary)' }} />
            </div>
            <div style={{ fontFamily: 'monospace', color: '#10B981', lineHeight: 1.8, fontSize: '0.8rem', textAlign: direction === 'rtl' ? 'right' : 'left' }}>
              {isAr ? (
                <>
                  &gt; جاري تحميل النص الإبداعي: scenario_l_echo.pdf...<br/>
                  &gt; تحليل المسارات العاطفية للشخصيات... تم بنجاح<br/>
                  &gt; تقييم كثافة الإرشادات الركحية والمشهدية... 89%<br/>
                  &gt; <strong style={{ color: 'var(--accent-secondary)' }}>الحالة: اكتمل الفحص الهيكلي بنجاح. تم تعيين الخبير.</strong>
                </>
              ) : (
                <>
                  &gt; Loading document: scenario_l_echo.pdf...<br/>
                  &gt; Analyzing character emotional arcs... OK<br/>
                  &gt; Evaluating stage instructions density... 89%<br/>
                  &gt; <strong style={{ color: 'var(--accent-secondary)' }}>Status: Structural Pass Completed. Expert Assigned.</strong>
                </>
              )}
            </div>
          </div>
          <div style={{ textAlign: direction === 'rtl' ? 'right' : 'left' }}>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.35rem', 
              color: 'var(--accent-primary)', 
              fontWeight: 700, 
              fontSize: '0.85rem', 
              marginBottom: '1rem', 
              textTransform: 'uppercase',
              flexDirection: direction === 'rtl' ? 'row-reverse' : 'row'
            }}>
              <Cpu size={16} /> 
              <span>{isAr ? 'الابتكار والتحليل الذكي' : 'Innovation Technologique'}</span>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              {isAr ? 'أول نظام تشخيص هيكلي للنصوص مدعوم بالذكاء الاصطناعي' : 'Premier diagnostic structurel assisté par IA'}
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {isAr 
                ? 'يقوم محركنا الذكي كاتب-AI بإجراء فحص إحصائي فوري لنصك المسرحي، حيث يقيس توزيع الحوارات وكثافة الإرشادات المشهدية، مما يسرع عملية التقييم من طرف الخبير بنسبة 70%.'
                : "Notre moteur Kateb-AI effectue un premier balayage statistique immédiat sur votre manuscrit. Il mesure la distribution des dialogues et la densité d'action dramatique, accélérant de 70% la prise en charge par les experts."}
            </p>
          </div>
        </div>
      </section>

      {/* 6. TARGET AUDIENCE (SEGMENTATION) */}
      <section id="segmentation" className="container" style={{ padding: '5rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '3rem' }}>
          {isAr ? 'من هم المستفيدون من منصة دراماتورجي ؟' : "À qui s'adresse Dramaturgui ?"}
        </h2>
        <div className="grid grid-cols-4" style={{ gap: '1.5rem' }}>
          <div style={{ padding: '2rem', background: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <UserCheck size={28} style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }} />
            <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{isAr ? 'المؤلفون والكتاب' : 'Auteurs & Dramaturges'}</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.5rem 0 0 0', lineHeight: 1.4 }}>
              {isAr ? 'صقل وتجويد البناء الدرامي لنصوصكم قبل تقديمها للإنتاج.' : 'Perfectionnez vos structures dramatiques avant soumission.'}
            </p>
          </div>
          <div style={{ padding: '2rem', background: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <PlayCircle size={28} style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }} />
            <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{isAr ? 'المخرجون والفرق' : 'Metteurs en Scène'}</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.5rem 0 0 0', lineHeight: 1.4 }}>
              {isAr ? 'اكتشاف نصوص ممتازة ومعتمدة فنياً وجاهزة للأداء فوق الخشبة.' : 'Trouvez et sécurisez des textes de haute qualité prêts au plateau.'}
            </p>
          </div>
          <div style={{ padding: '2rem', background: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Briefcase size={28} style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }} />
            <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{isAr ? 'المنتجون والجهات الفنية' : 'Producteurs & Troupes'}</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.5rem 0 0 0', lineHeight: 1.4 }}>
              {isAr ? 'دراسة الجدوى الركحية وتأكيد ميزانية العروض الفنية.' : 'Validez la faisabilité scénique et budgétaire de vos projets.'}
            </p>
          </div>
          <div style={{ padding: '2rem', background: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <GraduationCap size={28} style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }} />
            <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{isAr ? 'الأكاديميات والمدارس' : 'Universités & Écoles'}</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.5rem 0 0 0', lineHeight: 1.4 }}>
              {isAr ? 'بناء جسر متين يربط بين التكوين النظري وسوق الإنتاج الفعلي.' : 'Assurez la liaison entre la formation théorique et le plateau professionnel.'}
            </p>
          </div>
        </div>
      </section>

      {/* 7. LAUNCH CALL TO ACTION */}
      <section style={{ padding: '5rem 2rem', background: 'var(--bg-primary)', textAlign: 'center', borderTop: '1px solid var(--border-color)' }}>
        <div className="container saas-card" style={{ maxWidth: '800px', padding: '4rem 2rem', background: '#FFFFFF', border: '1px solid var(--accent-secondary)' }}>
          <h2 style={{ color: 'var(--accent-primary)', fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>
            {isAr ? 'اكتشف لوحة التحكم التجريبية' : 'Découvrez le Portail de Démo'}
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto 2.5rem auto', lineHeight: 1.6 }}>
            {isAr 
              ? 'تصفح الأدوار الثلاثة للمنصة (الكاتب، الخبير، مدير النظام) واكتشف بنفسك مسار المراجعة والتقييم الفني الفوري.'
              : 'Naviguez à travers les trois rôles clés (Auteur, Expert, Administrateur) et testez immédiatement les workflows de suivi et de diagnostic.'}
          </p>
          <button className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.05rem', height: '48px' }} onClick={() => navigate('/login')}>
            {isAr ? 'الدخول للتجربة الفورية' : 'Lancer le Portail de Démo'}
          </button>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer style={{ padding: '3rem 2rem', borderTop: '1px solid var(--border-color)', background: '#FFFFFF', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
        <p style={{ marginBottom: '0.5rem' }}>
          <strong>{isAr ? 'خدمات دراماتورجي' : 'Dramaturgui Services'}</strong> — {isAr ? 'التميز الإبداعي والتدقيق الدرامي' : 'Excellence Dramatique & Audit de Scripts'}
        </p>
        <p style={{ color: 'var(--text-muted)' }}>
          {isAr ? 'المنصة الاحترافية للخدمات المسرحية والدرامية الأولى • الجزائر' : 'Plateforme SaaS Professionnelle pour l\'écriture de scène • Alger, Algérie'}
        </p>
        <p style={{ marginTop: '2.5rem', fontSize: '0.75rem', opacity: 0.5 }}>
          © {new Date().getFullYear()} {isAr ? 'دراماتورجي. جميع الحقوق محفوظة.' : 'Dramaturgui. Tous droits réservés.'}
        </p>
      </footer>

    </div>
  );
};
