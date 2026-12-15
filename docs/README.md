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

## Adopt the header in Agentsbx and Agentctl

Copy `docs/src/components/ProductNav.astro`, `docs/src/components/Header.astro`
and `docs/src/styles/family.css` locally. Register the Header override in
`docs/astro.config.mjs`. Use StarlightPage for custom pages. Match the token
mapping and mobile menu offsets in `docs/src/styles/docs.css`. Set the HTML
product slug in `docs/src/middleware.ts` and keep Starlight's theme provider.
Set the current product's URL to `import.meta.env.BASE_URL`, update the
repository link and base, and use the public Agentcfg URL for Agentcfg.

Use text until the approved 20 px flat marks are available. Check the home
page and quick start in light and dark at 320, 768 and 1440 px. Check the
active link, repository, search results and keyboard focus after switching sites.

## Publish

In Settings → Pages, select GitHub Actions. Restrict the `github-pages`
environment to `main`. PRs only build and check the site. A push to main or
a manual run on main publishes [Agentcfg](https://jorgenosberg.github.io/agentcfg/).
