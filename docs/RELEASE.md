# Release procedure

## Distribution

The release target is 217 individual single-file controls, one umbrella, and a SHA256SUMS manifest. No public npm registry staging is part of this project. GitHub Actions performs the release in the main repository; registry authentication is scoped to GitHub Packages.

```mermaid
flowchart LR
  A[217 source modules] --> B[Source and export validation]
  B --> C[Six Chromium groups]
  C --> D[Offline archive install and byte verification]
  D --> E[SHA256 checksums]
  E --> F[GitHub release]
  F --> G[GitHub Packages]
  G --> H[SHA512 registry verification]
```

## Engineering gates

1. Inspect the source catalog and exports; each module must be independent and have no runtime imports or external assets.
2. Run the pinned browser tests in normal and reduced motion at 320, 390 and 930 px; test form values, resets, real interaction and overflow.
3. Run the dependency audit; resolve findings before release.
4. Build deterministic local tarballs, install from local archived paths, and verify every installed source byte.
5. Publish the immutable version and checksum manifest without replacing existing release assets.
6. Publish only to GitHub Packages and compare the registry version's SHA-512 integrity against the exact archive.
7. Verify successful Pages deployment and actual GitHub release assets. Keep tag and source version linked.

## Consumer verification

Download the archive and checksum manifest from the GitHub release. Run `sha256sum -c SHA256SUMS` against the downloaded archives. For registry installations use the scope mapping described in [COMMANDS.md](COMMANDS.md) and a valid authenticated GitHub Packages configuration. Do not commit credentials. All controls may also be downloaded directly as one JavaScript module from the live gallery.

## Boundaries

No external music, files, cloud API calls, or account actions are embedded in the controls. Clipboard writes and downloads require explicit user actions. Actual registry publication and Pages status must be checked on the corresponding Actions runs.
