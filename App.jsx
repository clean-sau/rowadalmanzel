import { useEffect, useRef, useState } from 'react';
import { HeroArt, ServiceArt } from './Art.jsx';
import { Phone, MessageCircle, Wrench, Store, MousePointerClick, MapPin, ChevronDown, Menu, X, CheckCircle2, AlertCircle } from 'lucide-react';

const PHONE = '0539044327';
const TEL = 'tel:0539044327';
const WA = 'https://wa.me/966539044327';
const DEV = 'https://elmustafa-2ae18.web.app/';

const SERVICES = [
  { id: 's-electric', t: 'صيانة الأفران الكهربائية', d: 'فحص وإصلاح الأفران الكهربائية بمختلف أنواعها.', cls: 'lg:col-span-2 lg:row-span-2 min-h-[22rem]' },
  { id: 's-gas', t: 'صيانة أفران الغاز', d: 'صيانة وإصلاح أفران الغاز المنزلية.', cls: 'min-h-[15rem]' },
  { id: 's-builtin', t: 'صيانة أفران البلت إن', d: 'صيانة الأفران المدمجة في المطابخ.', cls: 'min-h-[15rem]' },
  { id: 's-kitchen', t: 'صيانة أفران المطابخ', d: 'حلول صيانة لأفران المطابخ المنزلية.', cls: 'min-h-[15rem]' },
  { id: 's-restaurant', t: 'صيانة أفران المطاعم', d: 'صيانة الأفران المستخدمة في المطاعم.', cls: 'min-h-[15rem]' },
  { id: 's-cafe', t: 'صيانة أفران الكافيهات', d: 'صيانة أفران الكافيهات والمحلات.', cls: 'lg:col-span-2 min-h-[15rem]' },
  { id: 's-all', t: 'صيانة جميع أنواع الأفران', d: 'لا تجد نوع فرنك؟ تواصل معنا وسنخدمك.', cls: 'lg:col-span-2 min-h-[15rem]' }
];
const OVENS = ['فرن كهربائي', 'فرن غاز', 'فرن بلت إن', 'فرن مطعم', 'فرن كافيه', 'نوع آخر'];
const NAV = [['services', 'الخدمات'], ['offer', 'العرض'], ['areas', 'المناطق'], ['steps', 'الخطوات'], ['faq', 'الأسئلة'], ['contact', 'التواصل']];

