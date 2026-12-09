export type CliOptions = {
  /** Paths to JUnit XML files or directories that contain them. */
  reports: string[];
  /** A test needs at least this many runs before it can be called flaky. */
  minRuns: number;
  /** How many of the slowest tests to show. */
  top: number;
  help: boolean;
};

export const DEFAULT_OPTIONS: CliOptions = {
  reports: [],
  minRuns: 2,
  top: 10,
  help: false,
};

export const USAGE = `Usage: flaky-radar <report.xml | dir>... [options]

Options:
  --min-runs <n>  runs a test needs before it can be called flaky (default: ${DEFAULT_OPTIONS.minRuns})
  --top <n>       number of slowest tests to show (default: ${DEFAULT_OPTIONS.top})
  -h, --help      show this help`;

/**
 * Turns command-line arguments (without `node` and the script path) into options.
 * Throws an Error with a readable message on bad input.
 */
export function parseArgs(argv: string[]): CliOptions {
  throw new Error("TODO");
}
