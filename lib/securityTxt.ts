import { profile } from "./data/profile";

const VALID_DAYS = 180;

/** RFC 9116: süresi geçen dosya geçersiz sayılır. Tarih bu yüzden dosyada durmaz, sayfa yenilendikçe ileri gider. */
export const securityTxt = (now: Date) => `# Bu sitede bir güvenlik açığı bulduysan bana yaz, teşekkür ederim.
# Found a security issue on this site? Please write to me. Thank you.
Contact: mailto:${profile.email}
Expires: ${new Date(now.getTime() + VALID_DAYS * 86_400_000).toISOString().slice(0, 10)}T00:00:00.000Z
Preferred-Languages: tr, en
Canonical: ${profile.siteUrl}/.well-known/security.txt
`;
