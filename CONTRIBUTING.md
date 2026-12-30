# Contributing

1. Fork the repository and create a branch from `main`.
2. Run `pnpm install` and `pnpm build:packages`.
3. Make the change. Add a test for new behaviour, and a story in `apps/web/stories` for a new component.
4. Export new components from the package's `src/index.ts`, or from `src/components/index.ts` in `packages/ui`.
5. Run `pnpm turbo build lint type-check test --filter='./packages/*'`. CI runs the same command.
6. Open a pull request.

Use [Conventional Commits](https://www.conventionalcommits.org): the release workflow reads them to choose the next version (`feat:` is minor, `feat!:` is major, anything else is patch).

## Releasing (maintainers)

Run the **Release** workflow from the Actions tab. It raises the shared version, tags it and publishes every package to npm. It needs the `NPM_TOKEN` repository secret.
