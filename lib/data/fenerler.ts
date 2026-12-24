// Projelerin ve hizmetlerin kâğıt fenerleri (public/sahne/v1). Her proje ile her hizmetin bir feneri olmalı: lib/fenerler.test.ts.
export const fener = (slug: string) => `/sahne/v1/fener-${slug}.webp`;
export const hizmetFeneri = (id: string) => fener(`hizmet-${id}`);
