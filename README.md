# Lantern Choir

[Play Lantern Choir](https://sere.davidtphung.com/lantern-choir/) · [Source](https://github.com/davidtphung/lantern-choir)

Built by NLT143 RESEARCH and [@davidtphung](https://x.com/davidtphung). Read the [game design, level walkthrough and production lifecycle](DESIGN.md).

A five-realm musical flight through the void. The static Astro 6.3 shell mounts one client-only React island. Three.js renders the world and a custom HDR compositor; Zustand handles progression, GSAP and Lenis direct motion and scrolling, and Web Audio and Tone.js create the score. No API keys or external asset services are needed.

## Run locally

Run these commands in `lantern-choir/`, **not** in the parent Next.js app. Use Node 22.12+ or Node 24 and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Astro. Use a WebGL 2 browser with hardware acceleration. Localhost and HTTPS support the optional microphone. Browsers without WebGL get a static illustrated introduction.

## Advent reflections

Select **Advent reflections** on the title screen for a quiet alternative to the adventure. Choose Hope, Peace, Joy or Love, then Prayer, Reflection or Listen. There is no timing challenge, warp or flash. Listen removes the words and leaves the ambient electronic choir. Use the arrows beside the sanctuary number to step through all 1,000 locations, or use the four keyboard arrows to travel on a wrapping 40 × 25 grid. Escape returns to the opening. Only the last sanctuary number is saved in local storage.

`src/config/advent.ts` assigns stable coordinates, architecture, tuning and breath cycles. Each 250-site region pairs five original prayers with five reflection questions. These texts recur across the region. `AdventWorld.ts` draws a moving seven-by-seven neighborhood, so the number of active meshes does not increase with the number of locations visited. See [SCORE.md](SCORE.md) for the ten-voice score.

## Play

1. Choose **Enter the Void**. For keyboard-only play, Tab to the button, then press Enter. The audio graph is created by this action.
2. Drift with the pointer, touch or WASD. Hold the screen, mouse or Space to sing. Each phrase starts from D. Slide vertically, turn the wheel, hold W/S, or tap ↑/↓ one semitone at a time. In mic mode, hum instead, still holding to sing. Octaves are interchangeable.
3. Bring the pitch marker to the diamond. Release in harmony to send a wave. A miss costs nothing. In Ash Nave, send D by holding still, then E by holding Space and tapping ↑ twice. The first crossing offers motion and flash controls. Escape opens the menu; visited realms can be replayed. Progress lasts for this page session.
4. Hold in harmony for two extra beats to open the pipe organ and charge the Worship Harp. Release to strum. Once you clear Ash Nave, sweep horizontally or hold ← / → while locked to play a five-string lyre. Each of the first four clears adds a companion lamp.
5. After the final chord, choose **Explore**. Steer with your pointer or ← / →; use WASD to move, Q/E to descend/ascend and Shift to boost. The ring of organ pipes marks the edge of The Quiet.

Flashing light and rapid movement occur in the default crossing. For a fade without flashes, enable **Reduced motion**. The OS preference is used at launch.

## Build and test

```sh
npm run check
npm run build
npm run preview -- --port 4340
```

In another terminal, from this same directory:

```sh
npx playwright install chromium --only-shell
node tests/cover.mjs
node tests/advent.mjs
node tests/keyboard.mjs
npm test
```

`URL` overrides `http://localhost:4340`. Tests cover the intro at two viewport sizes, settings, non-WebGL fallback, keyboard pitch, reduced-motion crossing, realm replay, autoplay, audio analysis and a 13-note run through the finale. Screenshots go to `tests/` and are ignored by Git. Headless software WebGL is useful for correctness, not frame-rate benchmarks.

## Deploy

GitHub Pages serves the root of `gh-pages`. `main` contains the source. To publish a new build from a clean working copy with push access:

```sh
npm ci
npm run check
SITE_BASE=/lantern-choir/ npm run build -- --outDir pages-build/lantern-choir
npx gh-pages -d pages-build/lantern-choir --dotfiles
```

Keep `.nojekyll` in the published files so Pages serves the `_astro` bundles. Publishing is a separate step from pushing `main`.

### Optional Vercel deployment

`dist/` is a complete static site. Vercel needs an available project slot. From this directory with the Vercel CLI installed:

```sh
vercel login
vercel link --yes --project lantern-choir --scope YOUR_TEAM_SLUG
vercel deploy --prod
```

Confirm the linked project is **lantern-choir**. For Git deployments use the repository root, Astro as the framework, `npm run build` as the command and `dist` as output. The checked-in `vercel.json` sets these build defaults. Leave `SITE_BASE` unset when serving from the domain root.

## Tuning

`src/config/realms.ts` defines the palettes, fog, dust, architecture, colossi, path bends, melody (semitones from D4), roots and stem sets. `src/config/tuning.ts` sets global defaults:

- `warpDuration` scales the entire 8.5-second timeline including the audio sweep. Keep it between 6 and 9. `maxFov` and `streakLength` control launch strength.
- `bloom` sets highlight gain. `particles` and `streaks` allocate buffers at creation. Auto quality samples two-second windows and reduces DPR, post effects, particles, reflection resolution and tunnel iterations when the frame rate drops.
- `damping` controls drift response. `pitchTolerance` is a fraction of the seven-semitone control range. `chargeTime` is in seconds.
- `master`, `voice`, `stems` and `warp` are linear gain values. Check with headphones at low volume before raising them.

During development, press backtick or `~` to toggle live controls. Edit the config to persist changes. See [SCORE.md](SCORE.md) for the composition, synthesis and asset inventory. Rebuild the cover crops with `node scripts/frame.mjs`.

## Next polish

- Profile GPU frame times on integrated graphics and physical iOS and Android devices, especially during the mirror pass.
- Tune microphone thresholds with different vocal ranges, room noise and device echo cancellation.
- Test the crossing and pitch hints with motion-sensitive and keyboard-only players.