function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { el && el.classList.add('in'); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}ms` }}>{children}</Tag>;
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="شركة رواد المنزل – الرئيسية">
      <svg width="40" height="40" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#FF9D42" /><circle cx="32" cy="32" r="16" fill="none" stroke="#171D26" strokeWidth="5" /><path d="M32 20v12l8 5" stroke="#1769D2" strokeWidth="5" strokeLinecap="round" fill="none" /></svg>
      <span className="font-display text-lg font-extrabold leading-none text-white">شركة رواد المنزل<small className="mt-1 block text-xs font-medium text-white/70">صيانة الأفران – تبوك</small></span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Logo />
        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-7 lg:flex">
          {NAV.map(([id, l]) => <a key={id} href={`#${id}`} className="text-sm font-medium text-white/85 transition hover:text-amber">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={TEL} className="hidden items-center gap-2 rounded-full bg-amber px-5 py-2.5 text-sm font-bold text-coal transition hover:brightness-110 sm:inline-flex"><Phone size={16} aria-hidden="true" />{PHONE}</a>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="القائمة الرئيسية للجوال" className="mx-4 rounded-2xl bg-coal/95 p-3 shadow-xl backdrop-blur lg:hidden">
          {NAV.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-medium text-white hover:bg-white/10">{l}</a>)}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="grid-bg relative overflow-hidden bg-coal pb-16 pt-28 text-white sm:pt-32 lg:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute -start-32 top-20 h-96 w-96 rounded-full bg-tech/30 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="hero-in lg:col-span-7">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm"><MapPin size={16} className="text-amber" aria-hidden="true" />نخدم جميع مناطق وأحياء تبوك</p>
          <h1 id="hero-title" className="text-4xl font-black leading-[1.25] sm:text-5xl lg:text-6xl">صيانة جميع أنواع الأفران في تبوك</h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-white/80 sm:text-lg">حلول متخصصة لصيانة وإصلاح الأفران المنزلية والتجارية، مع سهولة الحجز والتواصل المباشر مع شركة رواد المنزل.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="glow inline-flex items-center gap-2 rounded-full bg-amber px-7 py-3.5 font-bold text-coal transition hover:-translate-y-0.5 hover:brightness-110"><Wrench size={18} aria-hidden="true" />احجز خدمة الصيانة</a>
            <a href={TEL} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-bold transition hover:-translate-y-0.5 hover:bg-white hover:text-coal"><Phone size={18} aria-hidden="true" />اتصل بنا الآن</a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="cut relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-tech to-coal ring-1 ring-white/10">
            <HeroArt />
          </div>
          <div aria-hidden="true" className="absolute -bottom-3 -start-3 h-24 w-24 rounded-2xl border-2 border-dashed border-amber/60" />
          <div className="float absolute -end-2 top-6 rounded-2xl bg-amber px-5 py-3 text-center text-coal shadow-2xl sm:-end-5">
            <span className="block text-xs font-bold">سعر الصيانة</span>
            <span className="block font-display text-4xl font-black leading-none">90</span>
            <span className="block text-sm font-bold">ريال</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services({ pick }) {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal><h2 id="services-title" className="max-w-2xl text-3xl font-black leading-snug text-coal sm:text-4xl">خدمات صيانة متكاملة لجميع أنواع الأفران</h2></Reveal>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <Reveal as="li" key={s.id} delay={i * 70} className={`group relative flex overflow-hidden rounded-3xl bg-gradient-to-br from-coal to-tech ${s.cls}`}>
            <ServiceArt id={s.id} />
            <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/60 to-transparent" aria-hidden="true" />
            <div className="relative mt-auto w-full p-5 text-white">
              <h3 className="text-xl font-extrabold">{s.t}</h3>
              <p className="mt-1 text-sm leading-6 text-white/80">{s.d}</p>
              <a href="#contact" onClick={() => pick(s.t)} aria-label={`اطلب خدمة ${s.t}`} className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-bold text-coal transition hover:bg-amber">اطلب الخدمة</a>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function Offer() {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <section id="offer" aria-labelledby="offer-title" className="relative overflow-hidden bg-tech py-16 text-white lg:py-24">
      <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2">
        <Reveal>
          <h2 id="offer-title" className="text-3xl font-black leading-snug sm:text-4xl lg:text-5xl">صيانة الأفران بسعر 90 ريال</h2>
          <p className="mt-5 max-w-lg text-lg leading-8 text-white/90">احجز خدمة صيانة الأفران مع شركة رواد المنزل في تبوك واستفد من سعر الصيانة المحدد بـ 90 ريال.</p>
          <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber px-8 py-4 font-bold text-coal transition hover:-translate-y-0.5 hover:brightness-110">احجز الآن</a>
        </Reveal>
        <Reveal delay={150} className="mx-auto w-full max-w-sm">
          <div className="relative aspect-square rounded-full bg-coal p-5 shadow-2xl ring-8 ring-white/10">
            <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
              {ticks.map((a) => <line key={a} x1="100" y1="8" x2="100" y2={a % 30 === 0 ? 24 : 16} stroke={a % 30 === 0 ? '#FF9D42' : '#ffffff66'} strokeWidth={a % 30 === 0 ? 3 : 1.5} transform={`rotate(${a} 100 100)`} />)}
            </svg>
            <div className="relative grid h-full w-full place-items-center rounded-full border-2 border-white/10 text-center">
              <div>
                <span className="block text-sm font-bold text-white/70">سعر الصيانة</span>
                <span className="block font-display text-8xl font-black leading-none text-amber sm:text-9xl">90</span>
                <span className="block text-2xl font-extrabold">ريال</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    [Wrench, 'صيانة مختلف أنواع الأفران', 'كهربائية، غاز، بلت إن وأفران المطابخ.'],
    [Store, 'للأفران المنزلية والتجارية', 'خدمات للمنازل والمطاعم والكافيهات.'],
    [MousePointerClick, 'سهولة التواصل وطلب الخدمة', 'اتصال مباشر أو طلب عبر واتساب.'],
    [MapPin, 'تغطية جميع مناطق تبوك', 'نصل إلى جميع مناطق وأحياء تبوك.']
  ];
  return (
    <section aria-labelledby="why-title" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal><h2 id="why-title" className="text-3xl font-black text-coal sm:text-4xl">لماذا تختار رواد المنزل؟</h2></Reveal>
        <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([Icon, t, d], i) => (
            <Reveal as="li" key={t} delay={i * 90} className="border-t-4 border-coal pt-5 transition hover:border-amber">
              <Icon size={34} strokeWidth={1.5} className="text-tech" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-extrabold text-coal">{t}</h3>
              <p className="mt-2 leading-7 text-muted">{d}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Areas() {
  const dots = [[30, 28], [68, 24], [78, 58], [52, 76], [24, 64], [44, 44], [62, 40]];
  return (
    <section id="areas" aria-labelledby="areas-title" className="bg-coal py-16 text-white lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2">
        <Reveal className="mx-auto w-full max-w-sm md:order-2">
          <div role="img" aria-label="خريطة توضيحية لتغطية الخدمة في مدينة تبوك" className="relative aspect-square overflow-hidden rounded-full border border-white/15 bg-deep">
            {[25, 50, 75].map((p) => <span key={p} aria-hidden="true" className="absolute rounded-full border border-white/15" style={{ inset: `${(100 - p) / 2}%` }} />)}
            <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-white/10" /><span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
            <span aria-hidden="true" className="sweep absolute inset-0 rounded-full" style={{ background: 'conic-gradient(from 0deg, rgba(23,105,210,.55), transparent 25%)' }} />
            {dots.map(([x, y], i) => (
              <span key={i} aria-hidden="true" className="absolute h-3 w-3" style={{ left: `${x}%`, top: `${y}%` }}>
                <span className="ping absolute inset-0 rounded-full bg-amber" style={{ animationDelay: `${i * 0.35}s` }} />
                <span className="absolute inset-0 rounded-full bg-amber" />
              </span>
            ))}
            <MapPin aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full text-white" size={34} fill="#1769D2" />
          </div>
        </Reveal>
        <Reveal>
          <h2 id="areas-title" className="text-3xl font-black leading-snug sm:text-4xl">نصل إليك أينما كنت في تبوك</h2>
          <p className="mt-5 text-lg leading-8 text-white/80">خدمة صيانة الأفران متاحة في جميع مناطق وأحياء تبوك.</p>
          <a href={TEL} className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-coal transition hover:bg-amber"><Phone size={18} aria-hidden="true" />اتصل: {PHONE}</a>
        </Reveal>
      </div>
    </section>
  );
}

function Steps() {
  const s = ['تواصل معنا', 'حدد نوع الفرن والخدمة المطلوبة', 'نسق طلب الصيانة', 'استقبل خدمة الصيانة'];
  return (
    <section id="steps" aria-labelledby="steps-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal><h2 id="steps-title" className="text-3xl font-black text-coal sm:text-4xl">خطوات طلب الصيانة</h2></Reveal>
      <ol className="relative mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
        <span aria-hidden="true" className="absolute start-6 top-6 hidden h-0.5 w-[calc(100%-3rem)] bg-gradient-to-l from-tech to-amber md:block" />
        <span aria-hidden="true" className="absolute start-6 top-6 h-[calc(100%-3rem)] w-0.5 bg-gradient-to-b from-tech to-amber md:hidden" />
        {s.map((t, i) => (
          <Reveal as="li" key={t} delay={i * 120} className="relative flex gap-5 md:block">
            <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-coal font-display text-xl font-black text-amber">{String(i + 1).padStart(2, '0')}</span>
            <p className="pt-2 text-lg font-bold text-coal md:mt-5 md:pt-0">{t}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  const q = [
    ['هل تقدمون صيانة للأفران الكهربائية؟', 'نعم، نقدم صيانة الأفران الكهربائية.'],
    ['هل تشمل الخدمات أفران الغاز؟', 'نعم، تشمل خدماتنا صيانة أفران الغاز.'],
    ['هل تقومون بصيانة أفران البلت إن؟', 'نعم، نقدم صيانة أفران البلت إن.'],
    ['هل تقدمون خدمات للمطاعم والكافيهات؟', 'نعم، نخدم أفران المطاعم والكافيهات إلى جانب الأفران المنزلية.'],
    ['هل تغطي خدماتكم جميع مناطق تبوك؟', 'نعم، نغطي جميع مناطق وأحياء تبوك.'],
    ['كم سعر الصيانة؟', 'سعر الصيانة 90 ريال.']
  ];
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal><h2 id="faq-title" className="text-3xl font-black text-coal sm:text-4xl">الأسئلة الشائعة</h2></Reveal>
        <div className="mt-8 divide-y divide-coal/10 rounded-2xl border border-coal/10">
          {q.map(([a, b], i) => (
            <div key={a}>
              <h3>
                <button type="button" id={`faq-b${i}`} aria-expanded={open === i} aria-controls={`faq-p${i}`} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-start text-base font-bold text-coal transition hover:bg-mist sm:text-lg">
                  {a}<ChevronDown aria-hidden="true" className={`shrink-0 text-tech transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              <div id={`faq-p${i}`} role="region" aria-labelledby={`faq-b${i}`} className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden"><p className="px-5 pb-5 leading-7 text-muted">{b}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, k, err, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-coal">{label}</label>
      {children}
      {err[k] && <p id={`${id}-e`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700"><AlertCircle size={15} aria-hidden="true" />{err[k]}</p>}
    </div>
  );
}

function Contact({ service, setService }) {
  const [f, setF] = useState({ name: '', phone: '', oven: '', notes: '' });
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const p = f.phone.replace(/[\s-]/g, '');
    const er = {};
    if (f.name.trim().length < 2) er.name = 'اكتب اسمك (حرفان على الأقل).';
    if (!/^(05\d{8}|\+?9665\d{8}|009665\d{8})$/.test(p)) er.phone = 'اكتب رقم جوال سعودي صحيحًا، مثل 05XXXXXXXX.';
    if (!f.oven) er.oven = 'اختر نوع الفرن.';
    if (!service) er.service = 'اختر الخدمة المطلوبة.';
    setErr(er); setSent(false);
    if (Object.keys(er).length) { const first = document.querySelector('[aria-invalid="true"]'); first && first.focus(); return; }
    const msg = ['السلام عليكم، أرغب بطلب صيانة من شركة رواد المنزل:', `الاسم: ${f.name.trim()}`, `رقم الجوال: ${p}`, `نوع الفرن: ${f.oven}`, `الخدمة المطلوبة: ${service}`, f.notes.trim() ? `تفاصيل إضافية: ${f.notes.trim()}` : null].filter(Boolean).join('\n');
    window.open(`${WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    setSent(true);
  };
  const base = 'w-full rounded-xl border bg-white px-4 py-3 text-ink placeholder:text-muted/70 transition focus:border-tech';
  const a = (id, k) => ({ id, name: id, 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? `${id}-e` : undefined, className: `${base} ${err[k] ? 'border-red-600' : 'border-coal/20'}` });
  return (
    <section id="contact" aria-labelledby="contact-title" className="grid-bg bg-coal py-16 text-white lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <h2 id="contact-title" className="text-3xl font-black leading-snug sm:text-4xl">اطلب صيانة فرنك الآن</h2>
          <p className="mt-4 text-lg leading-8 text-white/80">تواصل مع شركة رواد المنزل واحجز خدمة صيانة الأفران في تبوك.</p>
          <div className="mt-8 grid gap-3">
            <a href={TEL} className="flex items-center gap-3 rounded-2xl bg-amber p-4 font-bold text-coal transition hover:brightness-110"><Phone aria-hidden="true" /><span>اتصل الآن<bdi className="block font-display text-2xl" dir="ltr">{PHONE}</bdi></span></a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-[#1FA855] p-4 font-bold text-white transition hover:brightness-110"><MessageCircle aria-hidden="true" /><span>راسلنا عبر واتساب<span className="block text-sm font-medium text-white/90">رد سريع على طلبك</span></span></a>
          </div>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-3">
          <form onSubmit={submit} noValidate aria-label="نموذج طلب الصيانة" className="grid gap-4 rounded-3xl bg-white p-5 text-ink shadow-2xl sm:grid-cols-2 sm:p-8">
            <Field err={err} id="name" label="الاسم" k="name"><input {...a('name', 'name')} type="text" autoComplete="name" required value={f.name} onChange={set('name')} placeholder="اسمك الكامل" /></Field>
            <Field err={err} id="phone" label="رقم الجوال" k="phone"><input {...a('phone', 'phone')} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required value={f.phone} onChange={set('phone')} placeholder="05XXXXXXXX" /></Field>
            <Field err={err} id="oven" label="نوع الفرن" k="oven"><select {...a('oven', 'oven')} required value={f.oven} onChange={set('oven')}><option value="">اختر نوع الفرن</option>{OVENS.map((o) => <option key={o}>{o}</option>)}</select></Field>
            <Field err={err} id="service" label="نوع الخدمة المطلوبة" k="service"><select {...a('service', 'service')} required value={service} onChange={(e) => setService(e.target.value)}><option value="">اختر الخدمة</option>{SERVICES.map((s) => <option key={s.id}>{s.t}</option>)}</select></Field>
            <div className="sm:col-span-2"><label htmlFor="notes" className="mb-1.5 block text-sm font-bold text-coal">تفاصيل إضافية (اختياري)</label><textarea id="notes" name="notes" rows="3" value={f.notes} onChange={set('notes')} className={`${base} border-coal/20`} placeholder="وصف العطل أو أي ملاحظات" /></div>
            <button type="submit" className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-coal px-6 py-4 text-lg font-bold text-white transition hover:bg-tech"><MessageCircle aria-hidden="true" />إرسال الطلب عبر واتساب</button>
            <p role="status" aria-live="polite" className="sm:col-span-2 text-sm font-medium text-green-800">{sent && <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={16} aria-hidden="true" />تم تجهيز طلبك وفتح واتساب لإرساله.</span>}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-deep pb-28 pt-14 text-white/80 md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div><Logo /><p className="mt-4 max-w-xs leading-7">شركة متخصصة في صيانة وإصلاح جميع أنواع الأفران في تبوك.</p></div>
        <div>
          <h2 className="font-display text-lg font-extrabold text-white">تواصل معنا</h2>
          <ul className="mt-4 grid gap-2">
            <li><a href={TEL} className="hover:text-amber">اتصال مباشر: <bdi dir="ltr">{PHONE}</bdi></a></li>
            <li><a href={WA} target="_blank" rel="noopener noreferrer" className="hover:text-amber">واتساب</a></li>
          </ul>
        </div>
        <div><h2 className="font-display text-lg font-extrabold text-white">نطاق الخدمة</h2><p className="mt-4">جميع مناطق وأحياء تبوك</p></div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-white/10 px-4 pt-6 text-sm sm:px-6 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} شركة رواد المنزل. جميع الحقوق محفوظة.</p>
        <p>صمم بكل حب بواسطة <a href={DEV} target="_blank" rel="noopener noreferrer" className="font-bold text-amber underline-offset-4 hover:underline">elmustafa</a></p>
      </div>
    </footer>
  );
}

function Floating() {
  return (
    <>
      <div className="fixed bottom-6 end-6 z-50 hidden flex-col gap-3 md:flex">
        <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="واتساب" className="glow grid h-14 w-14 place-items-center rounded-full bg-[#1FA855] text-white shadow-xl transition hover:scale-110"><MessageCircle /></a>
        <a href={TEL} aria-label={`اتصال ${PHONE}`} className="grid h-14 w-14 place-items-center rounded-full bg-amber text-coal shadow-xl transition hover:scale-110"><Phone /></a>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 bg-coal/95 p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a href={TEL} className="flex items-center justify-center gap-2 rounded-xl bg-amber py-3 font-bold text-coal"><Phone size={18} aria-hidden="true" />اتصل</a>
        <a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#1FA855] py-3 font-bold text-white"><MessageCircle size={18} aria-hidden="true" />واتساب</a>
      </div>
    </>
  );
}

export default function App() {
  const [service, setService] = useState('');
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:font-bold focus:text-coal">تخطي إلى المحتوى</a>
      <Header />
      <main id="main">
        <Hero /><Services pick={setService} /><Offer /><Why /><Areas /><Steps /><Faq /><Contact service={service} setService={setService} />
      </main>
      <Footer />
      <Floating />
    </>
  );
}
