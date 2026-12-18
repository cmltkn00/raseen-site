import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Check,
  Code2,
  Globe2,
  Layers3,
  Mail,
  Menu,
  Send,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";

type Lang = "ar" | "en";

const copy = {
  ar: {
    nav: ["الرئيسية", "الخدمات", "المنهجية", "الأعمال", "من نحن"],
    heroEyebrow: "مطور تطبيقات يضع الفكرة أولًا",
    heroTitle: "فكرة واضحة.\nمنتج يُعتمد عليه.",
    heroBody:
      "نصمم ونطوّر تطبيقات الجوال والويب التي تحوّل احتياجك إلى تجربة رقمية رصينة، سريعة، وقابلة للنمو.",
    primaryCta: "ابدأ مشروعك",
    secondaryCta: "استكشف خدماتنا",
    statOne: "من الفكرة إلى الإطلاق",
    statTwo: "تصميم وتطوير متكامل",
    serviceKicker: "ما نفعله",
    serviceTitle: "نبني التقنية التي تخدم هدفك.",
    serviceBody: "من أول سطر في الخطة إلى آخر اختبار قبل الإطلاق، نعمل كشريك تقني قريب من رؤيتك.",
    services: [
      { icon: Smartphone, title: "تطبيقات الجوال", body: "تجارب iOS وAndroid أصلية أو متعددة المنصات، مصممة حول سلوك المستخدم." },
      { icon: Globe2, title: "تطبيقات الويب", body: "واجهات ويب سريعة ومتجاوبة، من صفحات الهبوط إلى المنتجات الرقمية المتكاملة." },
      { icon: Layers3, title: "واجهات وتجارب رقمية", body: "نظام بصري واضح وتجربة استخدام تجعل منتجك مفهومًا من اللحظة الأولى." },
    ],
    processKicker: "كيف نعمل",
    processTitle: "مسار رصين من الفكرة إلى المنتج.",
    process: [
      { n: "01", title: "نوضح الفكرة", body: "نفهم الهدف، المستخدم، وما الذي يجعل المشروع ناجحًا." },
      { n: "02", title: "نرسم التجربة", body: "نحوّل المتطلبات إلى شاشات ومسارات واضحة قابلة للتنفيذ." },
      { n: "03", title: "نبني ونختبر", body: "نطوّر بجودة عالية ونراجع التفاصيل قبل أن تصل إلى المستخدم." },
      { n: "04", title: "نطلق وننمو", body: "نساعدك على الإطلاق، ونبقي المنتج مستعدًا للخطوة التالية." },
    ],
    workKicker: "نماذج استخدام",
    workTitle: "كل منتج يبدأ بسؤال مختلف.",
    workBody: "نصمم الحل حول سياقك، لا حول قالب جاهز.",
    work: [
      { tag: "تطبيقات خدمات", title: "خدمة أقرب إلى المستخدم", body: "حجز، متابعة، وتنبيهات في تجربة واحدة واضحة." },
      { tag: "منتجات رقمية", title: "منصة تنمو مع فكرتك", body: "بنية مرنة تبدأ صغيرة وتستوعب التوسع." },
      { tag: "تجارب داخلية", title: "عمل أذكى خلف الكواليس", body: "أدوات داخلية تقلل التعقيد وتزيد سرعة الفريق." },
    ],
    aboutKicker: "عن رصين",
    aboutTitle: "الدقة ليست تفصيلًا.\nهي جزء من المنتج.",
    aboutBody: "رصين للتطبيقات استوديو تطوير يركز على بناء تجارب رقمية عملية، جميلة، وقابلة للاعتماد. نؤمن أن أفضل الحلول ليست الأكثر تعقيدًا، بل الأكثر وضوحًا في خدمة الهدف.",
    aboutPoints: ["تفكير يبدأ من المستخدم", "قرارات تقنية واضحة", "تواصل صريح طوال الرحلة"],
    contactKicker: "لنبني شيئًا مهمًا",
    contactTitle: "هل لديك فكرة تستحق أن ترى النور؟",
    contactBody: "أرسل لنا نبذة قصيرة عن مشروعك، وسنعود إليك بخطوة أولى واضحة.",
    formName: "الاسم",
    formEmail: "البريد الإلكتروني",
    formProject: "حدثنا عن مشروعك",
    formButton: "إرسال الطلب",
    formNote: "يفتح الزر بريدك برسالة جاهزة إلينا. سنستخدم بياناتك للرد على طلبك فقط.",
    footer: "تطوير تطبيقات رصينة، من الفكرة إلى الأثر.",
    language: "English",
  },
  en: {
    nav: ["Home", "Services", "Process", "Work", "About"],
    heroEyebrow: "A product-minded app studio",
    heroTitle: "Clear thinking.\nDependable products.",
    heroBody: "We design and build mobile and web products that turn your need into a calm, fast and scalable digital experience.",
    primaryCta: "Start a project",
    secondaryCta: "Explore services",
    statOne: "Idea to launch",
    statTwo: "Design + development",
    serviceKicker: "What we do",
    serviceTitle: "Technology that serves the goal.",
    serviceBody: "From the first line in the plan to the last pre-launch test, we stay close to your vision.",
    services: [
      { icon: Smartphone, title: "Mobile apps", body: "Native or cross-platform iOS and Android experiences shaped around real behavior." },
      { icon: Globe2, title: "Web products", body: "Fast, responsive web experiences, from landing pages to complete digital products." },
      { icon: Layers3, title: "Digital experiences", body: "A clear visual system and an interaction model users understand from the first moment." },
    ],
    processKicker: "How we work",
    processTitle: "A considered path from idea to product.",
    process: [
      { n: "01", title: "Clarify the idea", body: "We understand the goal, the user and what success means." },
      { n: "02", title: "Shape the experience", body: "We turn requirements into clear screens and flows." },
      { n: "03", title: "Build and test", body: "We develop with care and review the details before users do." },
      { n: "04", title: "Launch and grow", body: "We help you launch and keep the product ready for the next step." },
    ],
    workKicker: "Use cases",
    workTitle: "Every product starts with a different question.",
    workBody: "We shape the solution around your context, not a ready-made template.",
    work: [
      { tag: "Service apps", title: "A service closer to people", body: "Booking, updates and notifications in one clear experience." },
      { tag: "Digital products", title: "A platform that grows", body: "A flexible foundation that starts small and scales with the idea." },
      { tag: "Internal tools", title: "Smarter work behind the scenes", body: "Focused tools that remove friction and help teams move faster." },
    ],
    aboutKicker: "About Raseen",
    aboutTitle: "Precision is not a detail.\nIt is part of the product.",
    aboutBody: "Raseen Apps is a product development studio focused on practical, beautiful and dependable digital experiences. The best solution is not the most complex one; it is the clearest one in service of the goal.",
    aboutPoints: ["User-first thinking", "Clear technical decisions", "Honest communication"],
    contactKicker: "Let’s build something meaningful",
    contactTitle: "Have an idea worth bringing to life?",
    contactBody: "Send us a short note about your project and we’ll come back with a clear first step.",
    formName: "Name",
    formEmail: "Email",
    formProject: "Tell us about your project",
    formButton: "Send request",
    formNote: "The button opens your email app with the message ready for us. We’ll use your details only to reply to your request.",
    footer: "Dependable apps, from idea to impact.",
    language: "العربية",
  },
} as const;

