import { useEffect, useRef, useState, type ReactNode } from "react";
import { Calendar, Sparkles, Building2, BriefcaseBusiness, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider, useLang } from "@/contexts/LanguageContext";
import type { Lang } from "@/lib/translations";

const WHATSAPP_NUMBER = "5521981126981";
const waMessages = {
  pt: "Olá! Gostaria de conversar sobre consultoria, treinamentos ou experiências de marca com a Tea Mind.",
  en: "Hi! I'd like to discuss consulting, corporate training or brand experiences with Tea Mind.",
  es: "¡Hola! Me gustaría conversar sobre consultoría, formación corporativa o experiencias de marca con Tea Mind.",
} as const;

const Fade = ({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)", transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms` }}>
      {children}
    </div>
  );
};

const HeroBackground = () => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1440 600" fill="none" preserveAspectRatio="xMidYMid slice">
    <path d="M0 320 Q360 180 720 320 T1440 300" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.18" className="hero-line" />
    <path d="M0 400 Q480 320 960 380 T1440 360" stroke="hsl(var(--accent))" strokeWidth="0.5" opacity="0.12" className="hero-line-reverse" />
    <circle cx="720" cy="300" r="3" fill="hsl(var(--accent))" opacity="0.25"><animate attributeName="opacity" values="0.1;0.35;0.1" dur="4s" repeatCount="indefinite" /></circle>
    <circle cx="360" cy="350" r="2" fill="hsl(var(--accent))" opacity="0.18"><animate attributeName="opacity" values="0.05;0.25;0.05" dur="5s" repeatCount="indefinite" /></circle>
    <circle cx="1100" cy="280" r="2.5" fill="hsl(var(--accent))" opacity="0.18"><animate attributeName="opacity" values="0.1;0.3;0.1" dur="6s" repeatCount="indefinite" /></circle>
  </svg>
);

