# Agentcfg documentation

The starting revision was `621575f80ac7afdd9ab7c4a85102ae5b7f14f8a4`.
After merge, record the merged Agentcfg SHA in both sibling repositories when copying the shared files.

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

Both sibling Pages URLs returned 404 during review. Replace their README
links in ProductNav and the integration guide once the destinations are live.

- [Agentsbx](https://jorgenosberg.github.io/agentsbx/)
- [Agentctl](https://jorgenosberg.github.io/agentctl/)

Use text until the approved 20 px flat marks are available. Check the home
page and quick start in light and dark at 320, 768 and 1440 px. Check the
active link, repository, search results and keyboard focus after switching sites.

## Publish

In Settings → Pages, select GitHub Actions. Restrict the `github-pages`
environment to `main`. PRs only build and check the site. A push to main or
a manual run on main publishes [Agentcfg](https://jorgenosberg.github.io/agentcfg/).
