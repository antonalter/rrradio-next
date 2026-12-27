# Architecture

## Goals

1. **One core, many shells.** Site, extension side panel, Telegram webview, and later native wrappers all drive the same state machine.
2. **Levels are layers, not separate apps.** L1 Player is always present. L2 Ride and L3 City add spatial UI on top of the same queue and air.
3. **YouTube stays honest.** The iframe is a first-class citizen. Layout never draws over it. Size never drops below 200×200 while active.
4. **Signals stay local.** Love / Never / Not the vibe / Focus / Depth write only to localStorage (and optionally to a future opt-in Deepot). No server-side listener profiles by default.

## Packages

### `packages/core`

- `Player` — play/pause, seek, volume, mute, current track, queue.
- `Air` — clock-driven schedule per station/place (`air.js` logic, pure).
- `Me` — personal ride tuning (Core / Orbit / Drift / Void) and signal store.
- `Keys` — single key map used by game and extension.
- `Stations` — the 7 keys + place graph + colours.

No DOM. No WebGL. Runnable in workers and in the extension background if needed.

### `packages/player-ui`

L1: cover, title, artist, transport, queue strip, constellation map (SVG/canvas).
Idle-hide chrome. Focus / Not the vibe / Love / Never as the primary cross.

### `packages/ride`

L2: tunnel metaphor + horizontal queue as a track strip. Swipe along the strip = queue move. Station portals as colour rings.

### `packages/city`

L3: WebGL room engine (port of `rrsites.js` + rooms + cruise + props + people). Only after L1/L2 are stable and shareable.

### `packages/extension`

MV3 side panel. Imports `core` + `player-ui`. Same keys. Optional thin ride view.
Build produces the public zip; digger/owner builds stay private and out of this repo.

### `packages/design`

Tokens: ink, station HSL, type scale (Geologica / Roboto Flex / Martian Mono), motion (tunnel, portal, idle fade).

## Data flow

```
YouTube iframe  ↔  Player (core)  ↔  Air / Me
                      ↓
              player-ui / ride / city
```

Signals and depth preferences never leave the device unless the user opts into Deepot later.

## Migration path

See `docs/MIGRATION.md`. Live code stays the source of truth until a level is feature-complete here and Anton signs off.
