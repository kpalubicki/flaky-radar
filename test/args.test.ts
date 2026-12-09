import { expect } from "chai";
import { DEFAULT_OPTIONS, parseArgs } from "../src/args.js";

describe("parseArgs", () => {
  it("returns the defaults for no arguments", () => {
    expect(parseArgs([])).to.deep.equal(DEFAULT_OPTIONS);
  });

  it("collects positional arguments as report paths", () => {
    expect(parseArgs(["run-1.xml", "reports/"]).reports).to.deep.equal(["run-1.xml", "reports/"]);
  });

  it("reads --min-runs and --top as numbers", () => {
    const options = parseArgs(["--min-runs", "3", "a.xml", "--top", "5"]);
    expect(options).to.deep.equal({ ...DEFAULT_OPTIONS, reports: ["a.xml"], minRuns: 3, top: 5 });
  });

  it("recognises --help and -h", () => {
    expect(parseArgs(["--help"]).help).to.equal(true);
    expect(parseArgs(["-h"]).help).to.equal(true);
  });

  it("does not modify the defaults object", () => {
    parseArgs(["a.xml", "--top", "1"]);
    expect(DEFAULT_OPTIONS).to.deep.equal({ reports: [], minRuns: 2, top: 10, help: false });
  });

  it("rejects values that are not positive whole numbers", () => {
    expect(() => parseArgs(["--top", "abc"])).to.throw('Invalid value for --top: "abc"');
    expect(() => parseArgs(["--top", "0"])).to.throw('Invalid value for --top: "0"');
    expect(() => parseArgs(["--min-runs", "2.5"])).to.throw('Invalid value for --min-runs: "2.5"');
  });

  it("rejects a flag without a value", () => {
    expect(() => parseArgs(["a.xml", "--top"])).to.throw("Missing value for --top");
  });

  it("rejects unknown options", () => {
    expect(() => parseArgs(["--verbose"])).to.throw("Unknown option: --verbose");
  });
});
