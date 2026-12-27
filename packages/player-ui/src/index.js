/**
 * L1 Player UI shell.
 * Expects a mount node and a core player + me instance.
 * Does not create the YouTube iframe — parent must provide a visible ≥200×200 player host.
 */

import { stationOrder, stationColour } from '../../core/src/stations.js';
import { matchKey } from '../../core/src/keys.js';

export function mountPlayerUI(root, { player, me, onAction } = {}) {
  root.innerHTML = '';
  root.classList.add('rr-player-ui');

  const chrome = document.createElement('div');
  chrome.className = 'rr-chrome';
  chrome.innerHTML = `
    <div class="rr-cross">
      <button type="button" data-act="focus" title="Focus">Focus</button>
      <button type="button" data-act="toggle" class="rr-play" title="Play / pause">▶</button>
      <button type="button" data-act="not-vibe" title="Not the vibe">Not the vibe</button>
      <button type="button" data-act="back" title="Back">⟵</button>
      <button type="button" data-act="next" title="Next">⟶</button>
      <button type="button" data-act="love" title="Love">♥</button>
      <button type="button" data-act="never" title="Never">×</button>
    </div>
    <div class="rr-meta">
      <div class="rr-title"></div>
      <div class="rr-artist"></div>
    </div>
    <svg class="rr-map" viewBox="0 0 200 120" aria-hidden="true"></svg>
  `;
  root.appendChild(chrome);

  const titleEl = chrome.querySelector('.rr-title');
  const artistEl = chrome.querySelector('.rr-artist');
  const map = chrome.querySelector('.rr-map');
  drawConstellation(map);

  let idleTimer;
  function poke() {
    root.dataset.idle = '0';
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      root.dataset.idle = '1';
    }, 2200);
  }
  root.addEventListener('pointermove', poke);
  root.addEventListener('keydown', poke);
  poke();

  chrome.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    if (act === 'toggle') player?.toggle();
    if (act === 'next') onAction?.('next');
    if (act === 'back') onAction?.('back');
    if (act === 'love' && player?.get().track) me?.love(player.get().track.id);
    if (act === 'never' && player?.get().track) me?.never(player.get().track.id);
    if (act === 'not-vibe' && player?.get().track) me?.notVibe(player.get().track.id);
    if (act === 'focus') me?.focus(true);
    onAction?.(act);
    poke();
  });

  window.addEventListener('keydown', (e) => {
    const act = matchKey(e);
    if (!act) return;
    e.preventDefault();
    if (act === 'toggle') player?.toggle();
    onAction?.(act);
    poke();
  });

  function render() {
    const s = player?.get();
    titleEl.textContent = s?.track?.title || '';
    artistEl.textContent = s?.track?.artist || '';
    const playing = s?.playing;
    chrome.querySelector('.rr-play').textContent = playing ? '⏸' : '▶';
  }

  player && (player._ui = { render });
  render();

  return {
    update: render,
    destroy() {
      clearTimeout(idleTimer);
      root.innerHTML = '';
    },
  };
}

function drawConstellation(svg) {
  const cx = 100;
  const cy = 60;
  const r = 42;
  stationOrder.forEach((key, i) => {
    const a = (i / stationOrder.length) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', x);
    c.setAttribute('cy', y);
    c.setAttribute('r', 3.5);
    c.setAttribute('fill', stationColour(key));
    svg.appendChild(c);
    if (i > 0) {
      const prev = stationOrder[i - 1];
      const a0 = ((i - 1) / stationOrder.length) * Math.PI * 2 - Math.PI / 2;
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', cx + Math.cos(a0) * r);
      line.setAttribute('y1', cy + Math.sin(a0) * r);
      line.setAttribute('x2', x);
      line.setAttribute('y2', y);
      line.setAttribute('stroke', 'currentColor');
      line.setAttribute('stroke-opacity', '0.25');
      line.setAttribute('stroke-width', '0.8');
      svg.insertBefore(line, svg.firstChild);
    }
  });
}
