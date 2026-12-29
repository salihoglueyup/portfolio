/**
 * İş `ms` içinde bitmezse beklemeyi bırakır, null döner. Dış siteye giden istekler `AbortSignal.timeout`a ek olarak bunu kullanır:
 * GitHub yavaşken derlemede sinyal tek başına yetmedi, sayfa üretimi zaman aşımına uğrayıp bütün derlemeyi düşürdü.
 */
export function sureli<T>(work: Promise<T>, ms: number): Promise<T | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<null>((resolve) => {
    timer = setTimeout(resolve, ms, null);
  });
  return Promise.race([work, late]).finally(() => clearTimeout(timer));
}
