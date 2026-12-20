import { useLang } from "@/contexts/LanguageContext";

const launchPage = "/pt/grandes-chas.html";
const posterArt = "/grandes-chas/joias-cartaz-estreia.webp";

const copy = {
  pt: { presents: "Tea Mind apresenta", premiere: "Estreia em", when: "março de 2027", link: "Conheça as três experiências" },
  en: { presents: "Tea Mind presents", premiere: "Premiering in", when: "March 2027", link: "Discover the three experiences" },
  es: { presents: "Tea Mind presenta", premiere: "Estreno en", when: "marzo de 2027", link: "Descubre las tres experiencias" },
};

const GrandesChasTeaser = () => {
  const { lang } = useLang();
  const text = copy[lang];

  return (
    <section id="grandes-chas-estreia" aria-labelledby="grandes-chas-title" className="relative isolate overflow-hidden border-y border-[#cabb97] bg-[#f3efe7] text-[#1c2b22]">
      <img
        src={posterArt}
        alt=""
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-[62%] w-full object-cover object-[74%_55%] sm:left-auto sm:right-0 sm:h-full sm:w-[min(100%,1500px)] sm:object-[85%_30%] sm:[mask-image:linear-gradient(to_right,transparent,black_26%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#f3efe7_0%,#f3efe7_40%,#f3efe7d9_52%,#f3efe700_77%)] sm:bg-[linear-gradient(90deg,#f3efe7_0%,#f3efe7ef_25%,#f3efe750_49%,#f3efe700_67%)]" />
      <div className="mx-auto max-w-[1480px] px-6 pb-[68vw] pt-9 sm:px-10 sm:py-16 lg:px-[5%] lg:py-24 xl:py-[6.5rem]">
        <div className="w-full sm:w-[65%] lg:w-[61%]">
          <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#735c29] sm:text-xs">{text.presents}</p>
          <h2 id="grandes-chas-title" lang="pt-BR" className="mt-4 font-serif font-medium sm:mt-6">
            <span className="block text-[clamp(1.25rem,2.5vw,2.55rem)] leading-tight">Grandes Chás</span>
            <span className="mt-1 block text-[clamp(2.6rem,5.8vw,6.2rem)] italic leading-[0.95] tracking-[-0.045em] text-[#644a21]">Joias do Sri Lanka</span>
          </h2>
          <p className="mt-7 font-serif uppercase sm:mt-9">
            <span className="mb-1 block text-[clamp(1.05rem,2.1vw,2rem)] font-semibold leading-none tracking-[0.14em]">{text.premiere}</span>{" "}
            <strong className="block text-[clamp(2.2rem,5.2vw,5.25rem)] font-semibold leading-[1.05] tracking-[-0.04em]">{text.when}</strong>
          </p>
          <a
            href={launchPage}
            hrefLang="pt-BR"
            className="mt-6 inline-flex min-h-11 items-center gap-2 border border-[#967733] bg-[#c6a75e] px-3.5 py-2 font-sans text-xs font-semibold sm:gap-3 sm:px-5 sm:py-3 sm:text-sm text-[#1c2b22] transition-colors hover:bg-[#dbbe7c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground sm:mt-8"
          >
            {text.link}<span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default GrandesChasTeaser;
