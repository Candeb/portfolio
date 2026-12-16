import type { ReactNode } from "react";

type Variant =
  | "sky"
  | "coral"
  | "tulip"
  | "gold"
  | "bud"
  | "pink"
  | "hot"
  | "lilac"
  | "mini"
  | "blush"
  | "cup"
  | "daisy";

const motion: Record<Variant, string> = {
  sky: "flower-spin",
  coral: "flower-pop",
  tulip: "flower-pulse",
  gold: "flower-tilt",
  bud: "flower-lift",
  pink: "flower-wiggle",
  hot: "flower-pop",
  lilac: "flower-tilt",
  mini: "flower-spin",
  blush: "flower-lift",
  cup: "flower-pulse",
  daisy: "flower-wiggle",
};

const order: Variant[] = [
  "sky",
  "coral",
  "tulip",
  "gold",
  "bud",
  "pink",
  "hot",
  "lilac",
  "mini",
  "blush",
  "cup",
  "daisy",
];

type FlowerProps = {
  variant?: Variant;
  className?: string;
  spin?: boolean;
};

export function Flower({ variant = "sky", className = "", spin = false }: FlowerProps) {
  const classes = `flower ${spin ? "flower-wheel" : motion[variant]} ${className}`;
  const graphic = graphics[variant]();

  if (spin) {
    return (
      <button type="button" className={classes} aria-label="Girar la flor">
        {graphic}
      </button>
    );
  }

  return (
    <span className={classes} aria-hidden="true">
      {graphic}
    </span>
  );
}

export function FlowerRow({ start = 0, className = "mb-10" }: { start?: number; className?: string }) {
  return (
    <div className={`flex min-w-0 items-end justify-between gap-1 sm:gap-2 ${className}`}>
      {Array.from({ length: 6 }, (_, index) => {
        const variant = order[(start + index) % order.length];
        return (
          <Flower
            key={`${variant}-${index}`}
            variant={variant}
            className="w-[15%] min-w-0 max-w-28 sm:max-w-36 md:max-w-44"
          />
        );
      })}
    </div>
  );
}

const graphics: Record<Variant, () => ReactNode> = {
  sky: Sky,
  coral: Coral,
  tulip: Tulip,
  gold: Gold,
  bud: Bud,
  pink: Pink,
  hot: Hot,
  lilac: Lilac,
  mini: Mini,
  blush: Blush,
  cup: Cup,
  daisy: Daisy,
};

function Stem({ d, color }: { d: string; color: string }) {
  return <path d={d} fill="none" stroke={color} strokeWidth="16" strokeLinecap="round" />;
}

function Sky() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M70 118c-4 28 8 58 22 86" color="#ff5a12" />
      <g fill="#3cb4ff">
        <ellipse cx="70" cy="30" rx="20" ry="26" />
        <ellipse cx="103" cy="50" rx="20" ry="26" transform="rotate(58 103 50)" />
        <ellipse cx="103" cy="88" rx="20" ry="26" transform="rotate(122 103 88)" />
        <ellipse cx="70" cy="108" rx="20" ry="26" />
        <ellipse cx="37" cy="88" rx="20" ry="26" transform="rotate(58 37 88)" />
        <ellipse cx="37" cy="50" rx="20" ry="26" transform="rotate(122 37 50)" />
      </g>
      <circle cx="70" cy="68" r="16" fill="#1d6fd0" />
    </svg>
  );
}

function Coral() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M74 112c16 24 22 52 10 90" color="#ff8ec8" />
      <g fill="#ff5722">
        <ellipse cx="70" cy="24" rx="16" ry="22" />
        <ellipse cx="98" cy="40" rx="16" ry="22" transform="rotate(55 98 40)" />
        <ellipse cx="104" cy="70" rx="16" ry="22" transform="rotate(110 104 70)" />
        <ellipse cx="84" cy="96" rx="16" ry="22" transform="rotate(160 84 96)" />
        <ellipse cx="52" cy="96" rx="16" ry="22" transform="rotate(20 52 96)" />
        <ellipse cx="36" cy="68" rx="16" ry="22" transform="rotate(70 36 68)" />
        <ellipse cx="42" cy="40" rx="16" ry="22" transform="rotate(125 42 40)" />
      </g>
      <circle cx="70" cy="64" r="14" fill="#148a45" />
    </svg>
  );
}

function Tulip() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M70 108c2 32 10 64 6 96" color="#17829e" />
      <path d="M70 104c-30-8-46-42-30-66 16 8 26 32 30 66z" fill="#ff4eae" />
      <path d="M70 104c30-8 46-42 30-66-16 8-26 32-30 66z" fill="#ff2f93" />
      <path d="M70 108c-8-34 0-58 0-58s8 24 0 58z" fill="#ff86cc" />
    </svg>
  );
}

function Gold() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M68 108c-6 34 4 66 16 96" color="#1f8a3c" />
      <path d="M70 102c-32-4-48-40-28-64 16 10 26 32 28 64z" fill="#ffb000" />
      <path d="M70 102c32-4 48-40 28-64-16 10-26 32-28 64z" fill="#ff8a14" />
      <path d="M70 106c-6-30 0-52 0-52s6 22 0 52z" fill="#ffd15a" />
    </svg>
  );
}

