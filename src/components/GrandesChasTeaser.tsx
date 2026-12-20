import { useLang } from "@/contexts/LanguageContext";

const launchPage = "/pt/grandes-chas.html";

const copy = {
  pt: {
    edition: "Série de experiências · Edição 01",
    date: "Estreia em 2027",
    description: "Grandes terroirs. Chás singulares. Uma curadoria exclusiva.",
    link: "Conheça a estreia",
  },
  en: {
    edition: "Experience series · Edition 01",
    date: "Launching in 2027",
    description: "Great terroirs. Distinctive teas. An exclusive selection.",
    link: "Discover the launch",
  },
  es: {
    edition: "Serie de experiencias · Edición 01",
    date: "Estreno en 2027",
    description: "Grandes terroirs. Tés singulares. Una selección exclusiva.",
    link: "Conoce el estreno",
  },
};

const GrandesChasTeaser = () => {
  const { lang } = useLang();
  const text = copy[lang];

  return (
    <section
      id="grandes-chas-estreia"
      aria-labelledby="grandes-chas-title"
      className="border-y border-accent/30 bg-background py-12 md:py-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] md:gap-14 lg:px-12">
        <div>
          <p className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-xs font-medium uppercase tracking-[0.19em] text-foreground">
            <span>{text.edition}</span>
            <span className="border border-accent/70 px-2.5 py-1.5 tracking-[0.13em]">
              {text.date}
            </span>
          </p>
          <h2 id="grandes-chas-title" className="font-serif text-4xl font-medium leading-tight text-foreground md:text-5xl">
            <span lang="pt-BR">Grandes Chás</span>
          </h2>
          <p lang="pt-BR" className="mt-2 font-serif text-2xl italic text-foreground/80 md:text-3xl">
            Joias do Sri Lanka
          </p>
          <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-muted-foreground">
            {text.description}
          </p>
          <a
            href={launchPage}
            hrefLang="pt-BR"
            className="mt-6 inline-flex min-h-11 items-center gap-3 bg-accent px-5 py-3 font-sans text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            {text.link}<span aria-hidden="true">→</span>
          </a>
        </div>
        <img
          src="/grandes-chas/selos/joias-sri-lanka.webp"
          alt=""
          width="740"
          height="555"
          loading="lazy"
          decoding="async"
          className="mx-auto block h-auto w-full max-w-[290px] -rotate-2 border border-accent/50 p-1.5 shadow-sm md:max-w-[320px]"
        />
      </div>
    </section>
  );
};

export default GrandesChasTeaser;
