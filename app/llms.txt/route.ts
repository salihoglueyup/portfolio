import { llmsText, plainText } from "@/lib/llms";

export function GET() {
  return plainText(llmsText("tr", false));
}
