import { contrast } from "./contrast.ts";

export type GradeLevel = "AAA" | "AA" | "AA large text only" | "fail";

export interface ColourGrade {
  readonly ratio: number;
  readonly level: GradeLevel;
}

export function grade(fg: string, bg: string): ColourGrade {
  const raw = contrast(fg, bg);
  const ratio = Math.round(raw * 100) / 100;
  const level: GradeLevel =
    raw >= 7 ? "AAA" : raw >= 4.5 ? "AA" : raw >= 3 ? "AA large text only" : "fail";
  return { ratio, level };
}
