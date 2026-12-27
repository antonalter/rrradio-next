/**
 * Personal ride + local signals. Everything stays in localStorage unless Deepot is opted in later.
 */

const STORAGE_KEY = 'rr-signals-next';
const DEPTHS = ['core', 'orbit', 'drift', 'void'];

export function createMe({ storage = globalThis.localStorage } = {}) {
  let signals = load(storage);
  let depth = signals.depth || 'orbit';

  function load(s) {
    try {
      return JSON.parse(s?.getItem(STORAGE_KEY) || '{}') || {};
    } catch {
      return {};
    }
  }

  function save() {
    try {
      storage?.setItem(STORAGE_KEY, JSON.stringify({ ...signals, depth }));
    } catch {}
  }

  return {
    depth() {
      return depth;
    },
    setDepth(d) {
      if (DEPTHS.includes(d)) {
        depth = d;
        save();
      }
    },
    cycleDepth() {
      const i = DEPTHS.indexOf(depth);
      depth = DEPTHS[(i + 1) % DEPTHS.length];
      save();
      return depth;
    },
    love(trackId) {
      signals.love = signals.love || {};
      signals.love[trackId] = Date.now();
      save();
    },
    never(trackId) {
      signals.never = signals.never || {};
      signals.never[trackId] = Date.now();
      save();
    },
    notVibe(trackId) {
      signals.notVibe = signals.notVibe || {};
      signals.notVibe[trackId] = Date.now();
      save();
    },
    focus(on = true) {
      signals.focus = !!on;
      save();
    },
    snapshot() {
      return { depth, signals: { ...signals } };
    },
  };
}
