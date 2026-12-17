// One shared audio context for the sound toys, unlocked for phones.
// iPhone Safari keeps web audio paused until a tap ends, and mutes it when the
// ring/silent switch is off unless the page asks for "playback" audio.

let ac: AudioContext | null = null;
let unlocked = false;

// a tiny silent WAV, played once inside a tap so iOS treats the page as media
const SILENT =
  "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";

export function getAudio(): AudioContext {
  if (!ac) {
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    try {
      if (nav.audioSession) nav.audioSession.type = "playback";
    } catch {}
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ac = new Ctx();
  }
  return ac;
}

function unlock() {
  const a = getAudio();
  if (a.state !== "running") a.resume().catch(() => {});
  if (unlocked) return;
  unlocked = true;
  // a one-sample silent buffer through web audio
  const b = a.createBuffer(1, 1, 22050);
  const s = a.createBufferSource();
  s.buffer = b;
  s.connect(a.destination);
  s.start(0);
  // and a silent media element, which moves iOS onto the media channel
  try {
    const el = new Audio(SILENT);
    el.setAttribute("playsinline", "");
    el.play().catch(() => {});
  } catch {}
}

/** Call once per component; unlocks audio on the first tap anywhere. */
export function armAudioUnlock() {
  const h = () => unlock();
  for (const ev of ["touchend", "click", "pointerup", "keydown"]) document.addEventListener(ev, h, { capture: true, passive: true });
  return () => {
    for (const ev of ["touchend", "click", "pointerup", "keydown"]) document.removeEventListener(ev, h, { capture: true });
  };
}

/** Runs fn once the audio context is running (right away on desktop, after the tap ends on a phone). */
export function whenAudio(fn: (a: AudioContext) => void) {
  const a = getAudio();
  if (a.state === "running") fn(a);
  else a.resume().then(() => fn(a)).catch(() => {});
}
