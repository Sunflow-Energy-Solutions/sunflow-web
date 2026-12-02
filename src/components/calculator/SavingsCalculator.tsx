"use client";

import { useMemo, useState } from "react";
import { Calculator, Leaf, PiggyBank, Sun } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

/**
 * Deliberately conservative, ballpark assumptions. Savings depend on how much solar is used on site, so results are
 * shown as a range and there is no price or payback figure (those come from a real quote).
 */
const PROPERTY_TYPES = [
  {
    label: "Residential",
    value: "residential",
    supplyPerMonth: 35, // daily supply charge, which solar can't reduce
    rate: 0.3, // $/kWh bought from the grid
    maxKw: 13,
    selfUse: { solar: [0.3, 0.45], battery: [0.6, 0.8] },
  },
  {
    label: "Commercial",
    value: "commercial",
    supplyPerMonth: 60,
    rate: 0.25,
    maxKw: 100,
    selfUse: { solar: [0.6, 0.85], battery: [0.75, 0.95] },
  },
] as const;

const FEED_IN = 0.04; // $/kWh for exported solar
const KWH_PER_KW_YEAR = 1300; // typical Melbourne yield
const GRID_T_CO2_PER_KWH = 0.00078; // approx. Victorian grid emissions factor

const roundTo = (value: number, step: number) => Math.round(value / step) * step;

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function SavingsCalculator() {
  const [bill, setBill] = useState(350);
  const [propertyType, setPropertyType] = useState<"residential" | "commercial">("residential");
  const [hasBattery, setHasBattery] = useState(false);

  const results = useMemo(() => {
    const p = PROPERTY_TYPES.find((t) => t.value === propertyType)!;
    const usageCostPerYear = Math.max(0, bill - p.supplyPerMonth) * 12;
    const usageKwh = usageCostPerYear / p.rate;
    const kw = Math.min(p.maxKw, Math.max(3, roundTo(usageKwh / KWH_PER_KW_YEAR, 0.5)));
    const generation = kw * KWH_PER_KW_YEAR;
    const [lowShare, highShare] = hasBattery ? p.selfUse.battery : p.selfUse.solar;

    const savingsAt = (share: number) => {
      const usedOnSite = Math.min(generation * share, usageKwh);
      const exported = generation - usedOnSite;
      return Math.min(usageCostPerYear, usedOnSite * p.rate + exported * FEED_IN);
    };

    return {
      savingsLow: roundTo(savingsAt(lowShare), 50),
      savingsHigh: roundTo(savingsAt(highShare), 50),
      kw,
      generation: roundTo(generation, 100),
      selfUse: `${Math.round(lowShare * 100)}–${Math.round(highShare * 100)}%`,
      co2TonnesPerYear: Math.round(generation * GRID_T_CO2_PER_KWH * 10) / 10,
      atMax: kw === p.maxKw,
    };
  }, [bill, propertyType, hasBattery]);

  return (
    <section id="calculator" className="bg-mist-50 py-24 sm:py-28 scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow="Savings Calculator"
          title="See what solar could save you"
          description="Get a quick ballpark range, then request a free, no-obligation quote for numbers based on your actual bills and roof."
        />

        <Reveal delay={100}>
          <div className="mt-14 grid grid-cols-1 gap-0 overflow-hidden rounded-3xl border border-mist-200 bg-white shadow-xl shadow-navy-900/5 lg:grid-cols-2">
            <div className="p-8 sm:p-10">
              <div className="mb-6 flex items-center gap-2 text-navy-900">
                <Calculator className="h-5 w-5 text-solar-600" />
                <h3 className="font-display text-lg font-semibold">Tell us about your property</h3>
              </div>

              <label className="block text-sm font-medium text-navy-800">
                Property type
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {PROPERTY_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setPropertyType(type.value as "residential" | "commercial")}
                    className={`cursor-pointer rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                      propertyType === type.value
                        ? "border-navy-900 bg-navy-900 text-white"
                        : "border-mist-200 text-navy-700 hover:border-navy-300"
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>

              <label htmlFor="bill" className="mt-6 block text-sm font-medium text-navy-800">
                Average monthly electricity bill: <span className="font-semibold text-solar-600">{formatCurrency(bill)}</span>
              </label>
              <input
                id="bill"
                type="range"
                min={80}
                max={1500}
                step={10}
                value={bill}
                onChange={(e) => setBill(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-mist-200 accent-solar-500"
              />
              <div className="mt-1 flex justify-between text-xs text-mist-400">
                <span>$80</span>
                <span>$1,500+</span>
              </div>

              <label className="mt-6 flex cursor-pointer items-center gap-3 rounded-xl border border-mist-200 px-4 py-3 text-sm font-medium text-navy-800 hover:border-navy-300">
                <input
                  type="checkbox"
                  checked={hasBattery}
                  onChange={(e) => setHasBattery(e.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-solar-500"
                />
                Include a home battery in my estimate
              </label>
            </div>

            <div className="flex flex-col justify-between bg-navy-950 p-8 text-white sm:p-10">
              <div>
                <p className="text-sm font-medium text-mist-300">Your estimated results</p>
                <div className="mt-5">
                  <div className="flex items-center gap-1.5 text-solar-400">
                    <PiggyBank className="h-4 w-4" />
                    <span className="text-xs font-medium uppercase tracking-wide">Estimated savings per year</span>
                  </div>
                  <p className="mt-1.5 font-display text-2xl font-bold sm:text-3xl">
                    {formatCurrency(results.savingsLow)} – {formatCurrency(results.savingsHigh)}
                  </p>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-5">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wide text-mist-400">Possible system size</span>
                    <p className="mt-1.5 font-display text-xl font-semibold">
                      {results.kw} kW{results.atMax ? "+" : ""}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-mist-400">
                      <Sun className="h-3.5 w-3.5" />
                      <span className="text-xs font-medium uppercase tracking-wide">Solar per year</span>
                    </div>
                    <p className="mt-1.5 font-display text-xl font-semibold">
                      ~{results.generation.toLocaleString("en-AU")} kWh
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-mist-300">
                  Assumes about {results.selfUse} of your solar is used on site{hasBattery ? " with a battery" : ""}. The rest is
                  exported at a low feed-in rate.
                </p>
                <div className="mt-5 flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3 text-sm text-mist-200">
                  <Leaf className="h-4 w-4 shrink-0 text-solar-400" />
                  {`Around ${results.co2TonnesPerYear} tonnes of CO₂ a year from clean solar instead of the grid`}
                </div>
              </div>

              <Button href="/quote" size="lg" className="mt-8 w-full justify-center">
                Get My Accurate Free Quote
              </Button>
              <p className="mt-3 text-center text-xs leading-relaxed text-mist-400">
                A rough guide only, not a quote. Based on typical Melbourne sun, a grid price of about{" "}
                {propertyType === "residential" ? "30" : "25"}c/kWh and a 4c feed-in tariff. Your real savings depend on your
                roof, tariff and when you use power, which we work out from your bills in a free assessment.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
