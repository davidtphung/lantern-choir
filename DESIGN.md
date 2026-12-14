# Lantern Choir · Game design

**Player promise:** You can become part of a choir without knowing the name of a single note.

## First principles

1. Matching requires a reference. Sing the target and show its position. A letter alone assumes music literacy.
2. A gesture should have one predictable effect. Vertical movement changes pitch. Horizontal movement changes tone. Time spent holding opens new voices. Release sends the wave.
3. Distinguish three events: joining the chord, releasing energy, and reaching the shrine. The luminous tether, traveling ring and wave counter each explain one event.
4. The player controls intensity. A simple match is sufficient. A longer hold adds an instrument, not extra credit. Prayer and listening require no performance at all.

## Mechanics → dynamics → aesthetics

Mechanics are the rules the software enforces. Dynamics are the patterns that can emerge when people play. Aesthetics are the intended feelings, not measured player outcomes.

- **Tuning fork.** A near match on an open beat pulls the tone into tune. The release threshold is slightly more forgiving than the entry threshold. A player can correct by ear and then relax their hand. The intended feeling is recognition.
- **Bellows.** A locked note sustains a three-part response. The pipe organ opens progressively. Two further beats unlock a six-note Worship Harp sweep inspired by Psalm 33:2. Players can choose a short pulse or wait for a fuller response. The intended feeling is agency without time pressure.
- **Lyre.** After the first level, lateral travel crosses five string zones. Staying on one string does not repeatedly strike it. Players can explore melodies over the same chord. The intended feeling is discovery.
- **Procession.** A wave in flight counts only when it arrives. Each of the first four distinct clears adds a light; replaying one cannot duplicate it. The last room brings the choir together. The intended feeling is belonging.
- **Sanctuary.** In The Quiet, a circular organ marks the playable space. Removing outward velocity while preserving tangential velocity lets the player glide around the edge rather than bounce or hit a fail state. The intended feeling is safety.

## Level score

Each hold starts at D. Arrow taps are semitones relative to D, not to the previous note. Slide instead on touch.

1. **Ash Nave · D, E.** Hold still, release, then hold and tap ↑ twice. Two arrivals unlock the lyre and the first companion.
2. **Glass Sea · C, E, F♯.** ↓2, ↑2, ↑4. Introduce horizontal strumming while sustaining the lower note.
3. **Bone Orchard · E, D, C.** ↑2, center, ↓2. The descending line invites longer organ swells.
4. **Solar Throne · C, E, G, D.** ↓2, ↑2, ↑5, center. The longest phrase ends where the first began.
5. **The Quiet · D.** One wave gathers the choir. The challenge falls deliberately. Explore is optional.

## Systems and feedback

The audio clock sets 96 BPM. A beat is 625 ms. Charge reaches the minimum after 825 ms. A valid pitch inside the timing window locks to the target. From lock, another 1.25 seconds charges the harp. Arrival takes 625 ms of active simulation time. A short or mistuned release gives an echo, never a deduction.

**Correction loop:** hear a mismatch → move → hear the interval close → lock. If players repeatedly overshoot, test larger pitch tolerance before adding more text.

**Growth loop:** complete a phrase → gain a light or instrument → experiment longer → hear new sounds. The limit of five lights and the quieter backing mix while locked keep feedback legible.

**A failure to avoid:** if an immediate release and a powered release awarded different wave counts, rushing would compete with listening. Both grant exactly one wave. Chance affects accompaniment, never the target or the reward.

## Product life cycle · example: the harp

1. **Discover.** Ask a first-time player to show when a wave is ready. Observe whether the lock is legible before explaining the optional instrument.
2. **Prototype.** Compare a regular D with a sustained D. The player should hear both the swelling pipes and the plucked release, even without the caption.
3. **Produce.** Author intervals, envelope lengths, spark behavior and the second ring together. Bind them to a single energy value.
4. **Release.** Check types and the static build, play through all levels, and verify both short and sustained holds. Publish the tested tree and confirm HTTPS and asset paths.
5. **Operate.** Proposed playtest measures: first-wave time, correct identification of the harp, successful recovery after a miss, and frame time on real phones. No player analytics are implied.
6. **Revise or retire.** If users mistake the harp for a requirement, change the cue and retest. Keep source and the previous published tree available for rollback.

## Supply chain · example: one playable note

- **Inputs and permissions.** Original interval choices, synthesis parameters, prayer texts, generated cover art and OFL typography. Track attribution in `SCORE.md`. Any future sampled choir needs explicit recording, reuse and training permissions; the current instrument uses no recorded singers.
- **Asset preparation.** `scripts/sculpt.mjs` turns procedural geometry into five Meshopt streams and KTX2 grain. `scripts/frame.mjs` produces responsive art. Ship each stream with its compatible decoder and check all five URLs.
- **Assembly.** A locked npm install feeds Astro and Vite. GLSL, TypeScript, local fonts and the public assets become a static site. A clean browser must load the subpath, not merely the domain root.
- **Distribution.** `main` is the source of truth. `gh-pages` carries only the compiled release. GitHub Pages serves the HTML and content-hashed bundles. If a bad build ships, publish a new commit restoring the last working Pages tree.
- **Performance.** On the player's device, keyboard, touch or optional mic pitch becomes a frequency. The oscillator bank, spatial mix, reverb and limiter feed the speakers. The analyser feeds the visual response. Raw mic samples are not sent to the host.
- **Return path.** A report of “no sound” first needs an autoplay, mute and output-device check. A report of “cannot progress” needs the target, lock, release and arrival checked separately. They are different failures.
