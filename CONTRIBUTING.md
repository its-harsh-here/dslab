# Contributing to DSLab

Thank you for helping! Bug reports, ideas, documentation, tests and code are all welcome.
By taking part you agree to follow the [code of conduct](CODE_OF_CONDUCT.md).

## Find something to do

- [Good first issues](https://github.com/its-harsh-here/dslab/issues?q=is%3Aopen+label%3A%22good+first+issue%22)
  are small and say where to look.
- [Help wanted](https://github.com/its-harsh-here/dslab/issues?q=is%3Aopen+label%3A%22help+wanted%22)
  issues are larger. Comment with your plan before writing much code.
- Found a bug or have an idea? [Open an issue](https://github.com/its-harsh-here/dslab/issues/new/choose)
  first, so nobody spends time on something that does not fit.

**Comment on the issue before you start.** It will be assigned to you, so two people do not
do the same work.

## What needs a build

| Change | What you need |
| --- | --- |
| Documentation | nothing: edit on GitHub |
| Page and styles | Node.js, CMake, Ninja, Python 3 and Emscripten |
| Engine, or running every test | the same, plus a C++17 compiler |

[docs/development.md](docs/development.md) has the full setup and every command.

## Make the change

1. Fork the repository and create a branch from `main`.
2. Keep to **one issue per pull request**, and leave unrelated code as it is.
3. Follow the rules below. The complete list is in
   [docs/engineering-rules.md](docs/engineering-rules.md).
4. Add or update a test when behaviour changes. A good test fails without your change.
5. Update the documentation if you changed what it describes.

### The rules that matter most

- **Algorithms live in C++.** TypeScript only draws, plays back and collects input. It never
  decides a result.
- **Steps are recorded inside the running algorithm**, never reconstructed afterwards.
- **We write the data structures ourselves.** Do not replace them with `std::stack`,
  `std::map` and so on. Standard containers are fine in tests and for bookkeeping.
- **A rejected operation changes nothing.**
- **Keep it simple enough for a student to follow.** Clear beats clever.
- **The site's visible text does not mention C++.** Documentation and comments may.
- **Motion is welcome**, but it must stop when the system asks for reduced motion.
- **Ask before adding a dependency.**

## Test it

| You changed | Run |
| --- | --- |
| Documentation only | check that the links work |
| The page | `npm run test:e2e` |
| The engine | `npm run test:cpp`, then `npm run test:e2e` |

If you cannot run something, say so in the pull request. That is fine: GitHub runs the C++
tests and the whole browser suite on every pull request. A maintainer may need to approve
the run if it is your first contribution.

Never weaken, skip or delete a test to make it pass. If a test looks wrong, explain why in
the pull request.

## Open the pull request

- Say what changed and why, and link the issue with `Closes #123`.
- List what you tested, and what you could not test.
- Add before and after pictures if the page looks different.

A maintainer reviews it, may ask for changes, and merges it once the checks pass. Merging
to `main` deploys the site.

## Using AI tools

AI tools are welcome. You are responsible for the result, so understand the change, run the
tests yourself where you can, and say in the pull request that you used AI. Instructions for
coding agents are in [AGENTS.md](AGENTS.md).

## Questions and security

Ask in the issue you are working on. Please report security problems privately, as described
in [SECURITY.md](SECURITY.md).

Contributions are licensed under the project's [MIT license](LICENSE).
