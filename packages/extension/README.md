# Extension (MV3)

Side panel that imports `@rrradio/core` and `@rrradio/player-ui`.

Same key map. Same signals. Same YouTube visibility rules.

Build pipeline and private digger/owner variants stay in `rrradio-src`. This package is the clean public surface only.

## Planned layout

```
extension/
  manifest.json
  sidepanel.html
  sidepanel.js      # mounts player-ui + core
  background.js
  icons/
```

Do not publish a zip from this repo until Anton approves feature parity with the live extension.
