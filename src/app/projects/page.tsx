import type { Metadata } from "next";
import Image from "next/image";
import { MapPin } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import QuoteCtaBanner from "@/components/home/QuoteCtaBanner";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Recent Sunflow Energy Solutions installations in Melbourne: solar with a FoxESS battery, and a Sigenergy home battery with DC EV charging.",
};

/**
 * Real Sunflow jobs only. Both customers agreed to be featured on condition they stay anonymous: never name the
 * customer, suburb or street, and only use the cleaned photos (plates, people, street views and labels removed).
 */
const projects = [
  {
    title: "Solar and battery for a Melbourne home",
    area: "Melbourne's south-east",
    summary:
      "All-black solar panels on a tiled roof, paired with a FoxESS hybrid inverter and a modular battery stack, so the household can keep using its own solar after the sun goes down.",
    installed: [
      "All-black solar panels on a tiled roof",
      "FoxESS hybrid inverter",
      "FoxESS modular battery stack on a level slab",
      "Neat conduit runs, labelled isolation and full safety signage",
    ],
    main: { src: "/images/projects/se-battery.jpg", alt: "FoxESS hybrid inverter and battery stack mounted on a brick wall", w: 1080, h: 1350 },
    extra: [
      { src: "/images/projects/se-panels.jpg", alt: "Row of all-black solar panels on a tiled roof", w: 1080, h: 740 },
      { src: "/images/projects/se-panel-closeup.jpg", alt: "Close-up of an all-black solar panel", w: 1080, h: 1350 },
    ],
  },
  {
    title: "Home battery with DC EV charging",
    area: "Melbourne's north",
    summary:
      "A three-phase Sigenergy system that stores solar in a large battery and charges the owners' EV from solar and the battery through a DC charger, which is much faster than a standard home wallbox.",
    installed: [
      "Sigenergy 20 kW three-phase hybrid inverter",
      "45.2 kWh Sigenergy battery stack",
      "Sigenergy DC EV charger, up to 25 kW",
      "Bollard protection, tidy cabling and full safety signage",
    ],
    main: { src: "/images/projects/north-system.jpg", alt: "Sigenergy inverter and battery stack installed in a garage", w: 1080, h: 1440 },
    extra: [
      { src: "/images/projects/north-ev-charger.jpg", alt: "Sigenergy DC EV charger mounted on a garage wall", w: 1080, h: 1440 },
      { src: "/images/projects/north-signage.jpg", alt: "Battery safety signage and shutdown procedure", w: 1080, h: 1441 },
    ],
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Recent installations in Melbourne"
        description="A look at some of our recent solar, battery and EV charging jobs. Customer details are kept private."
      />

      {projects.map((p, idx) => (
        <section key={p.title} className={`${idx % 2 === 0 ? "bg-white" : "bg-mist-50"} py-20 sm:py-24`}>
          <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal className={idx % 2 === 1 ? "lg:order-2" : undefined}>
              <div className="overflow-hidden rounded-3xl border border-mist-200 bg-mist-100">
                <Image
                  src={p.main.src}
                  alt={p.main.alt}
                  width={p.main.w}
                  height={p.main.h}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-[4/5] h-auto w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={100}>
              <p className="flex items-center gap-1.5 text-sm font-medium text-solar-600">
                <MapPin className="h-4 w-4" /> {p.area}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-navy-950 sm:text-3xl">{p.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-mist-500">{p.summary}</p>

              <h3 className="mt-8 text-xs font-semibold uppercase tracking-wide text-navy-800">What we installed</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-navy-800">
                {p.installed.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-solar-500" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {p.extra.map((img) => (
                  <div key={img.src} className="overflow-hidden rounded-2xl border border-mist-200 bg-mist-100">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.w}
                      height={img.h}
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="aspect-square h-auto w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      ))}

      <QuoteCtaBanner />
    </>
  );
}
