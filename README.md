# flaky-radar

Find flaky and slow tests in JUnit XML reports from many CI runs.

A flaky test passes on one run and fails on the next with no code change. A few of those and people start
re-running pipelines until they go green, and nobody trusts a red build anymore. flaky-radar reads the JUnit XML
that pytest, Mocha and Jest already write, compares the runs and sorts the failures into two groups: tests that
are flaky and tests that are just broken. It also lists the slowest ones.

> Status: early work in progress. Nothing usable yet.

## Planned usage

```sh
npx flaky-radar reports/ --min-runs 3 --top 10
```

- `--min-runs <n>`: runs a test needs before it can be called flaky (default 2)
- `--top <n>`: number of slowest tests to show (default 10)

Output will be a table in the terminal, plus a Markdown report you can paste into a pull request comment.

## Roadmap

- [ ] command-line options
- [ ] load JUnit XML files and directories in parallel
- [ ] detect flaky and broken tests, rank slow ones
- [ ] terminal table and Markdown report
- [ ] GitHub Actions example
- [ ] publish to npm
- [ ] VS Code extension (junit-lens) on the same core

## Development

```sh
npm install
npm test          # mocha + chai
npm run typecheck
npm run lint
npm start -- --help
```

`fixtures/` holds reports from three CI runs of a small pytest suite. One test there is flaky, one always fails.

## License

MIT
