#!/usr/bin/env node
// Entry point. Keep it thin: read process.argv, call the library, print, set the exit code.
//
// TODO (day 01):
// 1. Call parseArgs with the user's arguments (process.argv without the first two entries).
// 2. If `help` is set: print USAGE to stdout, exit code 0.
// 3. Otherwise print the options as pretty JSON (JSON.stringify with 2-space indent). Real output comes later.
// 4. If parseArgs throws: print "flaky-radar: <message>" and USAGE to stderr, exit code 2.
//    Hint: in `catch (err)` the type of err is `unknown`. Check `err instanceof Error` before reading err.message.
//    Set `process.exitCode` instead of calling process.exit(), so pending output gets flushed.
