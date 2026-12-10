import { profile } from "@/content/site";
import { Flower } from "@/components/ui/Flower";

export function HeroSection() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid min-h-svh w-full max-w-6xl grid-cols-[5.75rem_minmax(0,1fr)_5.75rem] items-center gap-2 px-3 py-28 sm:grid-cols-[9rem_minmax(0,1fr)_9rem] sm:px-5 md:grid-cols-[minmax(11rem,1fr)_minmax(0,40rem)_minmax(11rem,1fr)] md:gap-6 md:px-8">
        <Flower variant="sky" spin className="w-full max-w-80 justify-self-center" />
        <h1 className="text-center font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-7xl">
          {profile.headline}
        </h1>
        <Flower variant="daisy" spin className="w-full max-w-80 justify-self-center" />
      </div>
    </section>
  );
}
