import fs from "node:fs";
import { resolveExpected } from "./paths";

export const CAREER_FILE = "profile/career.md";
export const PROJECTS_FILE = "profile/projects.md";

/** career.md, then projects.md when it exists (older copies and test roots may have only career.md). */
export function joinCareerRecord(career: string, projects?: string): string {
  return projects?.trim() ? `${career.trimEnd()}\n\n${projects}` : career;
}

/** The current career record from the Career root. */
export function readCareerRecord(): string {
  const projects = resolveExpected(PROJECTS_FILE);
  return joinCareerRecord(
    fs.readFileSync(resolveExpected(CAREER_FILE), "utf8"),
    fs.existsSync(projects) ? fs.readFileSync(projects, "utf8") : undefined,
  );
}
