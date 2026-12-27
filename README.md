<p align="center">
  <a href="https://loopback-seven.vercel.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg">
      <img src="docs/logo-light.svg" alt="loopback" width="294">
    </picture>
  </a>
</p>

<p align="center">
  An online compiler that runs in your browser, on your own CPU.<br>
  <a href="https://loopback-seven.vercel.app"><b>loopback-seven.vercel.app</b></a>
</p>

Write code, type the input, press Run. loopback compiles and runs it inside the browser tab. There is no server, no queue and no account.

Solving a contest problem? Add the sample tests and see Accepted, Wrong answer or Time limit exceeded for each one before you submit.

Nine languages: **C, C++, Java, Python, JavaScript, TypeScript, Go, Ruby and PHP.**

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/screenshot-light.png">
  <img src="docs/screenshot-dark.png" alt="loopback with a C++ solution in the editor, its input and output, and two sample tests marked Accepted.">
</picture>

## What it does

- **Run with your own input.** Type it in the Input box or load it from a file. Copy or download the output.
- **Sample tests.** Add tests by hand, paste the sample blocks from a problem page (Input and Output headings, as on Codeforces and AtCoder), or save the last run as a test with **+ Test**. Run one test or all of them.
- **Verdicts.** Accepted, Wrong answer, Time limit exceeded, Runtime error and Compile error. A wrong answer shows the first line that differs and marks the characters that differ. Trailing spaces and trailing blank lines are ignored. Leave the expected output empty to just see what the program prints.
- **Time limits**, so an endless loop can't hang the tab: 2 s for C and C++, 5 s for the rest. **Stop** ends a run early.
- **Errors in the editor.** Compile errors are marked at their line, and **Jump to line** takes you there.
- **Starter templates** with fast input and output for each language. In C and C++, `LOCAL` is defined, so `#ifdef LOCAL` debug code runs here and not on the judge.
- **Snippets with tab stops.** Built-in ones for a multi-test loop, modular power, binary search, DSU and BFS, in every language. Add your own. Type a snippet's prefix in the editor, or open the snippets panel.
- **Share links.** The language, code and tests are compressed into the link itself. No database, no accounts.
- **Scratchpad and problem timer**, with a time complexity guide.
- **Autosave.** Code (for each language), input, tests and settings stay in this browser.
- **Works offline** after you run a language once.
- **Command palette** (Ctrl + K): System, Dark or Light theme, code font size, word wrap, line numbers, editor on the left or right, and more.
- **Zen mode** hides the workbench so the editor fills the screen.
- **Phone layout** with separate Code, I/O and Tests views.

## Keyboard shortcuts

| Keys | Action |
|---|---|
| Ctrl + Enter | Run with the input |
| Ctrl + Shift + Enter | Run all sample tests |
| Ctrl + K | Command palette |
| Ctrl + B | Zen mode |

On a Mac, use ⌘ instead of Ctrl.

## Languages

