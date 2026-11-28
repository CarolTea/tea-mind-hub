import { describe, expect, it } from "vitest";
import { commercialArchitecture, type Lang } from "@/lib/translations";
import { programsTranslations } from "@/lib/programs-translations";

describe("Commercial Architecture program", () => {
  it("has seven meetings", () => {
    expect(commercialArchitecture.sessionCount).toBe(7);
  });

  it.each<Lang>(["pt", "en", "es"])("uses the supplied checkout in %s", (lang) => {
    const program = programsTranslations[lang].categories
      .flatMap((category) => category.programs)
      .find((item) => item.id === "arquitetura-comercial");
    expect(program?.hotmartUrl).toBe("https://pay.hotmart.com/B105617797K?off=2wqjdi9b");
  });

  it.each<Lang>(["pt", "en", "es"])("has no syllabus link in %s", (lang) => {
    const program = programsTranslations[lang].categories
      .flatMap((category) => category.programs)
      .find((item) => item.id === "arquitetura-comercial");
    expect(program).toBeDefined();
    expect(program?.contentUrls ?? []).toHaveLength(0);
  });
});