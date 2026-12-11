import type { Finding } from "./audit.ts";

export function imageFindings(doc: Document): Finding[] {
  return [...doc.querySelectorAll<HTMLImageElement>("img:not([alt])")].map(
    (img) => ({
      rule: "alt",
      message: `${img.outerHTML} has no alt`,
    }),
  );
}
