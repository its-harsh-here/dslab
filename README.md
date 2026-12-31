# <img src="web/public/favicon.svg" width="36" height="36" alt=""> DSLab

**Watch data structures work, one step at a time.** DSLab is a free, open-source visualizer
for 14 classic data structures. It runs in your browser, with nothing to install and no
account.

[![Test and deploy](https://github.com/its-harsh-here/dslab/actions/workflows/deploy.yml/badge.svg)](https://github.com/its-harsh-here/dslab/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Contributions welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](CONTRIBUTING.md)

### [Open DSLab](https://its-harsh-here.github.io/dslab/) · [User guide](docs/user-guide.md) · [Contribute](CONTRIBUTING.md)

![An AVL tree rebalancing after an insert: each step shows the tree, a one-sentence explanation and the current line of pseudocode](docs/images/demo.gif)

## Why DSLab

DSLab does not animate an imitation of an algorithm. Every step is recorded **inside the
real algorithm while it runs**. The structures are written in C++, compiled to WebAssembly,
and only drawn by the web page, so what you see is what the code did.

## Features

- **Every step explained:** the drawing, a one-sentence explanation, the current line of
  pseudocode, and the comparisons, link changes and rotations so far.
- **Full control:** play, pause, step back and forward, scrub, replay, and choose the speed.
- **Ready-made examples:** presets for all four AVL rotation cases, every red-black fix-up
  case, hash collisions, heap sort and more, plus your own values or a seeded random set.
- **Undo, redo, export and import** of any structure.
- **Accessible:** complete keyboard control, explanations announced to screen readers, a
  text view of every step, dark mode, reduced motion and a phone layout.

| Overview | Red-black insert, dark mode |
| --- | --- |
| ![The overview page with one animated card per structure](docs/images/overview.webp) | ![A red-black tree paused on insert case 1, with the pseudocode line and explanation](docs/images/red-black.webp) |

## Structures

| Group | Structures |
| --- | --- |
| Linear | [Stack](https://its-harsh-here.github.io/dslab/#stack) · [Queue](https://its-harsh-here.github.io/dslab/#queue) · [Deque](https://its-harsh-here.github.io/dslab/#deque) · [Linked list](https://its-harsh-here.github.io/dslab/#list) · [Doubly linked list](https://its-harsh-here.github.io/dslab/#doublyList) · [Circular list](https://its-harsh-here.github.io/dslab/#circularList) |
| Trees | [Binary tree](https://its-harsh-here.github.io/dslab/#binaryTree) · [Binary search tree](https://its-harsh-here.github.io/dslab/#bst) · [AVL tree](https://its-harsh-here.github.io/dslab/#avl) · [Red-black tree](https://its-harsh-here.github.io/dslab/#redBlack) · [Splay tree](https://its-harsh-here.github.io/dslab/#splay) |
| Heaps and hashing | [Min-heap](https://its-harsh-here.github.io/dslab/#minHeap) · [Max-heap](https://its-harsh-here.github.io/dslab/#maxHeap) · [Hash table](https://its-harsh-here.github.io/dslab/#hashTable) |

The [user guide](docs/user-guide.md) lists every operation, its cost and what you will see.

## How it works

```
 React + TypeScript  ── request (JSON) ──▶  C++17 engine (WebAssembly)
 input, playback,                           runs the real algorithm and
 layout, SVG         ◀── every step ──────  records a frame at each step
```

There is no server. The engine owns the data and makes every decision; the page collects
input, lays out the recorded steps and plays them back. Read more in
[docs/architecture.md](docs/architecture.md).

**Built with** C++17, Emscripten, React 19, TypeScript and Vite, and tested with doctest
and Playwright.

## Run it locally

You need Node.js 22.12 or newer, CMake 3.20 or newer, Ninja, Python 3 and the
[Emscripten SDK](https://github.com/emscripten-core/emsdk) at the version in
[`.emsdk-version`](.emsdk-version). [docs/development.md](docs/development.md) explains how
to install them.

```bash
git clone https://github.com/its-harsh-here/dslab.git
cd dslab
npm ci
export EMSDK=$HOME/tools/emsdk   # wherever you installed emsdk
npm run dev
```

Then open http://localhost:5173/dslab/.

## How it is tested

- Native C++ tests check each structure with an independent checker after every operation,
  and compare thousands of seeded random operations with the standard library.
- Browser tests compare what is drawn with the engine's own frames, step by step, for all
  14 structures.
- The native and WebAssembly builds must give identical answers to the same requests.
- Every pull request runs both suites, and the site deploys only when its tests pass.

## Contributing

Contributions of every size are welcome, and many need no build at all. Start with
[CONTRIBUTING.md](CONTRIBUTING.md), then pick a
[good first issue](https://github.com/its-harsh-here/dslab/issues?q=is%3Aopen+label%3A%22good+first+issue%22).
Coding agents should also read [AGENTS.md](AGENTS.md).

Thank you to [everyone who has contributed](https://github.com/its-harsh-here/dslab/graphs/contributors).

## Documentation

| Document | For |
| --- | --- |
| [User guide](docs/user-guide.md) | using DSLab: operations, playback, examples, shortcuts |
| [Development guide](docs/development.md) | setup, commands, tests, deployment, troubleshooting |
| [Architecture](docs/architecture.md) | how the parts fit together |
| [All documents](docs/README.md) | the engine contract, algorithm designs, complexity, memory |

## Privacy

The deployed site uses Google Tag Manager to count page views. The app never adds your
structures, values or operations to it, and it is not loaded when you run DSLab locally.

## License

[MIT](LICENSE)