const eventsT = {
  pt: {
    hero: {
      eyebrow: "Tea Mind Corporativo, Consultoria, Treinamentos, Experiências",
      title: "Inteligência de mercado e experiências de marca através do chá.",
      subtitle: "Consultoria para novos negócios e marcas internacionais no Brasil. Treinamentos, palestras sensoriais e experiências exclusivas para marcas de alto valor.",
      cta: "Falar no WhatsApp",
      portfolioCta: "Conheça Nosso Portfólio",
    },
    intro: {
      title: "Visão estratégica. Expressão sensorial.",
      text: "Conectamos conhecimento do mercado brasileiro, cultura do chá e narrativa de marca para orientar negócios e criar experiências com identidade.",
    },
    types: {
      title: "Formatos",
      items: [
        { icon: BriefcaseBusiness, title: "Consultoria Estratégica & Inteligência de Mercado", text: "Avaliamos portfólios à luz das tendências de consumo e das preferências do consumidor brasileiro. Orientamos novas empresas de chá e marcas internacionais na entrada no Brasil, da adaptação da oferta à construção e ao posicionamento da marca." },
        { icon: Building2, title: "Treinamentos & Palestras Corporativas", text: "Palestras sensoriais que utilizam o chá como ferramenta de bem-estar no ambiente de trabalho. Treinamentos sob medida para equipes corporativas, hotelaria e setor de A&B." },
        { icon: Sparkles, title: "Experiências Sensoriais & Narrativa de Marca", text: "Criamos atmosferas sensoriais memoráveis com curadoria de chás raros e narrativa autoral. Traduzimos a identidade de marcas, coleções e lançamentos em experiências de degustação, nas quais cada chá expressa um conceito." },
      ],
    },
    diff: {
      title: "Por que escolher a Tea Mind",
      items: [
        "Mais de 13 anos de atuação no mercado do chá, com visão nacional e internacional",
        "Conhecimento do consumidor brasileiro e leitura estratégica de portfólio",
        "Curadoria técnica e narrativas de marca traduzidas em experiências sensoriais",
        "Rigor e sofisticação na execução para marcas de alto valor",
      ],
    },
    closing: {
      title: "Vamos dar forma ao seu próximo projeto.",
      text: "Da estratégia de mercado à experiência de marca, converse com a nossa equipe.",
      cta: "Falar no WhatsApp",
    },
  },
  en: {
    hero: {
      eyebrow: "Tea Mind Corporate, Consulting, Training, Experiences",
      title: "Market intelligence and brand experiences through tea.",
      subtitle: "Consulting for new ventures and international brands entering Brazil. Corporate training, sensory talks and exclusive experiences for high-value brands.",
      cta: "Chat on WhatsApp",
      portfolioCta: "See Our Portfolio",
    },
    intro: {
      title: "Strategic vision. Sensory expression.",
      text: "We combine Brazilian market expertise, tea culture and brand storytelling to guide businesses and create distinctive experiences.",
    },
    types: {
      title: "Formats",
      items: [
        { icon: BriefcaseBusiness, title: "Strategic Consulting & Market Intelligence", text: "We assess product portfolios against consumption trends and Brazilian consumer preferences. We guide new tea businesses and international brands entering Brazil, from adapting their product offering to building and positioning their brand for the local market." },
        { icon: Building2, title: "Corporate Training & Sensory Talks", text: "Sensory talks that use tea as a tool for workplace well-being. Tailored training for corporate teams, hospitality and the F&B sector." },
        { icon: Sparkles, title: "Sensory Experiences & Brand Storytelling", text: "We create memorable sensory atmospheres through rare tea curation and original storytelling. We translate brand identities, collections and launches into tasting experiences, where each tea expresses a concept." },
      ],
    },
    diff: {
      title: "Why choose Tea Mind",
      items: [
        "Over 13 years in the tea market, with Brazilian and international insight",
        "Brazilian consumer expertise and strategic portfolio assessment",
        "Technical curation and brand stories translated into sensory experiences",
        "Precision and sophistication in execution for high-value brands",
      ],
    },
    closing: {
      title: "Let's shape your next project.",
      text: "From market strategy to brand experience, speak with our team.",
      cta: "Chat on WhatsApp",
    },
  },
  es: {
    hero: {
      eyebrow: "Tea Mind Corporativo, Consultoría, Formación, Experiencias",
      title: "Inteligencia de mercado y experiencias de marca a través del té.",
      subtitle: "Consultoría para nuevos negocios y marcas internacionales en Brasil. Formación, charlas sensoriales y experiencias exclusivas para marcas de alto valor.",
      cta: "Hablar por WhatsApp",
      portfolioCta: "Conoce Nuestro Portafolio",
    },
    intro: {
      title: "Visión estratégica. Expresión sensorial.",
      text: "Conectamos conocimiento del mercado brasileño, cultura del té y narrativa de marca para orientar negocios y crear experiencias con identidad.",
    },
    types: {
      title: "Formatos",
      items: [
        { icon: BriefcaseBusiness, title: "Consultoría Estratégica & Inteligencia de Mercado", text: "Evaluamos portafolios según las tendencias de consumo y las preferencias del consumidor brasileño. Orientamos nuevas empresas de té y marcas internacionales en su entrada en Brasil, desde la adaptación de la oferta hasta la creación y el posicionamiento de la marca." },
        { icon: Building2, title: "Formación & Charlas Corporativas", text: "Charlas sensoriales que utilizan el té como herramienta de bienestar en el entorno laboral. Formación a medida para equipos corporativos, hotelería y el sector de A&B." },
        { icon: Sparkles, title: "Experiencias Sensoriales & Narrativa de Marca", text: "Creamos atmósferas sensoriales memorables con curaduría de tés raros y narrativa de autor. Traducimos la identidad de marcas, colecciones y lanzamientos en experiencias de degustación, donde cada té expresa un concepto." },
      ],
    },
    diff: {
      title: "Por qué elegir Tea Mind",
      items: [
        "Más de 13 años en el mercado del té, con visión nacional e internacional",
        "Conocimiento del consumidor brasileño y evaluación estratégica de portafolio",
        "Curaduría técnica y narrativas de marca traducidas en experiencias sensoriales",
        "Rigor y sofisticación en la ejecución para marcas de alto valor",
      ],
    },
    closing: {
      title: "Demos forma a tu próximo proyecto.",
      text: "De la estrategia de mercado a la experiencia de marca, conversa con nuestro equipo.",
      cta: "Hablar por WhatsApp",
    },
  },
} as const;

