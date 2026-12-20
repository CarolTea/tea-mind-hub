import { useLang } from "@/contexts/LanguageContext";

const launchPage = "/pt/grandes-chas.html";

const copy = {
  pt: {
    edition: "Uma série Tea Mind · Edição 01",
    date: "Estreia em 2027",
    description: "Uma curadoria de chás de alta gama do Sri Lanka para explorar a origem, o terroir e o que cada chá revela na xícara.",
    link: "Conheça as três experiências",
  },
  en: {
    edition: "A Tea Mind series · Edition 01",
    date: "Launching in 2027",
    description: "Explore the origin, terroir, and sensory character of fine teas from Sri Lanka.",
    link: "Discover the launch",
  },
  es: {
    edition: "Una serie Tea Mind · Edición 01",
    date: "Estreno en 2027",
    description: "Explora el origen, el terroir y el carácter sensorial de una selección de tés de alta gama de Sri Lanka.",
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
      className="overflow-hidden border-y border-[#d8c9a1] bg-[#f3efe7] py-12 text-[#1c2b22] md:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 md:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] md:gap-10 lg:gap-16 lg:px-12">
        <div>
          <p className="mb-5 font-sans text-[0.69rem] font-semibold uppercase tracking-[0.22em] text-[#78591e]">
            {text.edition}
          </p>
          <h2 id="grandes-chas-title" lang="pt-BR" className="font-serif text-[clamp(2.65rem,5.3vw,5rem)] font-medium leading-[0.99] tracking-tight">
            Grandes Chás
          </h2>
          <p lang="pt-BR" className="mt-3 font-serif text-[clamp(1.65rem,3.2vw,3rem)] italic leading-[1.12] text-[#78591e]">
            Joias do Sri Lanka
          </p>
          <p className="mt-5 max-w-[38ch] font-sans text-[0.99rem] leading-relaxed text-[#405348]">
            {text.description}
          </p>
          <p className="mt-5 font-serif text-xl text-[#1c2b22]">{text.date}</p>
          <a
            href={launchPage}
            hrefLang="pt-BR"
            className="mt-5 inline-flex min-h-11 items-center gap-3 bg-[#c6a75e] px-5 py-3 font-sans text-sm font-semibold text-[#1c2b22] transition-colors hover:bg-[#d8ba75] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            {text.link}<span aria-hidden="true">→</span>
          </a>
        </div>
        <figure className="relative mx-auto my-1 w-[86%] max-w-[490px] md:mr-8 lg:mr-12">
          <img
          src="/grandes-chas/selos/joias-sri-lanka.webp"
          alt=""
          width="740"
          height="555"
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
          <svg className="pointer-events-none absolute -bottom-2 -right-[10%] w-[44%] -rotate-[9deg] text-[#754638]" viewBox="93 0 270 176" aria-hidden="true" focusable="false">

<defs>
  <path id="teaser-postmark-top" d="M135 86 A56 56 0 0 1 247 86"></path>
  <path id="teaser-postmark-bottom" d="M124 86 A67 67 0 0 0 258 86"></path>
</defs>
<g fill="none" stroke="currentColor">
  <path className="postmark-waves" d="M255 69 Q273 58 291 69 T327 69 T357 69 M255 83 Q273 72 291 83 T327 83 T357 83 M255 97 Q273 86 291 97 T327 97 T357 97" stroke="#946f29" strokeWidth="3.1" strokeLinecap="round"></path>
  <circle cx="191" cy="86" r="75" fill="#efe0b9" fillOpacity=".92" stroke="none"></circle>
  <circle cx="191" cy="86" r="74" strokeWidth="3.1" strokeDasharray="38 2 61 1.5 92 2.5 74 2 30 1.6 112 2.4 43 2"></circle>
  <circle cx="191" cy="86" r="44.5" strokeWidth="1.75" strokeDasharray="92 1.5 57 2 83 1 41 2.5"></circle>
  <path d="M174 108h34" strokeWidth="1.1"></path>
</g>
<g fill="currentColor">
  <g fontFamily="system-ui, sans-serif" fontSize="14.3" fontWeight="770" letterSpacing="1.65" textAnchor="middle">
    <text><textPath href="#teaser-postmark-top" startOffset="50%">TEA MIND</textPath></text>
    <text><textPath href="#teaser-postmark-bottom" startOffset="50%">BUSINESS HUB</textPath></text>
  </g>
  <text x="191" y="98" textAnchor="middle" fontFamily="Georgia, serif" fontSize="35" fontWeight="700" letterSpacing=".5">2027</text>
  <path d="M130 86l3 -3 3 3 -3 3ZM246 86l3 -3 3 3 -3 3Z"></path>
</g>
</svg>
        </figure>
      </div>
    </section>
  );
};

export default GrandesChasTeaser;
