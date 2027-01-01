# Development guide

How to set up, run, test and deploy DSLab. For how to propose a change, see
[CONTRIBUTING.md](../CONTRIBUTING.md).

- [Setup](#setup)
- [Build and run](#build-and-run)
- [Tests](#tests)
- [Continuous integration and deployment](#continuous-integration-and-deployment)
- [Project layout](#project-layout)
- [Common changes](#common-changes)
- [Troubleshooting](#troubleshooting)
- [Known limitations](#known-limitations)

## Setup

Developed on Ubuntu 24.04 under WSL 2 (ARM64) and tested on GitHub's `ubuntu-latest` (x64).
Contributors have also built it on macOS and Windows. The commands below are for Linux and
macOS; on Windows, WSL is the simplest choice.

| Tool | Version | Needed for |
| --- | --- | --- |
| Node.js | 22.12 or newer (24 in CI) | the page and the browser tests |
| CMake | 3.20 or newer | both builds of the engine |
| Ninja, Python 3, git | any recent version | CMake and emsdk |
| Emscripten (emsdk) | **exactly the version in [`.emsdk-version`](../.emsdk-version)** | compiling the engine to WebAssembly |
| g++ or clang++ | C++17 support | the C++ tests, and one browser test file that compares both builds |

On Ubuntu, this installs the system packages, nvm with Node 24, and Playwright's Chromium.
Run it as yourself; it asks for `sudo` only where needed:

```bash
bash scripts/setup-system.sh
```

Get the code, and from its folder install the web dependencies:

```bash
git clone https://github.com/its-harsh-here/dslab.git
cd dslab
npm ci
```

Install the pinned Emscripten version. Any folder works for emsdk; this uses
`~/tools/emsdk`:

```bash
git clone https://github.com/emscripten-core/emsdk.git ~/tools/emsdk
~/tools/emsdk/emsdk install "$(cat .emsdk-version)"
~/tools/emsdk/emsdk activate "$(cat .emsdk-version)"
```

Tell the build where it is, in every new shell or in your shell's profile:

```bash
export EMSDK=$HOME/tools/emsdk
```

For the browser tests, install Playwright's own Chromium:

```bash
npx playwright install --no-shell chromium
```

`bash scripts/check-env.sh` checks the whole toolchain. It was written for the main
development machine, so on other systems its **Ubuntu**, **WSL** and **nvm** lines can say
FAIL although everything works.

## Build and run

| Command | What it does | Output |
| --- | --- | --- |
| `npm run dev` | builds the engine, then starts the development server at http://localhost:5173/dslab/ | |
| `npm run build:wasm` | compiles the engine to WebAssembly and copies it next to the web sources | `build/wasm/`, `web/src/generated/` |
| `npm run build` | the engine, a TypeScript check, then the production site | `dist/` |
| `npm run preview` | serves `dist/` at http://localhost:4173/dslab/, as GitHub Pages does | |

The development server reloads when you edit the page. After editing C++, run
`npm run build:wasm` again.

The site lives under `/dslab/` everywhere (`base` in `vite.config.ts`), so local addresses
match the deployed ones.

## Tests

| Command | What it runs | Time |
| --- | --- | --- |
| `npm run test:cpp` | the native build and the C++ tests | under a minute |
| `npm run test:e2e` | a production build, then every browser test | a few minutes |
| `npm run test:e2e:smoke` | only the tests tagged `@smoke`, against the existing `dist/` | under a minute |
| `npm run test:cpp:asan` | the C++ tests with memory and undefined-behaviour checks | about 25 minutes |

To run one browser test, build once and then filter by name:

```bash
npm run build
npx playwright test -g "part of the test name"
```

The browser tests use Playwright's bundled Chromium. To use another Chromium, set
`DSLAB_CHROMIUM` to its path.

### What the tests check

After **every** operation, the C++ tests check:

- the structure, with an independent checker: chain and tree shape, parent links, search
  order, AVL heights and balances, the red-black properties;
- the frames: the first is `begin`, the last is `done` or `reject`, every step ID is in the
  pseudocode catalog, and a rejected operation changes nothing;
- that the response matches the engine's real state.

Long seeded random sequences are compared with standard library containers, and golden files
pin exact responses.

The browser tests compare the screen with the engine's frames: nodes, values, colors, edges,
highlights, pointers, explanation and pseudocode line. They also cover playback, the
keyboard, examples, undo, import and export, reduced motion and the phone layout. Any
console error fails a test. `parity.spec.ts` sends thousands of requests to the native and
WebAssembly builds and expects identical answers.

[architecture.md](architecture.md#7-testing-architecture) lists every layer.

## Continuous integration and deployment

| Workflow | When | What |
| --- | --- | --- |
| [`test.yml`](../.github/workflows/test.yml) | every pull request to `main` | the C++ tests and every browser test; it never deploys |
| [`deploy.yml`](../.github/workflows/deploy.yml) | every push to `main`, or by hand | the C++ tests, the build and the smoke tests, then GitHub Pages |

If a browser test fails on a pull request, its traces are attached to the run as
`failed-browser-tests` for 7 days. Open one with `npx playwright show-trace`.

### Deploying a fork

1. In **Settings → Pages**, set **Source** to **GitHub Actions**.
2. If the repository is not called `dslab`, change `base` in `vite.config.ts`, and `baseURL`
   and the server `url` in `playwright.config.ts`, to `/<name>/`. Some browser tests also
   expect the `/dslab/` path.
3. Remove the Google Tag Manager script from `web/index.html`, or use your own container.
4. Push to `main`, or run **Test and deploy** from the **Actions** tab.

## Project layout

```
dslab/
├── engine/                C++17 engine
│   ├── include/dslab/     headers
│   ├── src/               one file per structure, plus Engine, History, Validate, Catalog
│   │   └── json/          Protocol.cpp: the only JSON code
│   ├── bindings/          the class that JavaScript calls
│   ├── tests/             C++ tests, golden files, import fixtures
│   ├── tools/             dslab_cli: a native command runner for the tests
│   └── third_party/       nlohmann/json and doctest (pinned copies)
├── web/
│   ├── index.html, public/
│   ├── src/
│   │   ├── engine/        loads the WebAssembly file, sends requests
│   │   ├── panels/        one page per structure
│   │   ├── playback/      player, speed, batches
│   │   ├── layout/        a position for every node
│   │   ├── render/        SVG drawings
│   │   └── ui/            shared interface
│   └── e2e/               browser tests
├── scripts/               build and setup scripts
├── docs/                  these documents
└── .github/               workflows and templates
```

`web/src/generated/`, `dist/` and `build/` are build output. Never edit or commit them.

## Common changes

| To change | Edit |
| --- | --- |
| an explanation or a step | the structure's file in `engine/src/` |
| pseudocode | `engine/src/Catalog.cpp`; step IDs must match the ones the algorithm records |
| the examples of a structure | its file in `web/src/panels/`, then the table in [user-guide.md](user-guide.md) |
| colors, spacing, motion | `web/src/styles.css`; check both themes and reduced motion |
| keyboard shortcuts | `web/src/ui/useKeyboardShortcuts.ts`, then the table in [user-guide.md](user-guide.md) |
| a request, response, error or limit | [operation-contract.md](operation-contract.md) first, then the engine and `web/src/engine/protocol.ts` |

## Troubleshooting

- **`build:wasm failed: Emscripten was not found`**: set `EMSDK`, as in [Setup](#setup).
- **`em++ is version X, but .emsdk-version pins Y`**: install and activate the pinned version
  with the two `emsdk` commands in [Setup](#setup).
- **The page says "DSLab could not start"**: open **Technical details**. In development, run
  `npm run build:wasm`. For a deployment, rebuild and upload all of `dist/`.
- **A browser test does not see your change**: the tests use `dist/`. Run `npm run build`.
- **Playwright cannot find its browser**: run `npx playwright install --no-shell chromium`.
- **Port 4173 is in use**: stop the other `npm run preview`.

## Known limitations

- Automated browser tests run only in Chromium, although the build targets Chrome and Edge
  111+, Firefox 114+ and Safari 16.4+.
- An unexpected C++ exception is reported as `INTERNAL_ERROR`, but the structure is not rolled
  back. No such case is known.
- Traversing a full 200-node tree produces about 6 MB of JSON. It works, but has not been
  measured on slow devices.
- There has been no formal accessibility audit.

Limits that users meet are in the [user guide](user-guide.md#limits).
