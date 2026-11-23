import type { Metadata } from "next";
import { Gift, Users, PartyPopper } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Refer a Friend",
  description:
    "Know someone thinking about solar, a home battery or an EV charger? Refer them to Sunflow and get a $200 gift card once their system is installed.",
  alternates: { canonical: "/referrals" },
};

const steps = [
  { Icon: Users, title: "Tell a friend", desc: "Share our details with anyone thinking about solar, a battery or an EV charger." },
  { Icon: Gift, title: "They mention you", desc: "When they enquire, they give your name in the “Referred by” box or tell us on the phone." },
  { Icon: PartyPopper, title: "You get $200", desc: "Once their system is installed and paid for, we send you a $200 gift card." },
];

export default function ReferralsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Refer a Friend"
        title="Share the sunshine, get a $200 gift card"
        description="Happy with your Sunflow system? Refer a friend, family member or neighbour and we'll say thanks once their system is installed."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map(({ Icon, title, desc }, i) => (
              <div key={title} className="rounded-2xl border border-mist-200 bg-mist-50 p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-solar-400">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-solar-600">Step {i + 1}</p>
                <h2 className="mt-1 font-display text-lg font-semibold text-navy-950">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-mist-500">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button href="/quote" size="lg">Send your friend to our quote form</Button>
            <p className="text-sm text-mist-500">
              Or they can call us on{" "}
              <a href={siteConfig.phoneHref} className="font-semibold text-navy-900 hover:text-solar-600">{siteConfig.phone}</a>.
            </p>
          </div>

          <div className="mt-16 max-w-3xl rounded-2xl border border-mist-200 p-7 text-sm leading-relaxed text-mist-500">
            <h2 className="font-display text-base font-semibold text-navy-950">Terms</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Open to anyone. You don&rsquo;t need to be a Sunflow customer to refer someone.</li>
              <li>The person you refer must be a new Sunflow customer and must name you when they first enquire.</li>
              <li>The $200 gift card is sent once their solar, battery or EV charger installation is complete and fully paid.</li>
              <li>One reward per new customer. There&rsquo;s no limit on how many people you can refer.</li>
              <li>Gift cards aren&rsquo;t redeemable for cash. Sunflow may change or end this offer at any time; referrals made before a change will still be honoured.</li>
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
