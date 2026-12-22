// The same course is built twice: for this computer, and as a page on
// claude.ai (`npm run build:claude`). Only the second one sets this.
export const IN_CLAUDE = import.meta.env?.MODE === "claude";
