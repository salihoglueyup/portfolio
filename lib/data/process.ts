import type { Locale } from "../i18n";
import type { ProcessStep } from "../types";

const tr: ProcessStep[] = [
  { title: "Tanışma", description: "Sorunu ve bugün nasıl çözdüğünüzü dinlerim.", output: "Sorun özeti" },
  { title: "Kapsam", description: "Neyin yapılacağını, neyin yapılmayacağını yazılı netleştiririz.", output: "Yazılı kapsam" },
  { title: "Geliştirme", description: "Küçük parçalar halinde ilerler, çalışan hâlini düzenli gösteririm.", output: "Çalışan ara sürümler" },
  { title: "Teslim", description: "Yayına alır, nasıl kullanılacağını ve bakımını anlatırım.", output: "Yayında sistem ve kullanım notu" },
];

const en: ProcessStep[] = [
  { title: "Introduction", description: "I listen to the problem and how you handle it today.", output: "A problem summary" },
  { title: "Scope", description: "We write down what will and will not be done.", output: "A written scope" },
  { title: "Build", description: "I work in small pieces and show you the working version regularly.", output: "Working interim versions" },
  { title: "Handover", description: "I deploy it and explain how to use and maintain it.", output: "A live system and usage notes" },
];

export const processByLocale: Record<Locale, ProcessStep[]> = { tr, en };
export const processSteps = tr;
