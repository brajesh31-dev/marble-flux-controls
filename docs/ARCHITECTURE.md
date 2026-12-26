# Architecture
Each control is one standalone ES module with CSS/SVG inline. No shared runtime or network access. The native form state is the mechanism's single source of truth.
```mermaid
flowchart LR
  User[Pointer or keyboard] --> Native[Native control state]
  Native --> Marble[Geometry and marble motion]
  Native --> Form[FormData and host events]
  Module[Independent JS module] --> Gallery
  Module --> Archive[Individual or umbrella archive]
```
