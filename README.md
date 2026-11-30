[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/oy-builds/tech-roast-one-line-01/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/oy-builds/tech-roast-one-line-01/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)

# One-Line Tech Roast

A single-line roast of AI assistants, for the make.fun bounty
[u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54).
The program writes one short line to `<outputDir>/entry.txt`:

> My AI assistant remembers my whole life, except why I opened this app.

The joke lands on the technology, never on a person: an assistant with total
recall of everything you've ever typed, that still can't remember the one
thing you opened it for.

## Run

```sh
node main.ts <outputDir>   # output dir defaults to the current directory
```

Requires Node 22 or later. No dependencies, fully deterministic — two runs
produce byte-identical output.
