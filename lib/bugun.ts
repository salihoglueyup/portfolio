import { cacheLife } from "next/cache";
import { donemOf, type Donem } from "./donem";

/** Bugünün dönemi. Günde bir yenilenir; bunu kullanan sayfa da günde bir yeniden üretilir. */
export async function getDonem(): Promise<Donem> {
  "use cache";
  cacheLife("days");
  return donemOf(new Date());
}
