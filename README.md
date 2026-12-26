# Marble Flux Controls

**Motion you can feel.** Original tactile glass-marble controls with genuine native state, a designed mechanical movement and a standalone source file. Nothing requires the gallery or a runtime dependency.
- [Interactive gallery](https://brajesh31-dev.github.io/marble-flux-controls/)
- [Installation](docs/INSTALL.md) · [API](docs/API.md) · [Individual commands](docs/COMMANDS.md) · [Motion design](docs/CHOREOGRAPHY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Architecture](docs/ARCHITECTURE.md) · [Testing](docs/TESTING.md)

## Catalog
6 of 217 planned controls. This number describes the source catalog, not release status.

| No. | Control | Function |
|---:|---|---|
| 1 | [Marble Track Toggle](demo.html?control=marble-track-toggle) | A genuine native switch whose glass marble rolls between two recessed detents. |
| 2 | [Orbital Range](demo.html?control=marble-orbital-range) | Direct dragging or native keyboard input moves a glass bead on an engraved semicircular track. |
| 3 | [Gate Latch Check](demo.html?control=marble-gate-latch-check) | A glass ball falls into its real check-state gate; the mechanical latch closes and reopens on reversal. |
| 4 | [Double Detent](demo.html?control=marble-double-detent) | Three native choices move a sea-glass bead to its exact recessed well. |
| 5 | [Roll Hold](demo.html?control=marble-roll-hold) | A glass sphere charges during a real 700 ms hold; release activates only after the threshold. |
| 6 | [Rail Stepper](demo.html?control=marble-rail-stepper) | A glass bead moves between engraved detents as a real bounded integer changes. |

## Use in any website
Download a single module, load it with `type="module"`, and use its custom element inside your real form. MIT · Brajesh Kumar.

## Development
Run `node tests/check.mjs`, install the pinned browser developer tooling, then `node tests/browser.mjs`. GitHub Pages deploys through Actions. Registry release is verified only after complete build and tests.
