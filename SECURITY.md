# Security policy

Only the latest version of `main`, which is what the live site runs, is supported.

## Report a problem

**Please do not describe a security problem in a public issue.** Open the repository's
[Security tab](https://github.com/its-harsh-here/dslab/security) and choose **Report a
vulnerability**.

If that button is not available, open an issue that only asks for a private way to get in
touch, with no details.

Please include what is affected, how to reproduce it, and what an attacker could do. DSLab is
maintained by volunteers. You will get an answer as soon as possible, and credit if you want
it.

## What is in scope

DSLab has no server and no accounts, and it does not store structures. The most relevant
areas are:

- importing a file (**Import…**), which must reject anything invalid;
- memory safety in the C++ engine;
- running script or injecting content into the page;
- the GitHub Actions workflows and the project's dependencies.
