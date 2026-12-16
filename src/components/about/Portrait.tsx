import type { CSSProperties } from "react";
import { Flower } from "@/components/ui/Flower";

const blooms = [
  { variant: "coral" as const, x: "50%", y: "18%", delay: "1s", size: "w-12 sm:w-16", rot: "0deg" },
  { variant: "sky" as const, x: "16%", y: "36%", delay: "1.12s", size: "w-14 sm:w-20", rot: "18deg" },
  { variant: "tulip" as const, x: "84%", y: "36%", delay: "1.22s", size: "w-14 sm:w-20", rot: "-18deg" },
  { variant: "bud" as const, x: "6%", y: "54%", delay: "1.34s", size: "w-14 sm:w-20", rot: "30deg" },
  { variant: "gold" as const, x: "94%", y: "54%", delay: "1.46s", size: "w-14 sm:w-20", rot: "-30deg" },
  { variant: "lilac" as const, x: "2%", y: "78%", delay: "1.58s", size: "w-16 sm:w-22", rot: "42deg" },
  { variant: "pink" as const, x: "98%", y: "78%", delay: "1.7s", size: "w-16 sm:w-22", rot: "-42deg" },
];

export function Portrait() {
  return (
    <div className="relative h-full min-h-[22rem]">
      <div className="absolute bottom-0 left-1/2 w-[min(100%,18rem)] -translate-x-1/2 md:w-[20rem]">
        {blooms.map((bloom) => (
          <span
            key={`${bloom.variant}-${bloom.x}`}
            className="portrait-bloom"
            style={
              {
                left: bloom.x,
                top: bloom.y,
                animationDelay: bloom.delay,
                "--x": bloom.x,
                "--y": bloom.y,
                "--rot": bloom.rot,
              } as CSSProperties
            }
          >
            <Flower variant={bloom.variant} className={bloom.size} />
          </span>
        ))}
        <div className="portrait-photo overflow-hidden">
          <img
            src="/fotoCande.png"
            alt="Candela"
            className="portrait-rise  block h-auto w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
