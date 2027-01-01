# Instructions for coding agents

DSLab visualizes data structures. A C++17 engine runs the algorithms and records every step.
It is compiled to WebAssembly and drawn by a React and TypeScript page. There is no server.

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. This file adds what an agent needs.

## Before you change anything

1. Read the issue. If there is none, or it asks for a plan first, stop and tell the person
   you are working for.
2. Read the document for the area you will touch:

| Area | Read |
| --- | --- |
| Any engine change | [docs/engineering-rules.md](docs/engineering-rules.md), [docs/operation-contract.md](docs/operation-contract.md) |
| How the parts connect | [docs/architecture.md](docs/architecture.md) |
| AVL, red-black | [docs/avl.md](docs/avl.md), [docs/red-black.md](docs/red-black.md) |
| Deque, doubly linked and circular lists, heaps, splay tree, hash table | [docs/new-structures.md](docs/new-structures.md) |
| Playback, undo, export | [docs/trace-playback.md](docs/trace-playback.md) |
| Setup, commands, failures | [docs/development.md](docs/development.md) |

## Commands

```bash
npm ci                    # install web dependencies
npm run test:cpp          # native build and C++ tests (under a minute)
npm run build             # WebAssembly engine, type check, production site
npm run test:e2e          # build, then every browser test (a few minutes)
npm run dev               # development server at http://localhost:5173/dslab/
```

- WebAssembly builds need Emscripten at exactly the version in `.emsdk-version`, found
  through `EMSDK` or an `em++` on the `PATH`.
- Run one browser test against an existing build with
  `npx playwright test -g "part of the test name"`. Run `npm run build` first: the tests use
  `dist/`, not your sources.
- `DSLAB_CHROMIUM=/path/to/chromium` uses a browser that is already installed.
- Do not run `npm run test:cpp:asan` unless asked: it takes about 25 minutes.

## Where things are

| Path | Contents |
| --- | --- |
| `engine/src/`, `engine/include/dslab/` | the algorithms, one file per structure; `Catalog.cpp` holds the pseudocode |
| `engine/src/json/Protocol.cpp` | the only JSON code |
| `engine/tests/` | C++ tests, golden files and import fixtures |
| `web/src/panels/` | one page per structure: controls, examples, drawing |
| `web/src/playback/`, `layout/`, `render/`, `ui/` | player, positions, SVG, shared interface |
| `web/e2e/` | browser tests; `support.ts` compares the screen with the engine's frames |

## Rules

- Never implement or correct an algorithm in TypeScript.
- Never replace a teaching structure with a standard container.
- Record frames inside the running algorithm. Every frame has one explanation of at most 140
  characters and a step ID that exists in `Catalog.cpp`.
- Identify nodes by ID, never by value.
- `docs/operation-contract.md` is the specification. If you change a request, response, error
  or limit, change that document in the same commit.
- `ChainSvg.tsx`, `TreeSvg.tsx`, `SearchTreePanel.tsx` and `HeapPanel.tsx` serve several
  structures. Check all of them after a change.
- Do not mention C++ in text visible on the site. A test checks this.
- Turn off new motion under `prefers-reduced-motion`.
- Do not edit or commit generated files: `web/src/generated/`, `dist/`, `build/`.
- Do not edit `engine/third_party/`, and do not add a dependency without asking.
- Never weaken, skip or delete a test to make it pass.
- Do not write the number of tests in the documentation: it goes out of date.

## Before you say it is done

- Run the tests for what you changed, and report the real output. If you could not run
  something, say exactly what and why.
- Check that a new test fails without your change.
- Look at the page at desktop width and at 390 px if it changed.
- Review your own diff: one issue, no unrelated edits, no generated files, no secrets.
- Remind the person you are working for to say in the pull request that AI was used.
