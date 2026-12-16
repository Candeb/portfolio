import { profile } from "@/content/site";
import { Flower } from "@/components/ui/Flower";

export function HeroSection() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid min-h-svh w-full max-w-6xl grid-cols-2 place-content-center gap-x-4 gap-y-8 px-5 py-28 md:grid-cols-[minmax(11rem,1fr)_minmax(0,40rem)_minmax(11rem,1fr)] md:gap-6 md:px-8">
        <Flower
          variant="sky"
          spin
          className="col-start-1 row-start-2 w-24 justify-self-end sm:w-32 md:col-start-1 md:row-start-1 md:w-full md:max-w-80 md:justify-self-center"
        />
        <h1 className="col-span-2 text-center font-display text-5xl font-semibold tracking-tight text-balance sm:text-6xl md:col-span-1 md:col-start-2 md:row-start-1 lg:text-7xl">
          {profile.headline}
        </h1>
        <Flower
          variant="daisy"
          spin
          className="col-start-2 row-start-2 w-24 justify-self-start sm:w-32 md:col-start-3 md:row-start-1 md:w-full md:max-w-80 md:justify-self-center"
        />
      </div>
    </section>
  );
}
