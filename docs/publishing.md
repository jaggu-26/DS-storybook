# Publishing & Authentication

## Registry

Published to **GitHub Packages** (`https://npm.pkg.github.com`), under the `@geoservedmcc` scope — required to match the GitHub org (`Geoservedmcc`) exactly.

Three packages, released together, in lockstep:

- `@geoservedmcc/design-system`
- `@geoservedmcc/design-system-react`
- `@geoservedmcc/design-system-angular`

## Installing locally (any developer, any consuming app)

GitHub Packages requires authentication even to **read/install** a package — this is different from a normal public npm install, and every machine needs it configured once.

1. **Create a personal GitHub token — fine-grained, not classic**: Settings → Developer settings → Personal access tokens → _fine-grained_ token, scoped to this one repository (`geoserves-designs-system`) only, with **read-only Packages** permission and nothing else. This is deliberately tighter than a classic `read:packages` token, which applies org-wide across every repo you can see — fine-grained tokens narrow the blast radius to just this repo if the token ever leaks. Set a short expiration (60–90 days) and put a reminder to rotate; don't leave it non-expiring. If the `Geoservedmcc` org has SAML SSO enabled, authorize the token for the org after creating it — an unauthorized token fails silently rather than with a clear error.
2. **Store it in your global `~/.npmrc`** (machine-level — never commit this):
   ```
   //npm.pkg.github.com/:_authToken=ghp_yourTokenHere
   ```
   Or equivalently: `npm login --scope=@geoservedmcc --registry=https://npm.pkg.github.com`.
3. **Add a project-level `.npmrc`** to the _consuming_ app (this one is committed — it has no secret in it):
   ```
   @geoservedmcc:registry=https://npm.pkg.github.com
   ```
4. Install normally: `npm install @geoservedmcc/design-system-react`.

**This token is personal, per-developer — never the same token used by Jenkins.** Jenkins gets its own separate read-only service token (see below). Mixing them defeats the point of keeping publish/consume credentials separate: different blast radius if leaked, and no per-person audit trail if a service token is shared.

**Open precondition, not yet confirmed:** this assumes every developer on every rollout team (Perform, Forms, GeoOne, SHINC, Steam, Connect, VO) already has GitHub org access to `Geoservedmcc`. If that's not true yet, granting it is a real rollout task, not an afterthought.

## Jenkins consumption

Jenkins needs the same kind of read-only, `read:packages`-scoped token — but as its **own** credential, not a shared personal token:

- Store as a Jenkins "Secret text" credential (e.g. `geoserve-design-system-npm-read`).
- Inject at build time: `withCredentials([string(credentialsId: 'geoserve-design-system-npm-read', variable: 'NPM_TOKEN')])`.
- The build's `.npmrc` (generated at build time, never committed) references `${NPM_TOKEN}` — never write the raw token to a file in the workspace or echo it to logs.
- Rotate on a fixed cadence (e.g. every 90 days).

## Publishing (CI)

Publishing itself — the GitHub Actions release workflow, Changesets-driven version bumps, and the actual `publish` credential setup — is implemented in Phase 8 (CI/CD). This section will be filled in once that phase lands; don't assume it's already wired up.
