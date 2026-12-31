import { cacheLife } from "next/cache";
import { plainText } from "@/lib/llms";
import { securityTxt } from "@/lib/securityTxt";

async function text() {
  "use cache";
  cacheLife("weeks");
  return securityTxt(new Date());
}

export async function GET() {
  return plainText(await text());
}
