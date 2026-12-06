import type { CSSProperties, ReactNode } from "react";

/* Line-art doodles, drawn once as plain paths and roughened by the #rough
   filter in app/layout.tsx so every stroke wobbles like a pen line. */

type DoodleProps = { className?: string; style?: CSSProperties };

function Doodle({ viewBox = "0 0 64 64", className = "", style, children }: DoodleProps & { viewBox?: string; children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ filter: "url(#rough)", overflow: "visible", ...style }}
    >
      {children}
    </svg>
  );
}

/** Swoosh under a word; draws itself on load. */
export function Swoosh(props: DoodleProps) {
  return (
    <Doodle viewBox="0 0 300 24" {...props}>
      <path className="draw" pathLength={1} d="M4 16c60-9 130-13 200-10 30 1 60 4 92 9" strokeWidth={3.5} />
      {/* The second stroke follows the first, the way a hand doubles back. */}
      <path className="draw" pathLength={1} d="M40 21c50-5 120-7 190-3" strokeWidth={3.5} style={{ "--delay": "600ms" } as CSSProperties} />
    </Doodle>
  );
}

/** A loose loop drawn around a figure. */
export function Loop(props: DoodleProps) {
  return (
    <Doodle viewBox="0 0 200 110" {...props}>
      <path
        className="draw draw-on-view"
        pathLength={1}
        d="M150 12C120 2 52 4 24 24 2 40 6 76 40 92c34 16 104 14 132-6 22-16 22-50-4-68C146 6 90 4 60 12"
        strokeWidth={2.5}
      />
    </Doodle>
  );
}

export function CurvyArrow(props: DoodleProps) {
  return (
    <Doodle viewBox="0 0 80 60" {...props}>
      <path d="M6 8c22 2 44 12 52 36" />
      <path d="M46 38l12 8 6-14" />
    </Doodle>
  );
}

export function Sparkle(props: DoodleProps) {
  return (
    <Doodle viewBox="0 0 40 40" {...props}>
      <path d="M20 3c1 10 5 15 17 17-12 2-16 6-17 17-1-11-5-15-17-17 12-2 16-7 17-17z" />
    </Doodle>
  );
}

export function Squiggle(props: DoodleProps) {
  return (
    <Doodle viewBox="0 0 120 16" {...props}>
      <path className="draw draw-on-view" pathLength={1} d="M2 8c8-8 12 8 20 0s12 8 20 0 12 8 20 0 12 8 20 0 12 8 20 0 10 6 16 0" />
    </Doodle>
  );
}

export function Cart(props: DoodleProps) {
  return (
    <Doodle {...props}>
      <path d="M4 10h9l7 30h30l6-22H17" />
      <path d="M22 26h30M24 33h24" />
      <circle cx="24" cy="50" r="4" />
      <circle cx="45" cy="50" r="4" />
    </Doodle>
  );
}

export function Fingerprint(props: DoodleProps) {
  return (
    <Doodle {...props}>
      <path d="M14 22c4-8 11-12 18-12s16 5 19 14" />
      <path d="M10 36c0-14 10-22 22-22s20 9 20 22c0 6-1 12-3 17" />
      <path d="M18 50c-2-5-3-9-3-14 0-10 7-16 17-16s16 7 16 16c0 7-2 13-5 18" />
      <path d="M25 54c-3-6-4-12-4-18 0-6 5-10 11-10s10 4 10 10c0 8-2 15-6 21" />
      <path d="M32 34c0 8-1 16-4 24" />
    </Doodle>
  );
}

export function IdCard(props: DoodleProps) {
  return (
    <Doodle {...props}>
      <rect x="5" y="14" width="54" height="38" rx="5" />
      <circle cx="21" cy="30" r="6" />
      <path d="M12 45c2-5 6-7 9-7s7 2 9 7" />
      <path d="M36 26h16M36 33h12M36 40h14" />
    </Doodle>
  );
}

export function Phone(props: DoodleProps) {
  return (
    <Doodle {...props}>
      <rect x="18" y="4" width="28" height="56" rx="6" />
      <path d="M28 9h8" />
      <circle cx="32" cy="53" r="2" />
      <path d="M25 24l5 5 10-11" />
    </Doodle>
  );
}

export function Camera(props: DoodleProps) {
  return (
    <Doodle {...props}>
      <path d="M8 20l36-8 4 16-36 8z" />
      <path d="M44 16l12-4v14l-10 1" />
      <path d="M22 35l-4 14h-10" />
      <circle cx="30" cy="22" r="1.5" />
    </Doodle>
  );
}

export function GradCap(props: DoodleProps) {
  return (
    <Doodle {...props}>
      <path d="M4 24l28-12 28 12-28 12z" />
      <path d="M16 30v12c8 6 24 6 32 0V30" />
      <path d="M56 26v14" />
      <path d="M53 44l3-4 3 4" />
    </Doodle>
  );
}

export function PaperPlane(props: DoodleProps) {
  return (
    <Doodle {...props}>
      <path d="M6 30L58 8 44 56 30 38z" />
      <path d="M58 8L30 38v14l6-9" />
    </Doodle>
  );
}

export function Tick(props: DoodleProps) {
  return (
    <Doodle viewBox="0 0 24 24" {...props}>
      <path d="M3 13c3 2 5 5 6 7 3-7 7-12 12-17" strokeWidth={2.5} />
    </Doodle>
  );
}

export function Arrow(props: DoodleProps) {
  return (
    <Doodle viewBox="0 0 24 24" {...props}>
      <path d="M3 12.5c6-.5 11-.5 17 0M14 6c2 3 4 5 6 6.5-2 1.5-4 3.5-6 6.5" />
    </Doodle>
  );
}
