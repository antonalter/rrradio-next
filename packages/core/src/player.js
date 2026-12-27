/**
 * Minimal player state. Does not own the YouTube iframe — the shell does.
 * Shells call play/pause/seek and report time/state back in.
 */

export function createPlayer({ onChange } = {}) {
  const state = {
    track: null,       // { id, title, artist, cover }
    queue: [],
    playing: false,
    time: 0,
    duration: 0,
    volume: 1,
    muted: false,
  };

  function emit() {
    onChange?.(snapshot());
  }

  function snapshot() {
    return { ...state, queue: state.queue.slice() };
  }

  return {
    get() {
      return snapshot();
    },
    setTrack(track) {
      state.track = track;
      state.time = 0;
      emit();
    },
    setQueue(list) {
      state.queue = list.slice();
      emit();
    },
    play() {
      state.playing = true;
      emit();
    },
    pause() {
      state.playing = false;
      emit();
    },
    toggle() {
      state.playing = !state.playing;
      emit();
    },
    seek(t) {
      state.time = Math.max(0, t);
      emit();
    },
    setVolume(v) {
      state.volume = Math.min(1, Math.max(0, v));
      emit();
    },
    mute(m = true) {
      state.muted = !!m;
      emit();
    },
    report({ time, duration, playing } = {}) {
      if (time != null) state.time = time;
      if (duration != null) state.duration = duration;
      if (playing != null) state.playing = playing;
      emit();
    },
  };
}
