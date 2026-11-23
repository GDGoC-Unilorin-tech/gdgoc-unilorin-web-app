# Contributing

Thanks for your interest in the GDGoC Unilorin media archive website. This
document explains how to set up the project, make changes, and get them merged.

By participating in this project you agree to be respectful and constructive in
all project spaces. Report unacceptable behaviour to the project maintainers.

## Requirements

- [Node.js](https://nodejs.org/) 22.10 or newer
- [pnpm](https://pnpm.io/) 12.16.1 (the version pinned in `package.json`)
- Git

Corepack can activate the pinned package manager for you:

```sh
corepack enable
corepack prepare pnpm@12.16.1 --activate
```

## Getting started

1. Fork the repository and clone your fork.
2. Install dependencies from the repository root:

   ```sh
   pnpm install
   ```

3. Start the development server:

   ```sh
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Repository structure

```text
.
├── apps/
│   ├── api/   # Backend service (Express)
│   └── web/   # Next.js website
├── .github/   # CI workflows, pull request and issue templates
├── pnpm-workspace.yaml
└── package.json
```

This is a pnpm workspace. Install and run commands from the repository root
unless you are intentionally working inside a single app.

## Frontend design guideline

Before starting any work in `apps/web`, study the project's design guideline.
The guideline is maintained by the project lead/design team and is not stored in
this repository yet.

- Ask the lead for the current design guideline link and keep it open while
  working.
- Follow the agreed layout, spacing, typography, colours, components, and
  responsive behaviour.
- Reuse existing components and styles instead of inventing new patterns.
- If a screen or state is missing from the guideline, ask the lead before
  implementing.
- Frontend pull requests should reference the relevant design or issue and
  confirm the change matches the guideline.

## Development commands

Run these from the repository root:

| Command             | What it does                                      |
| ------------------- | ------------------------------------------------- |
| `pnpm dev`          | Start the development servers                      |
| `pnpm lint`         | Run ESLint in every app that defines a lint script |
| `pnpm format`       | Format the repository with Prettier                |
| `pnpm format:check` | Check formatting without writing changes           |
| `pnpm typecheck`    | Run TypeScript checks in every app                 |
| `pnpm test`         | Run tests in every app                             |
| `pnpm build`        | Build every app                                    |
| `pnpm check`        | Run formatting, lint, typecheck, tests, and build  |

Before opening a pull request, run the full check locally:

```sh
pnpm check
```

If `pnpm check` cannot complete because of environment limitations, run as many
of the individual commands as possible and explain what was skipped in the pull
request.

## Branching

- `main` is the protected, deployable branch. Do not commit directly to it.
- Create a short-lived branch from the latest `main` for each change:

  ```sh
  git switch main
  git pull --ff-only
  git switch -c feat/web/short-description
  ```

- Name branches `<type>/<area>/<short-description>`.
- **Type** is one of `feat`, `fix`, `docs`, `chore`, `refactor`, or `test`.
- **Area** identifies which part of the repository the work belongs to:
  - `web` — frontend in `apps/web`
  - `api` — backend in `apps/api`
  - `shared` — cross-cutting work such as root config, CI, or documentation
    that affects both apps
- Examples:

  ```text
  feat/web/archive-search
  fix/api/drive-link-validation
  docs/shared/contributing
  chore/shared/ci-cache
  ```

- Keep frontend and backend work on separate branches and pull requests. Use the
  `shared` area only when a change genuinely affects both apps.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/) so the history
stays readable:

```text
<type>(<area>): <short description>
```

The area should match the branch area: `web`, `api`, or `shared`.

Examples:

```text
feat(web): add year filter to archive results
fix(api): reject submissions with a missing Drive link
docs(shared): describe local Google Sheets setup
```

Keep commits focused. Prefer several small commits over one large commit.

## Labels

Labels are the tags on GitHub issues and pull requests. They show which area a
change affects and make it easy to filter work. CI adds area labels
automatically, and maintainers can add type labels:

| Label           | Meaning                                                  |
| --------------- | -------------------------------------------------------- |
| `frontend`      | Changes in `apps/web`                                    |
| `backend`       | Changes in `apps/api`                                    |
| `shared`        | Root config, CI, or documentation that affects both apps |
| `bug`           | A defect fix                                             |
| `enhancement`   | A new feature or improvement                             |
| `documentation` | Documentation-only changes                               |
| `ci`            | CI or workflow changes                                   |
| `security`      | Security-related changes                                 |

## Pull requests

1. Push your branch to your fork.
2. Open a pull request against `main`.
3. Fill in the pull request template completely, including the **Area** section.
4. Link the related issue (for example, `Closes #12`).
5. Keep the pull request focused on a single concern.
6. Respond to review comments and push follow-up commits.

A pull request is ready to merge when:

- The CI workflow and the **Required reviewer approval** check pass.
- **David or Dev Timmy (`@SirMartel22`) has approved the pull request.** The
  review gate blocks merges until an allowed reviewer approves.
- Frontend pull requests follow the design guideline (or the design was
  clarified with the lead).
- Merge conflicts with `main` are resolved.
- Documentation is updated when behaviour changes.

Maintainers must configure branch protection for `main` with:

- Require a pull request before merging.
- Require at least one approval and enable **Dismiss stale approvals**.
- Require the **Required reviewer approval** check and the CI checks to pass.
- Do not allow bypassing the above settings.

The gate currently accepts Dev Timmy (`@SirMartel22`) or a repository
maintainer. Add David's GitHub username to the `requiredReviewers` list in
`.github/workflows/review-gate.yml` to make the rule exact.

Use squash-and-merge unless the maintainers ask otherwise. Write a clear squash
message that follows the commit convention above.

## Code style

- TypeScript and React code is formatted with Prettier and linted with ESLint.
- Run `pnpm format` and `pnpm lint` before committing.
- Match the style of the surrounding code and keep changes minimal.
- Do not add comments that restate what the code already says.
- Keep components, modules, and functions focused and reusable.

## Tests

Add or update tests when you change behaviour. Place tests next to the code they
cover or in the convention used by that app. Run `pnpm test` before opening a
pull request.

## Security

- Never commit secrets, API keys, tokens, service-account files, or `.env` files.
- Keep Google API credentials on the server only. The browser must never receive
  service credentials.
- Put secret names and setup steps in documentation, never secret values.
- Validate and authorise changes on the server. The client is not trusted.

If you discover a security issue, report it privately to the maintainers instead
of opening a public issue.

## Continuous integration

Every pull request and every push to `main` runs the workflow in
`.github/workflows/ci.yml`. It installs dependencies with a frozen lockfile and
runs formatting, lint, typecheck, tests, and the production build. Fix failing
checks before requesting review.

If you change dependencies, commit the updated `pnpm-lock.yaml` with your change.
CI installs with `--frozen-lockfile` and fails when the lockfile is out of date.

## Questions

Open a discussion or ask a maintainer if anything here is unclear. Small
clarifying pull requests to this document are welcome.
