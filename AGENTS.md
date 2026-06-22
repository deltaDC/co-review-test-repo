# AGENTS.md

## Cursor Cloud specific instructions

### Repository layout (non-obvious)
- The base branch `main` contains only an empty `test.txt`. The actual application
  code (`api.js`) lives on other branches (e.g. `develop`, `fix/remove-bug-comment`).
  If you need to run the app from `main`, fetch it from one of those branches.

### Application
- `api.js` is a plain Node.js HTTP server using only the built-in `http` module.
  There is **no** `package.json`, lockfile, build step, or external dependency.
- Runtime: Node.js (v22 is preinstalled in this environment). Nothing to install.

### Run
- Start: `node api.js` (listens on `http://localhost:3000`).
- Endpoint: `GET /random` returns `{"number": <1-100>}`; any other route returns
  HTTP 404 with `{"error":"Not found"}`.
- Quick check: `curl http://localhost:3000/random`.

### Lint / test / build
- There is no lint, test, or build tooling configured in this repository.
