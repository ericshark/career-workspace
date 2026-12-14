// Import this first in a CLI. Run without its scripts/*.sh wrapper, the CLI would otherwise take the Career
// folder to be the parent of the current folder, and write records/ and ui/.cache/ there.
import { fileURLToPath } from "node:url";

process.env.CAREER_ROOT ||= fileURLToPath(new URL("../..", import.meta.url));
