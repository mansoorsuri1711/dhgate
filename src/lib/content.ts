import { readFileSync } from "fs";
import { join } from "path";

const CONTENT_DIR = join(process.cwd(), "src/content");

/** Read a markdown content file from src/content */
export function getMarkdown(slug: string): string {
  return readFileSync(join(CONTENT_DIR, `${slug}.md`), "utf8");
}

/** Strip a leading H1 so the page can render its own title */
export function stripLeadingH1(markdown: string): string {
  return markdown.replace(/^#\s+\*?\*?[^\n]+\*?\*?\s*\n+/, "");
}

function plainText(value: string): string {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Pull visible FAQ pairs from a markdown article for FAQPage schema */
export function extractFaqs(markdown: string): { q: string; a: string }[] {
  const faqBlock = markdown.split(/^## FAQs\s*$/m)[1];
  if (!faqBlock) return [];
  const section = faqBlock.split(/^## /m)[0] ?? "";
  const faqs: { q: string; a: string }[] = [];
  const pattern = /^### (.+)\n+([\s\S]*?)(?=^### |\s*$)/gm;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(section))) {
    const q = plainText(match[1]);
    const a = plainText(match[2]);
    if (q && a) faqs.push({ q, a });
  }
  return faqs;
}