| Language | Toolchain | First download |
|---|---|---|
| C, C++ | [YoWASP clang 22](https://github.com/YoWASP/clang) compiles to WebAssembly (C17, C++20, `-O2`), [`@runno/wasi`](https://github.com/taybenlor/runno) runs it | 26MB |
| Python 3.14 | [Pyodide](https://pyodide.org) | 13MB |
| Java 8 | [CheerpJ](https://cheerpj.com) with JDK 8 `javac` | 18MB + CheerpJ's runtime |
| Go | [yaegi](https://github.com/traefik/yaegi) interpreter, built for wasip1 | 8MB |
| Ruby 3.2 | [CRuby via WLR](https://github.com/vmware-labs/webassembly-language-runtimes) | 7MB |
| PHP 8.2 | [php-cgi via WLR](https://github.com/vmware-labs/webassembly-language-runtimes) | 4MB |
| JavaScript | The browser's own engine | none |
| TypeScript | Types stripped by [Sucrase](https://github.com/alangpierce/sucrase), then run like JavaScript | under 1MB |

A language's toolchain downloads the first time you run code in it, then stays cached.

Two languages read input differently:

- **JavaScript and TypeScript** have no Node. Read a line with `input()` (it returns `null` at the end) and write with `print()` or `console.log()`.
- **PHP** only has a maintained CGI build for WASI, so input is passed as a POST body and a wrapper defines `STDIN`. Read it with `fgets(STDIN)` as usual.

## How it works

loopback is a static site with no backend. Each compiler or interpreter is a WebAssembly build (or the browser's own JavaScript engine) that runs in your tab, so your code is compiled and run on your own machine.

- The site serves the toolchains itself, except Java's CheerpJ runtime, which comes from CheerpJ's CDN.
- A service worker caches each toolchain on its first run. After that, the language works offline. Java needs a connection.
- Code, input, tests and notes are kept in your browser's storage. A share link puts the language, code and tests after the `#`, which browsers do not send to the server.
- The site counts page views with [Vercel Web Analytics](https://vercel.com/docs/analytics).

To report a security problem, see [SECURITY.md](SECURITY.md).

## Limits

- **Deep recursion overflows the browser's call stack:** about 7k frames for C and C++ in Chrome (about 20k in Firefox), and under 10k in Java. A DFS over 10⁵ nodes needs an explicit stack. ([#2](https://github.com/shwetankg07/loopback/issues/2))
- **No C++ exceptions.** Code is built with `-fno-exceptions`, so `throw` doesn't compile and `vector::at` aborts. ([#20](https://github.com/shwetankg07/loopback/issues/20))
- **Java is Java 8 syntax** (no `var`, no records) ([#21](https://github.com/shwetankg07/loopback/issues/21)) and needs a connection, because CheerpJ loads its runtime from a CDN ([#22](https://github.com/shwetankg07/loopback/issues/22)). The first Java run takes about 35 s ([#3](https://github.com/shwetankg07/loopback/issues/3)).
- **Java has no Stop.** Every loop in a Java program checks the time, so a stuck program ends itself at the time limit.
- **Go is interpreted** (yaegi), so it is slower than real Go, has no cgo, and covers only part of the standard library. ([#23](https://github.com/shwetankg07/loopback/issues/23))
- **TypeScript is transpiled, not type-checked.** Type errors show up only if they break at runtime. ([#24](https://github.com/shwetankg07/loopback/issues/24))
- **Verdicts can't be trusted for contests.** Everything runs on the user's machine, so anyone can fake a pass. loopback is for checking your own work.
- **The first run of each language is heavy.** After that, everything comes from the cache.

## Development

Requirements: Node 22.18 or newer (the unit tests use Node's built-in TypeScript support). Go is needed only to rebuild the Go runtime, and a JDK only if you change `java/loopback/*.java`.

```sh
npm ci
npm run dev       # downloads the toolchains once (about 76MB, into public/vendor), then starts Vite
```

| Command | What it does |
|---|---|
| `npm run dev` / `npm run build` | Run `scripts/vendor.sh` (toolchains into `public/vendor/`, gitignored), then serve, or build `dist/` |
| `npm test` | Unit tests (`src/*.test.ts`) |
| `npx tsc --noEmit` | Type check |
| `npx playwright test` | End-to-end tests for every language: Accepted, Wrong answer, a time limit, recovery and a broken program. Add `-g "cpp:"` for one language. Needs Chromium: set `CHROMIUM_PATH` or run `npx playwright install chromium` |
| `npm run build:java` | Rebuild `public/java-harness.jar` from `java/loopback/` |
| `npm run build:go` | Rebuild the Go runtime from `go/` into `prebuilt/yaegi.wasm.gz`. That file is committed, because build machines (Vercel's included) have no Go toolchain |

```
index.html                the page
src/main.ts               editor, input and output, sample tests, verdicts, share links, autosave
src/run.ts                prepare(lang, code) → run(stdin, timeLimit): the boundary to every language
src/runners/              one module per language, most with a worker
src/judge.ts              output comparison and share-link encoding
src/samples.ts            parses pasted sample blocks
src/diagnostics.ts        turns compiler output into editor markers
src/snippets.ts           built-in snippets
java/loopback/            javac driver with the loop time check, and the run harness
go/main.go                the yaegi wrapper, compiled to wasip1
tests/                    end-to-end tests
SPIKE.md                  measurements and rejected options
```

## Deploying

`dist/` is a static folder (about 76MB, largest file 22MB). It needs no special headers and no server. No build machine needs Go, Java or a JDK, because the Go runtime and the Java harness are committed prebuilt.

- **Vercel** (where it runs): import it as a single Vite project, build command `npm run build`, output directory `dist`. Vercel's importer offers to treat `go/` as a separate Go service. Don't: there is no backend. The free Hobby plan is for non-commercial use only.
- **Cloudflare Pages**: same build command and output directory. Large toolchain files are stored gzipped and inflated in the browser, so every file stays under its 25MB limit.
- **GitHub Pages**: works under a `/loopback/` path.

Page views need Vercel Web Analytics switched on for the project in Vercel (`inject()` in `src/main.ts`).

## Why some languages aren't here

A language can work here only if its **compiler or interpreter** has been ported to WebAssembly. Compiling *to* WebAssembly isn't enough. ([#38](https://github.com/shwetankg07/loopback/issues/38))

- **Rust:** `rustc` runs a separate linker process, which WASI can't do, and wants threads. [rubrc](https://github.com/oligamiq/rubrc) proved it possible, then stalled.
- **Swift:** there is no WebAssembly build of `swiftc`. [SwiftWasm](https://swiftwasm.org/) compiles on a server.
- **Scala, Kotlin:** JVM compilers, 60–100MB and seconds per compile even natively. Java's `javac` under CheerpJ is already the slow one here.
- **Elixir:** [Popcorn](https://popcorn.swmansion.com/) runs BEAM in the browser and is worth another look, but it is prerelease and version-pinned.

## Contributing

Open issues are [here](https://github.com/shwetankg07/loopback/issues). Ones labeled [`good first issue`](https://github.com/shwetankg07/loopback/labels/good%20first%20issue) are small and self-contained. Read [CONTRIBUTING.md](CONTRIBUTING.md) before you start: comment on the issue first, one issue per pull request, and add a test. By opening a pull request, you agree to license your contribution under the AGPL-3.0.

## Credits

[YoWASP clang](https://github.com/YoWASP/clang) (Apache-2.0 with LLVM exceptions), [Pyodide](https://github.com/pyodide/pyodide) (MPL-2.0), [`@runno/wasi`](https://github.com/taybenlor/runno) (MIT), [yaegi](https://github.com/traefik/yaegi) (Apache-2.0), [WebAssembly Language Runtimes](https://github.com/vmware-labs/webassembly-language-runtimes) (Apache-2.0) for Ruby and PHP, [Sucrase](https://github.com/alangpierce/sucrase) (MIT), [CodeMirror](https://codemirror.net) (MIT), [CheerpJ](https://cheerpj.com), and OpenJDK 8's `tools.jar` (GPLv2 with Classpath Exception) via [JavaFiddle](https://github.com/leaningtech/javafiddle).

CheerpJ is free under its [Community License](https://cheerpj.com/licensing/) for personal and open-source projects and one-person companies. Business use needs a commercial license.

## License

loopback is licensed under the [GNU Affero General Public License v3.0](LICENSE). You may use, change and share it, but if you distribute a modified copy or run one as a website, you must publish its complete source under the same license.
