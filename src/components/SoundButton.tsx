"use client";

/** A small speaker icon that turns sound on and off. */
export default function SoundButton({ on, onClick, className }: { on: boolean; onClick: () => void; className?: string }) {
  return (
    <button type="button" className={`sound-btn ${className ?? ""}`} onClick={onClick} aria-pressed={on} aria-label={on ? "Mute sound" : "Turn sound on"}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
        {on ? (
          <>
            <path d="M15.5 9.2a4 4 0 0 1 0 5.6" />
            <path d="M18 6.8a7.4 7.4 0 0 1 0 10.4" />
          </>
        ) : (
          <path d="M16 9.5l5 5M21 9.5l-5 5" />
        )}
      </svg>
    </button>
  );
}
