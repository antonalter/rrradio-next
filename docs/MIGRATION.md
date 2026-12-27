# Migration from live code

## Do not

- Replace `/game/` or the published extension zip from this repo without Anton’s explicit yes.
- Copy secrets, admin keys, or digger builds here.
- Break the YouTube visibility rules while porting UI.

## Order of work

1. **Core** — extract pure state + air schedule + signals from `air.js` / `me.js` / `trial.js` / key handling.
2. **Player UI (L1)** — recreate the control cross and constellation map with design tokens.
3. **Extension** — side panel on top of core + L1; same keys.
4. **Ride (L2)** — tunnel + queue strip.
5. **City (L3)** — port WebGL kit only when the layers above are solid and shareable.

Each level is demoable on its own. Live remains the reference until a cutover is approved.
