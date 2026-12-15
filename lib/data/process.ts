import type { Locale } from "../i18n";
import type { ProcessStep } from "../types";

const tr: ProcessStep[] = [
  { title: "Tanışma", description: "Önce dinlerim: dert ne, bugün nasıl idare ediyorsun?", output: "Sorun özeti" },
  { title: "Kapsam", description: "Ne yapacağımızı, ne yapmayacağımızı yazıya dökeriz.", output: "Yazılı kapsam" },
  { title: "Geliştirme", description: "Küçük adımlarla ilerlerim, çalışan hâlini düzenli olarak gösteririm.", output: "Çalışan ara sürümler" },
  { title: "Teslim", description: "Yayına alırım, nasıl kullanacağını ve bakımını nasıl yapacağını anlatırım.", output: "Yayında sistem ve kullanım notu" },
];

const en: ProcessStep[] = [
  { title: "Introduction", description: "I listen to the problem and how you handle it today.", output: "A problem summary" },
  { title: "Scope", description: "We write down what will and will not be done.", output: "A written scope" },
  { title: "Build", description: "I work in small pieces and show you the working version regularly.", output: "Working interim versions" },
  { title: "Handover", description: "I deploy it and explain how to use and maintain it.", output: "A live system and usage notes" },
];

export const processByLocale: Record<Locale, ProcessStep[]> = { tr, en };
export const processSteps = tr;
