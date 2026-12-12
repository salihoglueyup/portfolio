// CyberGuard yazısındaki demo: veri bölme sırasının sızıntıya etkisini sayar. Model eğitilmez.

export type SplitMethod = "windowsFirst" | "splitFirst";

export interface LeakInput {
  records: number;
  window: number;
  /** 0–1 arası test oranı */
  testRatio: number;
  method: SplitMethod;
  seed?: number;
}

export interface LeakResult {
  /** Pencereler sırayla; true = test */
  isTest: boolean[];
  /** Eğitimde görülmüş en az bir kayıt içeren test pencerelerinin oranı */
  leakedWindows: number;
  /** Test pencerelerindeki kayıtlardan eğitimde de bulunanların oranı */
  sharedRecords: number;
  /** En az bir yanındaki pencere eğitimde olan test pencerelerinin oranı */
  trainNeighbour: number;
}

/** Sabit tohumlu rastgele sayı: aynı ayarlar hep aynı sonucu verir. */
function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function simulateLeak({ records, window, testRatio, method, seed = 42 }: LeakInput): LeakResult {
  if (method === "splitFirst") {
    // Önce kayıtlar bölünür, pencereler her parçanın kendi içinde çıkarılır.
    const cut = Math.round(records * (1 - testRatio));
    const train = Math.max(0, cut - window + 1);
    const test = Math.max(0, records - cut - window + 1);
    return {
      isTest: [...Array(train).fill(false), ...Array(test).fill(true)],
      leakedWindows: 0,
      sharedRecords: 0,
      trainNeighbour: 0,
    };
  }

  // Önce örtüşen pencereler, sonra pencerelerin rastgele bölünmesi.
  const count = records - window + 1;
  const order = Array.from({ length: count }, (_, i) => i);
  const rand = random(seed);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const isTest = new Array<boolean>(count).fill(false);
  for (let i = 0; i < Math.round(count * testRatio); i++) isTest[order[i]] = true;

  // Hangi kayıtlar en az bir eğitim penceresinde var
  const diff = new Array<number>(records + 1).fill(0);
  isTest.forEach((test, start) => {
    if (!test) {
      diff[start]++;
      diff[start + window]--;
    }
  });
  const inTrain: boolean[] = [];
  for (let r = 0, run = 0; r < records; r++) inTrain.push((run += diff[r]) > 0);

  let tests = 0;
  let leaked = 0;
  let neighbour = 0;
  const testRecords = new Set<number>();
  isTest.forEach((test, start) => {
    if (!test) return;
    tests++;
    let hit = false;
    for (let r = start; r < start + window; r++) {
      testRecords.add(r);
      if (inTrain[r]) hit = true;
    }
    if (hit) leaked++;
    if ((start > 0 && !isTest[start - 1]) || (start < count - 1 && !isTest[start + 1])) neighbour++;
  });
  const shared = [...testRecords].filter((r) => inTrain[r]).length;

  return {
    isTest,
    leakedWindows: tests ? leaked / tests : 0,
    sharedRecords: testRecords.size ? shared / testRecords.size : 0,
    trainNeighbour: tests ? neighbour / tests : 0,
  };
}
