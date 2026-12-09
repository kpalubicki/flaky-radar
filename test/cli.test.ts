import { expect } from "chai";
import { spawnSync } from "node:child_process";

/** Runs the CLI the way a user would and captures what it prints. */
function runCli(...args: string[]) {
  const result = spawnSync(process.execPath, ["--import", "tsx", "src/cli.ts", ...args], { encoding: "utf8" });
  return { code: result.status, stdout: result.stdout, stderr: result.stderr };
}

describe("cli", function () {
  this.timeout(20_000);

  it("prints usage for --help and exits with 0", () => {
    const { code, stdout } = runCli("--help");
    expect(code).to.equal(0);
    expect(stdout).to.include("Usage: flaky-radar");
  });

  it("prints the parsed options as JSON", () => {
    const { code, stdout } = runCli("fixtures/pytest", "--top", "3");
    expect(code).to.equal(0);
    expect(JSON.parse(stdout)).to.deep.include({ reports: ["fixtures/pytest"], top: 3 });
  });

  it("reports bad input on stderr and exits with 2", () => {
    const { code, stdout, stderr } = runCli("--top", "abc");
    expect(code).to.equal(2);
    expect(stdout).to.equal("");
    expect(stderr).to.include('flaky-radar: Invalid value for --top: "abc"');
    expect(stderr).to.include("Usage: flaky-radar");
  });
});
