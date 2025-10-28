# Turborepo Tailwind CSS starter

This Turborepo starter is maintained by the Turborepo core team.

## Using this example

Run the following command:

```sh
npx create-turbo@latest -e with-tailwind
```

## What's inside?

This Turborepo includes the following packages/apps:

### Apps and Packages

- `docs`: a [Next.js](https://nextjs.org/) app with [Tailwind CSS](https://tailwindcss.com/)
- `web`: another [Next.js](https://nextjs.org/) app with [Tailwind CSS](https://tailwindcss.com/)
- `ui`: a stub React component library with [Tailwind CSS](https://tailwindcss.com/) shared by both `web` and `docs` applications
- `@vdailyapp/eslint-config`: `eslint` configurations (includes `eslint-config-next` and `eslint-config-prettier`)
- `@vdailyapp/typescript-config`: `tsconfig.json`s used throughout the monorepo

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Building packages/ui

This example is set up to produce compiled styles for `ui` components into the `dist` directory. The component `.tsx` files are consumed by the Next.js apps directly using `transpilePackages` in `next.config.js`. This was chosen for several reasons:

- Make sharing one `tailwind.config.js` to apps and packages as easy as possible.
- Make package compilation simple by only depending on the Next.js Compiler and `tailwindcss`.
- Ensure Tailwind classes do not overwrite each other. The `ui` package uses a `ui-` prefix for it's classes.
- Maintain clear package export boundaries.

Another option is to consume `packages/ui` directly from source without building. If using this option, you will need to update the `tailwind.config.js` in your apps to be aware of your package locations, so it can find all usages of the `tailwindcss` class names for CSS compilation.

For example, in [tailwind.config.js](packages/tailwind-config/tailwind.config.js):

```js
  content: [
    // app content
    `src/**/*.{js,ts,jsx,tsx}`,
    // include packages if not transpiling
    "../../packages/ui/*.{js,ts,jsx,tsx}",
  ],
```

If you choose this strategy, you can remove the `tailwindcss` and `autoprefixer` dependencies from the `ui` package.

### Utilities

This Turborepo has some additional tools already setup for you:

- [Tailwind CSS](https://tailwindcss.com/) for styles
- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting

## CI/CD and Package Publishing

This repository is configured with automated CI/CD pipelines for both GitLab and GitHub. The pipelines handle building, testing, and publishing packages to their respective package registries.

### Package Registry Configuration

#### GitLab Package Registry

The GitLab CI pipeline will automatically publish packages to the GitLab Package Registry when a new tag is pushed. The configuration uses the built-in CI_JOB_TOKEN for authentication.

To consume packages from GitLab Package Registry:

1. Add authentication to your .npmrc:

```
@vdaily:registry=https://gitlab.com/api/v4/projects/${PROJECT_ID}/packages/npm/
//gitlab.com/api/v4/projects/${PROJECT_ID}/packages/npm/:_authToken=${CI_JOB_TOKEN}
```

2. Install the package:

```bash
pnpm add @vdaily/ui @vdaily/utils
```

#### GitHub Packages

The GitHub Actions workflow will publish packages to GitHub Packages when a new tag is pushed. The workflow uses GITHUB_TOKEN for authentication.

To consume packages from GitHub Packages:

1. Add authentication to your .npmrc:

```
@vdaily:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

2. Install the package:

```bash
pnpm add @vdaily/ui @vdaily/utils
```

### Publishing Process

1. Update package versions in the respective package.json files
2. Create and push a new tag:

```bash
git tag v1.0.0
git push origin v1.0.0
```

This will trigger both CI pipelines to:

1. Run tests
2. Build packages
3. Publish to respective registries

### CI/CD Pipeline Structure

Both pipelines include:

- Dependency installation with pnpm
- Linting checks
- Unit tests
- Package building
- Package publishing (on tags only)
- Caching for faster builds

The full configurations can be found in:

- `.gitlab-ci.yml` - GitLab CI configuration
- `.github/workflows/publish.yml` - GitHub Actions configuration
