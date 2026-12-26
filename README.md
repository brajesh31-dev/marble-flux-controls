# Marble Flux Controls

**Motion you can feel.** Original tactile glass-marble controls with genuine native state, a designed mechanical movement and a standalone source file. Nothing requires the gallery or a runtime dependency.
- [Interactive gallery](https://brajesh31-dev.github.io/marble-flux-controls/)
- [Installation](docs/INSTALL.md) · [API](docs/API.md) · [Individual commands](docs/COMMANDS.md) · [Motion design](docs/CHOREOGRAPHY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Architecture](docs/ARCHITECTURE.md) · [Testing](docs/TESTING.md)

## Contents

- [Catalog](#catalog)
- [Use in any website](#use-in-any-website)
- [Development](#development)
- [Distribution and verification](#distribution-and-verification)
- [API](docs/API.md) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](docs/ACCESSIBILITY.md)
- [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT license](LICENSE)

## Catalog
217 of 217 planned controls. This number describes the source catalog, not release status.

| No. | Control | Function |
|---:|---|---|
| 1 | [Marble Track Toggle](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-track-toggle) | A genuine native switch whose glass marble rolls between two recessed detents. |
| 2 | [Orbital Range](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-orbital-range) | Direct dragging or native keyboard input moves a glass bead on an engraved semicircular track. |
| 3 | [Gate Latch Check](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-gate-latch-check) | A glass ball falls into its real check-state gate; the mechanical latch closes and reopens on reversal. |
| 4 | [Double Detent](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-double-detent) | Three native choices move a sea-glass bead to its exact recessed well. |
| 5 | [Roll Hold](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-roll-hold) | A glass sphere charges during a real 700 ms hold; release activates only after the threshold. |
| 6 | [Rail Stepper](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-rail-stepper) | A glass bead moves between engraved detents as a real bounded integer changes. |
| 7 | [Pendulum Balance](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-pendulum-balance) | A mechanical beam tilts according to a real conserved 100-unit allocation. |
| 8 | [Split Track](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-split-track) | Independent constrained native bounds move two glass beads that never cross. |
| 9 | [Disc Token Choice](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-disc-token-choice) | Three original glass discs physically seat as actual token IDs are selected. |
| 10 | [Loop Reticle](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-loop-reticle) | A glass reticle orbits the exact native 0–360° angle, with direct pointer and keyboard control. |
| 11 | [Stop Gate](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-stop-gate) | A gate closes only when the supplied reading actually exceeds the selected threshold. |
| 12 | [Magnetic Undo](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-magnetic-undo) | A glass bead returns to a genuinely preserved previous local value. |
| 13 | [Return Orbit](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-return-orbit) | A glass bead follows actual back and redo through supplied local history. |
| 14 | [Snap Confirm](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-snap-confirm) | Two glass halves seat into one sphere on real local confirmation and reverse on revocation. |
| 15 | [Cancel Chute](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-cancel-chute) | The glass ball follows actual cancellation and restoration of a local pending action. |
| 16 | [Push Release](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-push-release) | A glass plunger compresses only while a genuine momentary input is pressed. |
| 17 | [Twin Tap](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-twin-tap) | The bead travels through two detents only on real successive native taps within 1.2 seconds. |
| 18 | [Repeat Press](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-repeat-press) | An actual bounded count fills a marble tray while a press is held, then stops upon release. |
| 19 | [Focus Shutter](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-focus-shutter) | A glass shutter hides or returns actual secondary slotted content with the native focus preference. |
| 20 | [Reveal Window](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-reveal-window) | Glass-ball shutters expose genuine supplied disclosure content and reverse on close. |
| 21 | [Hide Lens](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-hide-lens) | An opaque moving lens masks actual supplied text visually, not as encryption. |
| 22 | [Bookmark Bead](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-bookmark-bead) | The glass bookmark token docks precisely on a genuine native bookmark state. |
| 23 | [Mute Clutch](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-mute-clutch) | The clutch separates on real mute preference, optionally controlling a caller-supplied media element. |
| 24 | [Lock Cam](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-lock-cam) | A glass cam rotates and shackle seats to reflect actual local lock preference. |
| 25 | [Pin Socket](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-pin-socket) | A glass-headed pin seats into its socket following genuine native pinned state. |
| 26 | [Retry Bearing](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-retry-bearing) | A bearing rotates only during a real caller-supplied asynchronous operation, reporting the actual outcome. |
| 27 | [Refresh Turbine](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-refresh-turbine) | A glass turbine turns with actual refresh request events and activation count. |
| 28 | [Play Freeze](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-play-freeze) | A glass orb advances only during actual local monotonic playback, and freezes on pause. |
| 29 | [Reset Spring](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-reset-spring) | An actual accumulated local charge compresses a working spring indicator and releases to zero. |
| 30 | [Press Momentum](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-press-momentum) | Measured hold duration determines the actual 0–100 committed intensity on release. |
| 31 | [Three-Well Choice](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-three-well-choice) | One glass selection bead travels vertically to a real native depth choice. |
| 32 | [Five-Well Rating](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-five-well-rating) | Five original amber wells fill according to actual native integer rating. |
| 33 | [Half-Step Rating](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-half-step-rating) | The optical glass wells fill exactly to the actual native half-step rating. |
| 34 | [Direction Compass](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-direction-compass) | A magnetic glass needle points to the real cardinal heading selected by native radio. |
| 35 | [Nine-Point Anchor](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-nine-point-anchor) | The glass reticle moves to exact native 3×3 anchor coordinates. |
| 36 | [Multi-Bead Select](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-multi-bead-select) | Individual glass tokens seat into separate wells according to true checkbox selections. |
| 37 | [Select All Tray](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-select-all-tray) | A master native checkbox reflects mixed or complete selection of actual glass beads. |
| 38 | [Mixed State Clutch](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-mixed-state-clutch) | A glass clutch cycles real native unchecked, indeterminate and checked states. |
| 39 | [Token Radio](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-token-radio) | Caller-supplied token records are selectable through genuine single-selection native radios. |
| 40 | [Color Lens Choice](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-color-lens-choice) | Actual native hex selection refracts the original glass lens with the chosen color. |
| 41 | [Theme Disc](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-theme-disc) | A glass disc and real palette sample follow light, dark or system auto preference. |
| 42 | [Typeface Sample](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-typeface-sample) | A glass magnifier travels across text as its actual system typeface changes. |
| 43 | [Locale Ring](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-locale-ring) | Real Intl number and date formatting follows the selected native locale. |
| 44 | [Currency Formatter](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-currency-formatter) | A glass coin changes with real currency formatting, never exchange-rate conversion. |
| 45 | [Unit Converter](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-unit-converter) | A glass ruler changes scale as the true canonical length converts across units. |
| 46 | [Priority Weight](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-priority-weight) | A weighted glass rocker reflects native low, normal and high priority. |
| 47 | [Status Socket](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-status-socket) | A glass contact seats into the chosen status socket. |
| 48 | [Icon Selector](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-icon-selector) | The selected glyph is etched onto an optical bead that rotates between choices. |
| 49 | [Badge Picker](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-badge-picker) | A glass stamp prints the actual selected badge on a local medallion. |
| 50 | [Avatar Lens](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-avatar-lens) | An optical lens flips between original SVG avatar choices. |
| 51 | [Tag Tray](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-tag-tray) | Native multi-selection tags seat individual glass chips into a tray. |
| 52 | [Weekday Rail](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-weekday-rail) | Recurring weekday checkboxes roll selected beads into the weekly track. |
| 53 | [Size Ring](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-size-ring) | A glass specimen expands to the exact chosen pixel diameter. |
| 54 | [Aspect Frame](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-aspect-frame) | Optical glass jaws shape a preview to the actual selected aspect ratio. |
| 55 | [Speed Profile](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-speed-profile) | The marble traverses a real sample track at the selected duration. |
| 56 | [Intensity Preset](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-intensity-preset) | The glass iris visibly follows the selected normalized light intensity. |
| 57 | [Fine Rail Slider](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-fine-rail-slider) | A glass vernier thumb sets exact hundredths on a native continuous range. |
| 58 | [Two-Axis Tilt Pad](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-two-axis-tilt-pad) | Drag a glass sphere across a calibrated plane or adjust signed X/Y values with native sliders. |
| 59 | [Hue Refraction](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-hue-refraction) | The optical dial selects actual hue degrees through a pointer gesture or native keys. |
| 60 | [Saturation Depth](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-saturation-depth) | The vertical glass bead changes actual HSL saturation as it travels. |
| 61 | [Lightness Iris](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-lightness-iris) | An optical iris expands with real HSL lightness from black to white. |
| 62 | [Opacity Lens](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-opacity-lens) | A real alpha value changes glass transparency over a checkerboard. |
| 63 | [Contrast Gauge](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-contrast-gauge) | Native color inputs calculate the WCAG relative-luminance contrast and move a glass indicator. |
| 64 | [Optical Zoom](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-optical-zoom) | A clipped glass lens scales the original target to the actual selected zoom. |
| 65 | [Angle Detent](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-angle-detent) | The rotating glass cam seats at actual 45-degree increments. |
| 66 | [Coordinate Grid](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-coordinate-grid) | A glass token moves to a selected integer column and row on a 5×5 native radio grid. |
| 67 | [Distance Counter](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-distance-counter) | Glass odometer drums roll with real canonical meter increments and reversible distance steps. |
| 68 | [Quantity Cylinder](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-quantity-cylinder) | A glass magazine fills exactly one sphere per selected integer quantity. |
| 69 | [Volume Resonator](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-volume-resonator) | Optical rings follow real media volume without starting audio playback. |
| 70 | [Speed Scale](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-speed-scale) | The calibrated needle follows canonical km/h and calculates true mph. |
| 71 | [Temperature Column](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-temperature-column) | A glass column rises with Celsius setting and converts to Fahrenheit. |
| 72 | [Percent Tube](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-percent-tube) | A real percent range drives a fluid meniscus from empty to full. |
| 73 | [Capacity Split](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-capacity-split) | Exactly twelve glass units move reversibly between two shared vessels. |
| 74 | [Threshold Gate](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-threshold-gate) | A real hysteresis gate opens at an upper threshold and closes at a lower threshold. |
| 75 | [Step Quantizer](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-step-quantizer) | The glass bead snaps to the nearest real increment while preserving the original reading. |
| 76 | [Frame Nudge](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-frame-nudge) | The glass frame moves by actual signed pixel offsets from a fixed origin. |
| 77 | [Cell Grid Size](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-cell-grid-size) | Native row and column selectors rebuild the exact number of optical cells. |
| 78 | [Gap Caliper](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-gap-caliper) | Two glass jaws move apart by the actual chosen pixel gap. |
| 79 | [Radius Cam](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-radius-cam) | A calibrated glass die changes its actual CSS corner radius in pixels. |
| 80 | [Text Scale](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-text-scale) | The specimen displays its actual selected pixel font size. |
| 81 | [Line Spacing](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-line-spacing) | The measuring rails and text rhythm follow the actual numeric CSS line-height. |
| 82 | [Rotation Plate](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-rotation-plate) | An engraved glass plate rotates by the actual selected degree value. |
| 83 | [Magnification Ring](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-magnification-ring) | The optical ring compares the original target with a real magnified specimen. |
| 84 | [Pan Carriage](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-pan-carriage) | Drag the illustrated scene under its glass aperture or set exact horizontal and vertical offsets. |
| 85 | [Crop Jaws](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-crop-jaws) | Two bounded jaws clip the actual original landscape to the selected horizontal interval. |
| 86 | [Precision Decimal](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-precision-decimal) | The mechanical drums display integer-backed hundredths without accumulated floating-point errors. |
| 87 | [Pressure Preference](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-pressure-preference) | The glass press follows the selected local normalized pressure preference, not a sensor reading. |
| 88 | [Relative Gain](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-relative-gain) | The scope changes an illustrated waveform by the actual linear gain corresponding to selected decibels. |
| 89 | [Signed Offset](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-signed-offset) | A centered glass bead translates by an exact signed pixel offset. |
| 90 | [Unit Range](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-unit-range) | Two real bounds retain canonical centimeters while the display converts independently. |
| 91 | [Accordion Pivot](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-accordion-pivot) | One actual slotted section opens at a time; each glass pivot rotates with expansion. |
| 92 | [Disclosure Hinge](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-disclosure-hinge) | A glass hinge turns with actual native details content and reverses on Escape. |
| 93 | [Drawer Bearing](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-drawer-bearing) | A glass bearing travels along its rail as local drawer content opens or retracts. |
| 94 | [Drop Menu](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-drop-menu) | A glass latch opens an actual keyboard-operable single-choice menu. |
| 95 | [Context Funnel](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-context-funnel) | A category selection filters actual host-supplied records and reveals matching glass beads. |
| 96 | [Tooltip Shutter](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-tooltip-shutter) | A real accessible tooltip opens with focus or hover and dismisses with Escape or tap. |
| 97 | [Breadcrumb Path](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-breadcrumb-path) | Glass markers highlight the actual selected navigable fragment path. |
| 98 | [Page Wheel](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-page-wheel) | The glass wheel rotates to the real bounded page number. |
| 99 | [Mobile Nav Gate](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-mobile-nav-gate) | A mechanical gate opens actual fragment links with native keyboard dismissal. |
| 100 | [Search Aperture](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-search-aperture) | An optical iris opens as real local search matches host-provided labels. |
| 101 | [Suggestion Track](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-suggestion-track) | Editable native input with an accessible local suggestions list and keyboard selection. |
| 102 | [History Return](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-history-return) | A glass marker follows real local back and forward history, including branching. |
| 103 | [History Advance](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-history-advance) | A glass marker advances and reverses through actual user-supplied recorded steps. |
| 104 | [Scroll Return](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-scroll-return) | A glass bearing moves as a real scroll position jumps to top and restores. |
| 105 | [Skip Focus](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-skip-focus) | The glass route represents an actual successful keyboard-focus jump. |
| 106 | [Section Compass](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-section-compass) | The glass compass points to an actual selected local section link. |
| 107 | [Page Dial](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-page-dial) | Enter a real page number or use a native slider to move the optical dial. |
| 108 | [Step Trail](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-step-trail) | The glass trail shows true completed prerequisites and reversible ordered step state. |
| 109 | [Carousel Rail](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-carousel-rail) | Three original illustrated slides move under real bounded carousel navigation. |
| 110 | [Pager Gauge](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-pager-gauge) | Page size determines actual page count and visible record interval. |
| 111 | [Filter Clear](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-filter-clear) | Clears true selected facets and restores the exact previous selection on Undo. |
| 112 | [Horizontal Tab Rail](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-horizontal-tab-rail) | A glass bead slides along actual horizontal accessible tabs. |
| 113 | [Vertical Tab Rail](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-vertical-tab-rail) | The glass bead descends a shaft as the selected real vertical panel changes. |
| 114 | [Anchor Lift](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-anchor-lift) | A glass lift moves with named sections as an actual local scroll container changes position. |
| 115 | [Overflow Cluster](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-overflow-cluster) | A glass cluster reveals real local action selections and emits action events for host handling. |
| 116 | [Count Down](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-count-down) | A real monotonic countdown empties a glass dial, with pause and reset. |
| 117 | [Stopwatch Ring](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-stopwatch-ring) | A glass marker travels with actual elapsed monotonic time and stops when paused. |
| 118 | [Split Marker](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-split-marker) | Records actual elapsed split timestamps and interval differences from monotonic time. |
| 119 | [Lap Socket](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-lap-socket) | Records and reverses real timed lap intervals with glass sockets. |
| 120 | [Progress Column](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-progress-column) | The glass column reflects an actual supplied progress value and native progress element. |
| 121 | [Complete Stage](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-complete-stage) | The glass socket latches actual local completion only when host readiness permits. |
| 122 | [Date Disc](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-date-disc) | An actual validated ISO civil date drives the day disc and calendar month length. |
| 123 | [Month Wheel](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-month-wheel) | The real month and configurable year determine actual month length and the optical marker. |
| 124 | [Year Drum](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-year-drum) | Four glass odometer drums show the chosen civil year and real leap-year day count. |
| 125 | [Time Dial](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-time-dial) | Clock hands rotate with the actual native minute-precision time value. |
| 126 | [Time Interval](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-time-interval) | A 24-hour glass dial displays the true duration of a civil time interval, including overnight. |
| 127 | [Week Compass](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-week-compass) | Native ISO week selection computes actual Monday and Sunday dates. |
| 128 | [Duration Nudge](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-duration-nudge) | Exact integer-minute changes drive the glass duration position and formatted display. |
| 129 | [Interval Selector](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-interval-selector) | The selected recurring interval computes actual intervals per hour without triggering background work. |
| 130 | [Schedule Preference](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-schedule-preference) | A glass marker highlights an actual selected civil time window preference. |
| 131 | [Recurrence Disc](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-recurrence-disc) | A glass orbit selects a real daily, weekly or calendar-month recurrence and computes next date. |
| 132 | [Repeat Days](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-repeat-days) | An orbital weekday chooser computes the next actual repeat dates after a reference. |
| 133 | [Calendar Step](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-calendar-step) | Move one actual civil date at a time, including leap-day and year transitions. |
| 134 | [Elapsed Display](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-elapsed-display) | Glass odometer drums display an actual host-supplied elapsed seconds value. |
| 135 | [Deadline Marker](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-deadline-marker) | The glass marker represents the true signed day difference from a supplied reference date. |
| 136 | [Transfer Progress](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-transfer-progress) | Host-supplied bytes control a real determinate or indeterminate progress display. |
| 137 | [Completion Tally](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-completion-tally) | Actual bounded completion count fills glass sockets with add/undo/reset. |
| 138 | [Compare Lens](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-compare-lens) | Two original illustrated views reveal the actual percentage selected with a native comparison slider. |
| 139 | [Film Scrubber](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-film-scrubber) | The selected real frame updates an original illustrated scene, with optional host media seeking. |
| 140 | [Trim In](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-trim-in) | The moving glass jaw marks the actual bounded start before an exclusive end. |
| 141 | [Trim Out](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-trim-out) | The right glass jaw marks an actual bounded exclusive end after the start. |
| 142 | [Frame Stepper](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-frame-stepper) | A glass film frame moves through exact bounded frame indices and frame-time conversion. |
| 143 | [Play Pause Lens](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-play-pause-lens) | A real local illustrated animation runs at monotonic frame timing and freezes on pause. |
| 144 | [Loop Toggle](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-loop-toggle) | A glass repeat switch sets actual local state and an optional supplied media loop property. |
| 145 | [Direction Reverse](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-direction-reverse) | Reverse the actual signed direction and step the glass frame in either direction. |
| 146 | [Timeline Lens](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-timeline-lens) | A glass timeline lens maps actual seconds to frame numbers with a bounded scrubber. |
| 147 | [Subtitle Shutter](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-subtitle-shutter) | A glass shutter reveals or restores actual caller-supplied captions. |
| 148 | [Image Fit Frame](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-image-fit-frame) | A porcelain frame changes actual SVG viewport fit sizing of an original illustration. |
| 149 | [Caption Anchor](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-caption-anchor) | A native position selector moves real slotted captions across a glass viewport. |
| 150 | [Layer Clutch](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-layer-clutch) | A translucent optical layer separates or returns with a real visibility switch. |
| 151 | [Focus Depth](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-focus-depth) | An optical reticle selects a real clear focal plane while other glass beads blur. |
| 152 | [Text Alignment](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-text-alignment) | A moving registration bead marks the actual alignment of supplied text. |
| 153 | [Text Case](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-text-case) | A glass type roller reversibly changes real CSS text case. |
| 154 | [Bold Latch](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-bold-latch) | A glass platen engages a real bold font weight and releases on reversal. |
| 155 | [Underline Rail](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-underline-rail) | A bead rolls along its rail as real text decoration is enabled or disabled. |
| 156 | [Font Weight](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-font-weight) | A pair of glass dies compress according to actual CSS font weight. |
| 157 | [Letter Tracking](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-letter-tracking) | Glass calipers indicate actual CSS letter spacing in half-pixel increments. |
| 158 | [Wrap Preference](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-wrap-preference) | A moving glass roller toggles actual text wrapping without deleting content. |
| 159 | [Character Counter](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-character-counter) | A glass fill rail counts real Unicode code points and reports over-limit input. |
| 160 | [Password Iris](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-password-iris) | A glass iris opens and closes actual password visibility; the demo hides submitted text. |
| 161 | [Copy Value](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-copy-value) | A glass stack seats when an explicit local clipboard write actually succeeds. |
| 162 | [Input Clear](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-input-clear) | The glass bead moves when actual input is cleared, then restores the preceding value on undo. |
| 163 | [Email Seal](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-email-seal) | A real email-format result seats the glass seal; it does not verify address ownership. |
| 164 | [URL Bridge](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-url-bridge) | Two glass bridge spans connect when the supplied HTTP(S) address has valid syntax. |
| 165 | [Number Entry](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-number-entry) | A native integer field moves a glass bead within real bounds and reports invalid input. |
| 166 | [Phone Format](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-phone-format) | Ten glass sockets fill with actual local numeric digits and display grouped formatting. |
| 167 | [Inventory Mask](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-inventory-mask) | Glass cells show the literal local inventory code and validate the AA-0000 pattern. |
| 168 | [Required Latch](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-required-latch) | A glass lock seats only when a real required local acknowledgement is checked. |
| 169 | [Validation Seal](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-validation-seal) | A glass seal seats in response to an actual supplied validation status. |
| 170 | [Reference Code](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-reference-code) | Six moving sockets show a genuine six-character local reference. |
| 171 | [Text Area](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-text-area) | A glass reading bead follows the actual logical line count of editable multiline text. |
| 172 | [Tag Entry](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-tag-entry) | Glass tokens represent normalized unique local tags with real add and remove. |
| 173 | [File Intake](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-file-intake) | A glass core seats when a real local File is selected; no upload. |
| 174 | [File Remove](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-file-remove) | A glass attachment token withdraws on actual local removal and restores the same file on undo. |
| 175 | [Extension Gate](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-extension-gate) | A glass gate opens only for the supplied allowed local filename extension. |
| 176 | [Image Attachment](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-image-attachment) | A glass frame reveals an actual decoded local image, with size and format limits. |
| 177 | [Text Import](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-text-import) | A glass reading bead moves when actual UTF-8 text is imported locally. |
| 178 | [JSON Validation](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-json-validation) | Two glass halves join when actual local JSON syntax parses. |
| 179 | [CSV Validation](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-csv-validation) | A glass grid represents parsed rows and columns and reports invalid CSV syntax. |
| 180 | [Text Download](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-text-download) | A glass bead rolls out when the browser requests an exact local UTF-8 download. |
| 181 | [JSON Download](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-json-download) | A glass parcel seats when a validated local JSON download is requested. |
| 182 | [CSV Download](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-csv-download) | An original porcelain sheet lifts when serialized local CSV is downloaded. |
| 183 | [Record Choice](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-record-choice) | Glass beads seat beside the actual unique caller-supplied record ID. |
| 184 | [Row Check](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-row-check) | Independent glass beads track actual selected record IDs without duplicates. |
| 185 | [Form Reset](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-form-reset) | A glass rewind button invokes genuine native reset of its associated form. |
| 186 | [Range Reset](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-range-reset) | A glass bead returns to its exact caller-supplied reference value. |
| 187 | [Focus Return](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-focus-return) | A glass bead moves with real focus transfer and return, including Escape. |
| 188 | [Drag Reorder](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-drag-reorder) | Move real glass tokens through an ordered list using pointer or keyboard, with bounded reversal. |
| 189 | [Keyboard Reorder](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-keyboard-reorder) | Native buttons and Alt-arrow keys reorder actual tasks while preserving focus. |
| 190 | [Chip Shift](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-chip-shift) | Shift the actual selected token left or right within a bounded ordered list. |
| 191 | [Item Swap](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-item-swap) | Two original glass balls exchange actual local record IDs and reverse on the next swap. |
| 192 | [Slot Allocation](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-slot-allocation) | Move two unique tokens among three sockets, with identities and capacity preserved. |
| 193 | [Capacity Counter](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-capacity-counter) | Glass sockets fill only for real bounded integer occupation. |
| 194 | [Add Record](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-add-record) | A glass bead seats for each actual unique local record within bounded capacity. |
| 195 | [Remove Confirm](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-remove-confirm) | A glass token moves to a gate for explicit confirmation before local removal. |
| 196 | [Undo Removal](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-undo-removal) | A glass token withdraws on local removal and is reinserted at its exact prior index on undo. |
| 197 | [Rename Draft](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-rename-draft) | A glass indicator marks an unapplied name; the actual stored name changes only on apply. |
| 198 | [Draft Save](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-draft-save) | A glass bead seats only when the local draft is explicitly committed to its snapshot. |
| 199 | [Draft Restore](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-draft-restore) | A glass return rail restores the exact supplied local snapshot to the editable draft. |
| 200 | [Editable Caption](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-editable-caption) | A live original scene shows real plain-text caption edits and hides empty captions. |
| 201 | [Record Search](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-record-search) | An optical lens reacts to real local record filtering, without network access. |
| 202 | [Stable Sort](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-stable-sort) | Glass tracks represent actual numeric records in stable ascending, descending or original order. |
| 203 | [Category Filter](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-category-filter) | Local category filtering seats only matching record tokens, preserving source data. |
| 204 | [Record Bookmark](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-record-bookmark) | Glass bookmark tokens seat only for real selected record IDs. |
| 205 | [Notice Dismiss](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-notice-dismiss) | An actual local notice slides out of view and returns on request. |
| 206 | [Notice Undo](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-notice-undo) | Restore the exact last dismissed local notice and original position. |
| 207 | [Checklist Review](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-checklist-review) | Glass checklist wells seat with actual completion and review is enabled only when ready. |
| 208 | [Checklist Reset](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-checklist-reset) | Clear actual checked IDs and undo to the exact preceding snapshot. |
| 209 | [Review Confirm](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-review-confirm) | A glass seal joins at real review, then changes state only on explicit confirmation. |
| 210 | [Review Revoke](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-review-revoke) | A glass approval seal lifts when its genuine local review is revoked and seats again on approval. |
| 211 | [Action History](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-action-history) | A glass timeline records actual local action labels, back/forward and branch truncation. |
| 212 | [Selection Count](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-selection-count) | Glass beads show exact local selected-token count and real select-all and clear. |
| 213 | [Preference Group](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-preference-group) | Independent glass switches toggle actual local boolean settings without changing system settings. |
| 214 | [Snapshot Store](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-snapshot-store) | A glass bead seats on explicit local snapshot storage; restore preserves exact saved text. |
| 215 | [Value Restore](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-value-restore) | A glass bead moves through actual bounded edits and restores the exact previous value. |
| 216 | [Review Summary](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-review-summary) | Glass selection beads update actual integer-backed local subtotal and item count. |
| 217 | [Final Review](https://brajesh31-dev.github.io/marble-flux-controls/demo.html?control=marble-final-review) | A glass seal joins only after review of exact material and quantity, then confirms or revokes locally. |

## Use in any website
Download a single module, load it with `type="module"`, and use its custom element inside your real form.

```html
<script type="module" src="./marble-track-toggle.js"></script>
<form id="preferences">
  <marble-track-toggle name="enabled"></marble-track-toggle>
</form>
```

Read actual form values through the standard `FormData` API. See [API](docs/API.md) for value contracts and [command list](docs/COMMANDS.md) for every named package.

Each module is independent; it contains its own native controls, motion, style and original artwork. The complete library uses zero runtime dependencies. MIT · Brajesh Kumar.

## Development
Run `node tests/check.mjs`, install the pinned browser developer tooling, then `node tests/browser.mjs`. GitHub Pages deploys through Actions. Registry release is verified only after complete build and tests.

## Distribution and verification

- [Interactive Pages gallery](https://brajesh31-dev.github.io/marble-flux-controls/) — all 217 standalone live demo routes.
- [GitHub Actions](https://github.com/brajesh31-dev/marble-flux-controls/actions) — CI and deployment evidence.
- [GitHub releases](https://github.com/brajesh31-dev/marble-flux-controls/releases) — immutable archives and checksums once the release succeeds.
- [Release procedure](docs/RELEASE.md) — source tests, six browser groups, offline install verification and registry integrity gate.

For registry use, map the package scope to GitHub Packages and follow the individual install commands. Registry availability is confirmed by its release workflow; no public npmjs staging is performed.

### Design principles

| Principle | Implementation |
|---|---|
| Motion follows state | Physical motion corresponds to actual values, selections, edits or local outcomes. |
| Reversal | Moving back, clearing and undo work with the same control state rather than a separate decorative animation. |
| Local by default | No external requests, no dependencies, no fake background progress or remote validation. |
| Accessibility | Native inputs, labels, focus states and reduced-motion alternatives with documented interaction behavior. |
| Distribution | One source file per control; separate package archives and complete collection, tested through installation. |