const EventsContent = () => {
  const { lang } = useLang();
  const t = eventsT[lang];
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessages[lang])}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* HERO */}
      <section className="relative bg-primary text-primary-foreground pt-32 pb-24 lg:pt-44 lg:pb-36 overflow-hidden">
        <HeroBackground />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <Fade>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-accent mb-5">{t.hero.eyebrow}</p>
          </Fade>
          <Fade delay={150}>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-medium leading-tight mb-8 max-w-4xl mx-auto">{t.hero.title}</h1>
          </Fade>
          <Fade delay={300}>
            <p className="font-sans text-base md:text-lg text-primary-foreground/70 leading-relaxed max-w-3xl mx-auto mb-10">{t.hero.subtitle}</p>
          </Fade>
          <Fade delay={450}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-accent text-accent hover:bg-accent hover:text-primary px-8 py-4 font-sans text-sm tracking-widest uppercase transition-all duration-300"
              >
                {t.hero.cta} <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://gamma.app/docs/Tea-Mind-Business-Hub-Portfolio-7zs6sbwalhfqvz4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-primary hover:bg-accent/90 px-8 py-4 font-sans text-sm tracking-widest uppercase transition-all duration-300"
              >
                {t.hero.portfolioCta} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Fade>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <Fade>
            <h2 className="font-serif text-2xl md:text-4xl font-medium leading-tight mb-8">{t.intro.title}</h2>
          </Fade>
          <Fade delay={150}>
            <p className="font-sans text-base md:text-lg text-foreground/70 leading-relaxed">{t.intro.text}</p>
          </Fade>
        </div>
      </section>

      {/* TYPES */}
      <section className="py-24 lg:py-32 bg-[hsl(25,30%,14%)] text-[hsl(40,20%,94%)]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <Fade>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-accent mb-6 text-center">{t.types.title}</p>
          </Fade>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {t.types.items.map((item, i) => {
              const Icon = item.icon;
              return (
                <Fade key={i} delay={150 + i * 120}>
                  <div className="border border-[hsl(40,20%,94%)]/15 p-8 h-full hover:border-accent transition-colors duration-500">
                    <Icon className="w-8 h-8 text-accent mb-6" />
                    <h3 className="font-serif text-xl md:text-2xl mb-4">{item.title}</h3>
                    <p className="font-sans text-sm text-[hsl(40,20%,94%)]/70 leading-relaxed">{item.text}</p>
                  </div>
                </Fade>
              );
            })}
          </div>
        </div>
      </section>

      {/* DIFFERENTIATORS */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <Fade>
            <h2 className="font-serif text-2xl md:text-4xl font-medium leading-tight mb-12 text-center">{t.diff.title}</h2>
          </Fade>
          <ul className="space-y-5 max-w-3xl mx-auto">
            {t.diff.items.map((item, i) => (
              <Fade key={i} delay={100 + i * 100}>
                <li className="flex items-start gap-4 border-l-2 border-accent pl-6 py-2">
                  <span className="font-serif text-accent text-lg">0{i + 1}</span>
                  <span className="font-sans text-base md:text-lg text-foreground/80 leading-relaxed">{item}</span>
                </li>
              </Fade>
            ))}
          </ul>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <Fade>
            <Calendar className="w-10 h-10 text-accent mx-auto mb-6" />
          </Fade>
          <Fade delay={100}>
            <h2 className="font-serif text-3xl md:text-5xl font-medium leading-tight mb-6">{t.closing.title}</h2>
          </Fade>
          <Fade delay={200}>
            <p className="font-sans text-base md:text-lg text-primary-foreground/70 leading-relaxed mb-10">{t.closing.text}</p>
          </Fade>
          <Fade delay={300}>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-primary hover:bg-accent/90 px-10 py-4 font-sans text-sm tracking-widest uppercase transition-all duration-300"
            >
              {t.closing.cta} <ArrowRight className="w-4 h-4" />
            </a>
          </Fade>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const EventsPage = ({ lang }: { lang: Lang }) => (
  <LanguageProvider lang={lang}>
    <EventsContent />
  </LanguageProvider>
);

export default EventsPage;
