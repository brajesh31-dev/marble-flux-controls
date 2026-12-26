# API
Each module defines a form-associated custom element. Use its tag in an actual form with `name`. Read or assign `value` (boolean switch values serialize as "true"/"false", range values as decimal strings); changes emit native-style input/change events. Form reset restores initial state, disabled state disables interaction.
- Marble Track Toggle: `checked` boolean, `label` attribute.
- Orbital Range: `value` integer 0–100; keyboard range, pointer drag angle, optional `label`.
- Gate Latch Check: `checked` boolean, `label` attribute.

## Discrete form values and action controls (4–30)

All elements are standalone. For a form, add the component's slug as its tag and a `name` attribute. Host code should use the documented value and events rather than querying decorative shadow elements. Button-like actions represent local state, not a remote service or a security decision.

| Control | State or public interface |
|---|---|
| Double Detent | `value`: low / high |
| Roll Hold | `value`: completed hold count |
| Rail Stepper | `value`: bounded integer step |
| Pendulum Balance | `allocation`: complementary left/right shares totaling 100 |
| Split Track | `bounds`: ordered lower/upper values |
| Disc Token Choice | `value`: chosen token |
| Loop Reticle | `value`: selected angle from 0–360 |
| Stop Gate | Host reading and threshold, local comparison |
| Magnetic Undo | Local undoable change history |
| Return Orbit | Local back/redo history |
| Snap Confirm | Local pending/confirmed state; reversible |
| Cancel Chute | Local cancellation |
| Push Release | `pressed`: momentary true/false state |
| Twin Tap | `value`: completed double-tap count |
| Repeat Press | `value`: repeat count; release stops repetition |
| Focus Shutter | Real assigned/slotted details display |
| Reveal Window | Disclosure state |
| Hide Lens | Display masking only; does not conceal underlying data from inspection |
| Bookmark Bead | Local boolean preference |
| Mute Clutch | Optional `media` property referencing a host-supplied media element |
| Lock Cam | Local `locked` preference; no access-control guarantee |
| Pin Socket | Local pinned state |
| Retry Bearing | Host-supplied async `operation`, `state`, `result` |
| Refresh Turbine | `refresh` event detail includes request count |
| Play Freeze | `elapsed`: local monotonic time |
| Reset Spring | `value`: local charge count |
| Press Momentum | `preview`: measured hold progress; committed value on release |

## Choice, formatting and measured controls (31–60)

| Control | Form value and additional interface |
|---|---|
| Three-Well Choice | shallow / mid / deep |
| Five-Well Rating | Integer rating 1–5 |
| Half-Step Rating | Numeric rating in half steps |
| Direction Compass | Cardinal direction; `heading` in degrees |
| Nine-Point Anchor | Selected anchor; `coordinates` with x/y percentages |
| Multi-Bead Select | Selected token list; `selected` array |
| Select All Tray | Selected item list with master mixed state |
| Mixed State Clutch | unchecked / mixed / checked |
| Token Radio | Caller-supplied `items` records, selected unique ID |
| Color Lens Choice | Hex color |
| Theme Disc | light / dark / auto; `resolvedTheme` |
| Typeface Sample | Selected system font family |
| Locale Ring | Locale identifier, `formatted` Intl result |
| Currency Formatter | Currency code; `amount`, `formatted` (formatting only, not exchange conversion) |
| Unit Converter | Length unit; `centimeters`, `converted` |
| Priority Weight | low / normal / high, `weight` as 1 / 2 / 3 |
| Status Socket | ready / waiting / paused |
| Icon Selector | diamond / circle / star / cross; `glyph` |
| Badge Picker | verified / featured / new (visual badge only) |
| Avatar Lens | orbit / sun / reef |
| Tag Tray | Comma-separated selected tags; `selected` array |
| Weekday Rail | Comma-separated weekday IDs in Monday–Sunday order; `weekdays` array |
| Size Ring | 16 / 24 / 32 / 48 / 64 pixel diameter |
| Aspect Frame | 1:1 / 4:3 / 16:9 / 9:16; `ratio` |
| Speed Profile | slow / normal / fast; `duration` in ms |
| Intensity Preset | 0 / 25 / 50 / 75 / 100 percent; `intensity` normalized to 0–1 |
| Fine Rail Slider | 0–1 in hundredths; exact two-decimal form value |
| Two-Axis Tilt Pad | Comma-separated signed x,y; `tilt` object; each axis -100…100 |
| Hue Refraction | Hue 0–359 degrees; `color` HSL string |
| Saturation Depth | 0–100 percent saturation; `color` HSL string |

