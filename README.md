# rrradio-next

Clean re-architecture of the rrradio **browser app** and **Chrome extension**.

This repo is **separate** from the live site (`antonalter/rrradio`) and the private source tree (`antonalter/rrradio-src`). Nothing here is deployed to production until Anton says yes.

Live product rules (from PRODUCT.md) still hold:

- YouTube player is never covered, never under opacity, always ≥ 200×200 and playable.
- No listener data on servers. Browser id is random localStorage only.
- Live (clock-curated air) and For-you (personal ride) coexist.
- 7 stations, 42 places. Same key map as the extension.
- Four UI levels: Player → Metro ride → City game → Diggers’ lab.

## Why this repo exists

The live codebase grew organically (game JS modules, extension patch pipeline, radio server, design library). It works. This project is the place to:

1. Separate concerns into clear packages.
2. Make the shared player core usable from site, extension, and future native shells.
3. Keep the artistic language (thin lines, station colour, tunnel, halls) while making the code navigable.

## Structure

```
rrradio-next/
├─ packages/
│   ├─ core/          # shared player state, air clock, me/tailor, keys, signals
│   ├─ player-ui/     # L1 player + constellation map (no WebGL)
│   ├─ ride/          # L2 tunnel + queue strip
│   ├─ city/          # L3 WebGL rooms, cruise, props, people (port of game/)
│   ├─ extension/     # Chrome MV3 side panel that consumes core + player-ui
│   └─ design/        # tokens, station colours, type, motion
├─ apps/
│   ├─ web/           # static site shell (GitHub Pages candidate)
│   └─ extension/     # built extension zip target
├─ docs/
│   ├─ ARCHITECTURE.md
│   ├─ KEYS.md
│   ├─ STATIONS.md
│   └─ MIGRATION.md
└─ scripts/
```

## Status

- [x] Repo + architecture
- [ ] `packages/core` — player state machine, air schedule, signals
- [ ] `packages/player-ui` — minimal L1
- [ ] Extension shell that uses the same core
- [ ] Port of city/rooms (L3) only after L1+L2 are solid

## Rules for this repo

1. No secrets, no admin keys, no live YouTube session hijacking.
2. Prefer small, named modules over one 80k-line file.
3. Every control hides when idle; comes back on pointer/key.
4. Station colour is the only strong accent. Typography: thin + mono labels.
5. Anton approves anything that would replace live `/game/` or the published extension zip.

## Link

https://github.com/antonalter/rrradio-next