function Bud() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M70 96c-8 36 10 70 24 104" color="#ff5a12" />
      <ellipse cx="70" cy="72" rx="30" ry="38" fill="#49c4ff" />
      <ellipse cx="70" cy="84" rx="12" ry="16" fill="#1d78d6" />
    </svg>
  );
}

function Pink() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M72 116c4 30 16 58 10 88" color="#1c8a42" />
      <g fill="#f48bb8">
        <ellipse cx="70" cy="28" rx="18" ry="24" />
        <ellipse cx="102" cy="54" rx="18" ry="24" transform="rotate(72 102 54)" />
        <ellipse cx="90" cy="96" rx="18" ry="24" transform="rotate(144 90 96)" />
        <ellipse cx="50" cy="96" rx="18" ry="24" transform="rotate(36 50 96)" />
        <ellipse cx="38" cy="54" rx="18" ry="24" transform="rotate(108 38 54)" />
      </g>
      <circle cx="70" cy="66" r="13" fill="#148a45" />
    </svg>
  );
}

function Hot() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M70 118c-2 30 8 60 4 88" color="#178a46" />
      <g fill="#ff3d9a">
        <ellipse cx="70" cy="26" rx="16" ry="24" />
        <ellipse cx="100" cy="44" rx="16" ry="24" transform="rotate(55 100 44)" />
        <ellipse cx="104" cy="78" rx="16" ry="24" transform="rotate(115 104 78)" />
        <ellipse cx="78" cy="104" rx="16" ry="24" transform="rotate(170 78 104)" />
        <ellipse cx="48" cy="98" rx="16" ry="24" transform="rotate(25 48 98)" />
        <ellipse cx="38" cy="62" rx="16" ry="24" transform="rotate(80 38 62)" />
      </g>
      <circle cx="70" cy="66" r="13" fill="#127a3c" />
    </svg>
  );
}

function Lilac() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M74 114c12 28 8 58 -2 90" color="#7d5cb8" />
      <g fill="#b388f5">
        <ellipse cx="70" cy="28" rx="18" ry="24" />
        <ellipse cx="102" cy="52" rx="18" ry="24" transform="rotate(70 102 52)" />
        <ellipse cx="92" cy="94" rx="18" ry="24" transform="rotate(145 92 94)" />
        <ellipse cx="48" cy="94" rx="18" ry="24" transform="rotate(35 48 94)" />
        <ellipse cx="38" cy="52" rx="18" ry="24" transform="rotate(110 38 52)" />
      </g>
      <circle cx="70" cy="64" r="14" fill="#d7b6ff" />
    </svg>
  );
}

function Mini() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M78 150c6 18 2 36 -6 54" color="#17829e" />
      <g fill="#ff8a1a">
        <ellipse cx="78" cy="92" rx="12" ry="16" />
        <ellipse cx="98" cy="108" rx="12" ry="16" transform="rotate(72 98 108)" />
        <ellipse cx="90" cy="132" rx="12" ry="16" transform="rotate(144 90 132)" />
        <ellipse cx="64" cy="132" rx="12" ry="16" transform="rotate(36 64 132)" />
        <ellipse cx="56" cy="108" rx="12" ry="16" transform="rotate(108 56 108)" />
      </g>
      <circle cx="78" cy="114" r="9" fill="#2f7de0" />
    </svg>
  );
}

function Blush() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M64 118c-8 30 2 60 14 88" color="#8d5a48" />
      <path d="M64 118c-26-6-40-36-24-58 14 12 22 34 24 58z" fill="#f6c3d6" />
      <path d="M64 118c26-6 40-36 24-58-14 12-22 34-24 58z" fill="#f3a8c4" />
    </svg>
  );
}

function Cup() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M66 110c-10 32 -2 64 12 94" color="#7a45d6" />
      <path d="M68 108c-34-2-46-38-24-62 14 12 22 32 24 62z" fill="#ffb31a" />
      <path d="M68 108c30-6 48-36 26-60-16 10-24 32-26 60z" fill="#ff8a14" />
      <path d="M68 112c-4-28 0-48 0-48s4 20 0 48z" fill="#ffd15a" />
    </svg>
  );
}

function Daisy() {
  return (
    <svg viewBox="0 0 140 220" className="block h-auto w-full">
      <Stem d="M70 116c4 32 14 60 8 90" color="#17829e" />
      <g fill="#ff4d1a">
        <ellipse cx="70" cy="22" rx="11" ry="20" />
        <ellipse cx="70" cy="108" rx="11" ry="20" />
        <ellipse cx="28" cy="64" rx="20" ry="11" />
        <ellipse cx="112" cy="64" rx="20" ry="11" />
        <ellipse cx="40" cy="34" rx="11" ry="20" transform="rotate(-45 40 34)" />
        <ellipse cx="100" cy="34" rx="11" ry="20" transform="rotate(45 100 34)" />
        <ellipse cx="40" cy="96" rx="11" ry="20" transform="rotate(45 40 96)" />
        <ellipse cx="100" cy="96" rx="11" ry="20" transform="rotate(-45 100 96)" />
      </g>
      <circle cx="70" cy="64" r="13" fill="#2f7de8" />
    </svg>
  );
}
