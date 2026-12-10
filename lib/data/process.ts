import type { ProcessStep } from "../types";

export const processSteps: ProcessStep[] = [
  { title: "Tanışma", description: "Sorunu ve bugün nasıl çözdüğünüzü dinlerim.", output: "Sorun özeti" },
  { title: "Kapsam", description: "Neyin yapılacağını, neyin yapılmayacağını yazılı netleştiririz.", output: "Yazılı kapsam" },
  { title: "Geliştirme", description: "Küçük parçalar halinde ilerler, çalışan hâlini düzenli gösteririm.", output: "Çalışan ara sürümler" },
  { title: "Teslim", description: "Yayına alır, nasıl kullanılacağını ve bakımını anlatırım.", output: "Yayında sistem ve kullanım notu" },
];
