---
"localidraw": patch
---

**The Docker image for this release is published.** 0.10.0 reached npm, but its image push to
`ghcr.io/edspencer/localidraw` failed, so `:0.10.0` and `:latest` were never updated for it. This release publishes the
image again. Nothing else changes for people using Localidraw: it also carries development-tooling updates
(Playwright 1.66) and a fix for a flaky browser test.