Native form serialization uses strings; property getters may return numbers, arrays or descriptive objects. Example:

```html
<form id="settings">
  <marble-two-axis-tilt-pad name="tilt"></marble-two-axis-tilt-pad>
  <marble-hue-refraction name="hue"></marble-hue-refraction>
  <button type="reset">Reset instruments</button>
</form>
<script type="module">
  import './controls/marble-two-axis-tilt-pad.js';
  import './controls/marble-hue-refraction.js';
  document.querySelector('#settings').addEventListener('input', e => {
    console.log(Object.fromEntries(new FormData(e.currentTarget)));
  });
</script>
```

## Extended measurement and geometry (61–90)

| Control | Form value and additional interface |
|---|---|
| Lightness Iris | 0–100 percent; `color` HSL string |
| Opacity Lens | Exact 0–1 alpha, serialized in hundredths |
| Contrast Gauge | Comma-separated text/background hex colors; `ratio`, `passesNormalText` |
| Optical Zoom | 100–300 percent, `zoom` multiplier |
| Angle Detent | 0,45,…315 degrees; assignment wraps to nearest detent |
| Coordinate Grid | x,y from 0–4; `coordinates` |
| Distance Counter | Integer meters, 100-meter steps; `kilometers` |
| Quantity Cylinder | Integer 0–12 |
| Volume Resonator | 0–1 volume; optional host `media` property; never plays audio |
| Speed Scale | 0–160 km/h in 5-unit steps; `mph` |
| Temperature Column | -20…60°C; `fahrenheit` |
| Percent Tube | 0–100; `fraction` |
| Capacity Split | Left allocation 0–12; `allocation` complementary totals |
| Threshold Gate | close,open,reading,openFlag; `thresholds`, `reading`, `open`; state retained between the two thresholds |
| Step Quantizer | raw,step; `raw`, `step`, `quantized` computed without overwriting raw |
| Frame Nudge | signed x,y pixel offsets -20…20; `offset` |
| Cell Grid Size | rows,columns 2–8; `dimensions`, `cells` |
| Gap Caliper | Gap 0–40 px |
| Radius Cam | Corner radius 0–34 px |
| Text Scale | Font size 12–36 px |
| Line Spacing | 1.0–2.0 unitless line-height in tenths |
| Rotation Plate | Continuous angle 0–359 degrees |
| Magnification Ring | 1–4× fixed optical multiplier |
| Pan Carriage | x,y signed pixel offsets -30…30; `offset` |
| Crop Jaws | left,right percent bounds, minimum 1%; `crop` |
| Precision Decimal | 0.00–9.99 exact hundredths, integer-backed |
| Pressure Preference | light / medium / firm; normalized `preference` (not a force sensor) |
| Relative Gain | -12…12 dB; `gain = 10^(dB/20)` |
| Signed Offset | -60…60 px |
| Unit Range | lower,upper,unit; canonical centimeter `bounds`, display `converted` |

### Navigation and disclosure
- Accordion Pivot: one of `details`, `specifications`, `care`, or `none`; named slots supply actual section content. Arrow keys, Home and End move the heading focus without changing selection.
- Disclosure Hinge: `open` boolean; native details/summary with `label` slot and default content slot. Escape when open closes and focuses the summary.
- Drawer Bearing: `open` boolean; default content slot. The local drawer is not a modal; Escape and close return focus to the toggle.

The contrast ratio uses the sRGB relative luminance coefficients and a 4.5:1 AA normal-text threshold. It does not certify an entire interface. The gain display is an arithmetic illustration, not an audio meter. The pressure preference is a setting and never represents a measured physical force.