export default function Home() {
  const [lang, setLang] = useState<Lang>("ar");
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const t = copy[lang];
  const isAr = lang === "ar";
  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className={`site-shell ${isAr ? "is-ar" : "is-en"}`} dir={isAr ? "rtl" : "ltr"}>
      <header className="site-header">
        <div className="container header-inner">
          <button className="brand" onClick={() => go("top")} aria-label="Raseen Apps home">
            <img src="./assets/logo-full.png" alt="رصين للتطبيقات | Raseen Apps" />
          </button>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {t.nav.map((item, index) => <button key={item} onClick={() => go(["top", "services", "process", "work", "about"][index])}>{item}</button>)}
          </nav>
          <div className="header-actions">
            <button className="lang-switch" onClick={() => setLang(isAr ? "en" : "ar")}><Globe2 size={16} /> {t.language}</button>
            <button className="header-cta" onClick={() => go("contact")}><span>{t.primaryCta}</span><ArrowUpLeft size={17} /></button>
            <button className="menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menuOpen && <div className="mobile-nav">{t.nav.map((item, index) => <button key={item} onClick={() => go(["top", "services", "process", "work", "about"][index])}>{item}</button>)}<button onClick={() => go("contact")} className="mobile-cta">{t.primaryCta}</button></div>}
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow"><span className="eyebrow-line" />{t.heroEyebrow}</div>
              <h1>{t.heroTitle.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
              <p className="hero-body">{t.heroBody}</p>
              <div className="hero-actions"><button className="button button-dark" onClick={() => go("contact")}>{t.primaryCta}<ArrowLeft size={18} /></button><button className="text-link" onClick={() => go("services")}>{t.secondaryCta}<ArrowLeft size={16} /></button></div>
              <div className="hero-proof"><div><strong>01</strong><span>{t.statOne}</span></div><div><strong>02</strong><span>{t.statTwo}</span></div></div>
            </div>
            <div className="hero-art" aria-label="Raseen Apps brand symbol"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-card"><span>r</span><div className="art-dot" /></div><div className="art-caption"><span>RASEEN / 01</span><span>BUILD WITH INTENT</span></div></div>
          </div>
        </section>

        <section id="services" className="services section-pad"><div className="container"><div className="section-heading split-heading"><div><div className="eyebrow"><span className="eyebrow-line" />{t.serviceKicker}</div><h2>{t.serviceTitle}</h2></div><p>{t.serviceBody}</p></div><div className="service-grid">{t.services.map(({ icon: Icon, title, body }, i) => <article className="service-card" key={title}><div className="card-index">0{i + 1}</div><Icon className="service-icon" size={34} strokeWidth={1.5} /><h3>{title}</h3><p>{body}</p><button className="circle-arrow" onClick={() => go("contact")} aria-label={title}><ArrowUpLeft size={18} /></button></article>)}</div></div></section>

        <section id="process" className="process section-pad"><div className="container"><div className="section-heading"><div className="eyebrow light"><span className="eyebrow-line" />{t.processKicker}</div><h2>{t.processTitle}</h2></div><div className="process-grid">{t.process.map((item) => <div className="process-item" key={item.n}><span className="process-number">{item.n}</span><div><h3>{item.title}</h3><p>{item.body}</p></div><Check className="process-check" size={20} /></div>)}</div></div></section>

        <section id="work" className="work section-pad"><div className="container"><div className="section-heading split-heading"><div><div className="eyebrow"><span className="eyebrow-line" />{t.workKicker}</div><h2>{t.workTitle}</h2></div><p>{t.workBody}</p></div><div className="work-grid">{t.work.map((item, i) => <article className={`work-card work-${i + 1}`} key={item.title}><div className="work-visual"><div className="work-lines" /><span className="work-code">{`0${i + 1} / ${item.tag.toUpperCase()}`}</span><div className="work-symbol">{i === 0 ? <Smartphone size={48} /> : i === 1 ? <Code2 size={48} /> : <Layers3 size={48} />}</div></div><div className="work-content"><span className="tag">{item.tag}</span><h3>{item.title}</h3><p>{item.body}</p></div></article>)}</div></div></section>

        <section id="about" className="about section-pad"><div className="container about-grid"><div className="about-mark"><img src="./assets/logo-symbol.png" alt="" /><div className="mark-note">EST. 2026<br />PRODUCT STUDIO</div></div><div className="about-copy"><div className="eyebrow"><span className="eyebrow-line" />{t.aboutKicker}</div><h2>{t.aboutTitle.split("\n").map((line) => <span key={line}>{line}</span>)}</h2><p>{t.aboutBody}</p><div className="about-points">{t.aboutPoints.map((point) => <div key={point}><Check size={17} />{point}</div>)}</div></div></div></section>

        <section id="contact" className="contact section-pad"><div className="container contact-grid"><div className="contact-intro"><div className="eyebrow light"><span className="eyebrow-line" />{t.contactKicker}</div><h2>{t.contactTitle}</h2><p>{t.contactBody}</p><a href="mailto:app.raseen.app@gmail.com" className="contact-mail"><Mail size={18} /> app.raseen.app@gmail.com</a></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); const f = new FormData(event.currentTarget); const subject = (isAr ? "طلب مشروع من " : "Project request from ") + String(f.get("name") || ""); const body = String(f.get("project") || "") + "\n\n" + String(f.get("name") || "") + " — " + String(f.get("email") || ""); window.location.href = `mailto:app.raseen.app@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; setSubmitted(true); }}><label>{t.formName}<input required name="name" /></label><label>{t.formEmail}<input required type="email" name="email" /></label><label>{t.formProject}<textarea required name="project" rows={4} /></label><button className="button button-teal" type="submit">{submitted ? (isAr ? "أكمل الإرسال من بريدك" : "Finish sending in your email app") : t.formButton}<Send size={17} /></button><small>{t.formNote}</small></form></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><div className="footer-brand"><img src="./assets/logo-full.png" alt="Raseen Apps" /><span>{t.footer}</span></div><div className="footer-meta"><span>© 2026 Raseen Apps</span><a href="mailto:app.raseen.app@gmail.com">app.raseen.app@gmail.com</a></div></div></footer>
    </div>
  );
}
