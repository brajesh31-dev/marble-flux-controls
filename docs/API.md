# API
Each module defines a form-associated custom element. Use its tag in an actual form with `name`. Read or assign `value` (boolean switch values serialize as "true"/"false", range values as decimal strings); changes emit native-style input/change events. Form reset restores initial state, disabled state disables interaction.
- Marble Track Toggle: `checked` boolean, `label` attribute.
- Orbital Range: `value` integer 0–100; keyboard range, pointer drag angle, optional `label`.
- Gate Latch Check: `checked` boolean, `label` attribute.
