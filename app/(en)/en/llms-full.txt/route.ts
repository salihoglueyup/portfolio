import { getDonem } from "@/lib/bugun";
import { llmsText, plainText } from "@/lib/llms";

export async function GET() {
  return plainText(llmsText("en", true, await getDonem()));
}
