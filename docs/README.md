# Agentcfg documentation

The shared header first shipped in Agentcfg commit `1ad7eac19f6f7a0f5374b4165388449da73419b5`.

## Build from the repository root

Use the Go version in `go.mod` and Node in `docs/.nvmrc`.

```sh
make gen-docs
make check-docs
npm ci --prefix docs
npm run build --prefix docs
```

Edit Cobra commands to change `docs/src/content/docs/reference/cli/`.
Review and commit generated changes with the commands. The build produces
static files in `docs/dist`. Mount that directory at `/agentcfg/` for preview.

## Shared with Agentsbx and Agentctl

These files must be identical in all three repositories. Change them here, then
copy them to the other two:

- `docs/src/components/`: `Header.astro`, `ProductNav.astro`, `Hero.astro`, `Footer.astro`
- `docs/src/styles/`: `family.css`, `docs.css`

They read the product from `import.meta.env.BASE_URL`. The home page title and
tagline come from the page's `title` and `description`. Each site has its own
`HeroFigure.astro`. Home pages need `hero` set to get the shared hero and footer.

Use text until the approved 20 px flat marks are available. Check the home
page and quick start in light and dark at 320, 768 and 1440 px. Check the
active link, repository, search results and keyboard focus after switching sites.

## Publish

In Settings → Pages, select GitHub Actions. Restrict the `github-pages`
environment to `main`. PRs only build and check the site. A push to main or
a manual run on main publishes [Agentcfg](https://jorgenosberg.github.io/agentcfg/).
