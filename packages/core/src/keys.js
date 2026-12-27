/** Shared key map. */

export const KEYMAP = {
  ' ': 'toggle',
  k: 'toggle',
  n: 'next',
  h: 'back',
  arrowleft: 'seek-back',
  arrowright: 'seek-fwd',
  home: 'restart',
  arrowup: 'vol-up',
  arrowdown: 'vol-down',
  u: 'mute',
  l: 'love',
  b: 'not-here',
  m: 'not-vibe',
  f: 'focus',
  g: 'know',
  y: 'deepot',
  o: 'all-places',
  '1': 'station-1',
  '2': 'station-2',
  '3': 'station-3',
  '4': 'station-4',
  '5': 'station-5',
  '6': 'station-6',
  '7': 'station-7',
  '[': 'depth-down',
  ']': 'depth-up',
  i: 'info-track',
  q: 'queue',
  r: 'info-place',
  c: 'map',
  s: 'settings',
  '?': 'help',
  p: 'platform',
  t: 'ticket',
  w: 'walk',
  a: 'turn-left',
  d: 'turn-right',
  escape: 'close',
};

export function matchKey(event) {
  const k = (event.key || '').toLowerCase();
  return KEYMAP[k] || null;
}
