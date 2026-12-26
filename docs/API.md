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

### Navigation (94–115)

The navigation controls emit local changes and do not issue network requests. Drop Menu and Overflow Cluster emit selected action IDs; Context Funnel filters host-supplied records without mutating them; Tooltip Shutter reveals descriptive content. Breadcrumb Path, Page Wheel, Mobile Nav Gate, Search Aperture and Suggestion Track expose the selected path, page, disclosure, search string or suggestion. History Return and History Advance act on their local histories; Scroll Return, Skip Focus and Anchor Lift operate on their actual local target. Section Compass, Page Dial, Step Trail, Carousel Rail and Pager Gauge select bounded destinations; Filter Clear clears actual preferences; Horizontal and Vertical Tab Rail use keyboard-friendly native tab semantics. All submitted values reflect current selection.

### Timing and calendar (116–137)

Count Down, Stopwatch Ring, Split Marker and Lap Socket use a monotonic local clock. Pause and disconnection stop the animation; splits and laps retain actual timestamps. Progress Column, Complete Stage, Transfer Progress and Completion Tally accept real caller inputs, never infer completion from an animation. Transfer Progress exposes indeterminate status when no positive total exists.

Date Disc, Month Wheel, Year Drum, Week Compass, Calendar Step and Deadline Marker handle civil dates, leap years and week numbers. Time Dial and Time Interval use minutes since midnight; the interval may cross midnight. Duration Nudge, Interval Selector, Schedule Preference, Recurrence Disc, Repeat Days and Elapsed Display represent local values and calculate actual durations or dates; none schedule jobs.

### Media (138–147)

| Control | Public state |
|---|---|
| Compare Lens | Comparison percentage 0–100, reversible clip position |
| Film Scrubber | Bounded frame index, derived seconds; optional host media |
| Trim In / Trim Out | Bounded start / exclusive end, remaining frame count |
| Frame Stepper | Bounded frame index, seconds at local frame rate |
| Play Pause Lens | Local elapsed time, frame, running state |
| Loop Toggle | checked boolean; optional host media loop |
| Direction Reverse | Signed direction (1 or -1), bounded frame index 0–12 |
| Timeline Lens | Seconds at 0.1 s precision, positive duration, frame at 24 fps |
| Subtitle Shutter | checked boolean, default slot receives caption text |

All examples are local original illustrative scenes. No media starts automatically except the local illustrated mechanism after a deliberate play action. Captions can be supplied in the default slot, which is inert and aria-hidden while the shutter is closed.

### Media / typography (148–158)

Image Fit Frame selects actual SVG viewport fit (`contain`, `cover`, `fill`) on the original artwork. Caption Anchor positions slotted text at top, middle or bottom; Layer Clutch toggles the optical overlay. Focus Depth selects one of three depth planes and applies real CSS blur to the others. Text Alignment, Text Case, Bold Latch, Underline Rail, Font Weight (100–900), Letter Tracking (-2…6 px) and Wrap Preference apply their exact CSS properties to the supplied specimen. No font downloads are required.

### Form controls (159–171)

| Control | Source of truth |
|---|---|
| Character Counter | Text value, Unicode code-point count, positive limit; actual form validity |
| Password Iris | Native password value and visibility; demo redacts value, no credential storage |
| Copy Value | Editable local text, actual clipboard result; explicit user action only |
| Input Clear | Exact text and one preserved previous value; undo only restores that value |
| Email Seal | Native email format; no ownership or deliverability check |
| URL Bridge | Absolute HTTP(S) address syntax without credentials; never navigates or fetches |
| Number Entry | Native integer 0–100, actual invalid state |
| Phone Format | Normalized 10 local numeric digits, grouped text; not global telephone validation |
| Inventory Mask | AA-0000 literal pattern, no inventory lookup |
| Required Latch | Boolean acknowledgement and actual required validity |
| Validation Seal | Local host-supplied status, not verification of remote resources |
| Reference Code | Six ASCII alphanumeric characters, not authentication or OTP |
| Text Area | Exact local multiline text and logical line count |

### Local files, export and editing (172–217)

- Tag Entry: normalized unique local tags, max eight. File Intake and File Remove hold real local File objects and submit them through form association; removal never deletes disk data. Undo restores the exact retained File. Extension Gate validates filename extensions only, not malware or contents. Image Attachment decodes allowed local raster formats up to 5 MiB, revokes object URLs, ignores stale reads. Text Import reads strict UTF-8 up to 256 KiB, ignoring stale reads.
- JSON Validation validates syntax, not schemas. CSV Validation parses comma delimiters, escaped quotes and quoted newlines, and rejects inconsistent column counts. Text Download and JSON Download create local Blob downloads. CSV Download preserves values and escapes quotes/newlines; when opening arbitrary caller data in a spreadsheet, treat formula-like strings as untrusted data. Downloads are triggered only by deliberate activation, with no network.
- Record Choice and Row Check use unique caller-supplied record IDs. Form Reset invokes the native associated form reset. Range Reset returns to the supplied reference. Focus Return moves actual keyboard focus locally. Drag Reorder supports pointer, touch and arrow keys; Keyboard Reorder retains focus using Alt-arrow keys or native move buttons.
- Chip Shift, Item Swap, Slot Allocation and Capacity Counter maintain local orders, unique token identities and exact bounded capacity. Add Record rejects duplicates; Remove Confirm requires explicit confirmation. Undo Removal stores the exact last removed item and index.
- Rename Draft and Draft Save distinguish committed and editable values. Draft Restore restores a supplied local snapshot. Editable Caption uses plain text, not HTML injection. Record Search and Category Filter operate on caller-supplied local records. Stable Sort preserves input tie order. Record Bookmark tracks real IDs. Notice Dismiss and Notice Undo make actual notice content inaccessible when removed and restore exactly as appropriate.
- Checklist Review requires all items before review, invalidating review on changes. Checklist Reset supports exact undo. Review Confirm requires review before confirmation; Review Revoke invalidates approval on record changes. Action History supports branching back/forward. Selection Count and Preference Group expose actual local form values. Snapshot Store and Value Restore maintain exact local snapshots; no persistent storage or remote calls.
- Review Summary computes integer cents, not payment processing. Final Review confirms only the exact material and quantity reviewed; any edit invalidates confirmation, and revocation clears it. It never initiates a transaction.

