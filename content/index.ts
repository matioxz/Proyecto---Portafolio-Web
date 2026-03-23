import { enContent } from "./en";
import { esContent } from "./es";
import type { Language, LocaleContent } from "./schema";

export const localeMap: Record<Language, LocaleContent> = {
  es: esContent,
  en: enContent
};

export const projectLinks = {
  linkedin: "https://www.linkedin.com/in/matias-almeida-ab30b71a7/",
  github: "https://github.com/matioxz",
  email: "https://mail.google.com/mail/?view=cm&fs=1&to=maty.culp@gmail.com",
  whatsapp: "https://wa.me/5492216681201",
  cvEs: "/curriculum-matias-almeida-tester-qa-ssr.pdf",
  cvEn: "/curriculum-matias-almeida-tester-qa-ssr.pdf"
};
