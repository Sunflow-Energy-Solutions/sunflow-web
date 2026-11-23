import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Sunflow Energy Solutions collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

const updated = "23 November 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Privacy" title="Privacy Policy" description={`Last updated ${updated}.`} />
      <section className="bg-white py-20 sm:py-24">
        <Container className="max-w-3xl">
          <div className="space-y-8 text-base leading-relaxed text-mist-600 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-navy-950 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
            <p>
              {siteConfig.name} ({siteConfig.abn}) (&ldquo;Sunflow&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy
              explains what personal information we collect, why, and how we look after it, in line with the Australian Privacy Principles.
            </p>

            <div>
              <h2>What we collect</h2>
              <ul className="mt-3">
                <li>Contact details you give us: name, phone number, email address and property address.</li>
                <li>Details about your enquiry or project, such as the services you&rsquo;re interested in, notes, and any electricity bill or photos you choose to upload.</li>
                <li>Messages you send through our website chat, contact form or social media, and lead forms on Facebook, Instagram or Google.</li>
                <li>For customers: system, installation, warranty and payment details needed to quote, install and support your system.</li>
                <li>Basic website information: the page you arrived on and, if you came from an online ad, which campaign it was. This is stored in your own browser for 30 days and sent to us only with a form you choose to submit.</li>
              </ul>
            </div>

            <div>
              <h2>How we use it</h2>
              <ul className="mt-3">
                <li>To respond to your enquiry, prepare quotes, and design, install and support your system.</li>
                <li>To arrange grid connection, metering, certificates, warranties and any rebate or incentive you apply for.</li>
                <li>To follow up on quotes and check in after installation, including asking for feedback or a review.</li>
                <li>To send occasional offers and updates, only if you ticked the box to receive them. Every marketing email has an unsubscribe link.</li>
                <li>To understand which of our ads and pages work, so we can improve them.</li>
              </ul>
            </div>

            <div>
              <h2>Who we share it with</h2>
              <p className="mt-3">
                We never sell your personal information. We share it only as needed to deliver our services, for example with your electricity
                distributor and retailer, equipment manufacturers (for warranties), government or rebate program administrators, and trusted
                service providers that run our systems, such as email delivery, our customer database and cloud hosting. Some of these providers
                may store data outside Australia. We may also disclose information where the law requires it.
              </p>
            </div>

            <div>
              <h2>Cookies and advertising</h2>
              <p className="mt-3">
                Our website may use the Google Ads tag and the Meta (Facebook / Instagram) pixel to measure how many enquiries our ads bring in and
                to show our ads to people likely to be interested. These tools use cookies or similar technology. We don&rsquo;t send them your name,
                phone number or email address. You can limit ad personalisation in your Google and Facebook account settings, or block cookies in
                your browser.
              </p>
            </div>

            <div>
              <h2>Keeping it secure</h2>
              <p className="mt-3">
                Your information is stored in secure, access-controlled systems. Only our team members who need it to help you can see it, and we keep
                it only as long as we need it for these purposes or as the law requires (for example, for warranty and compliance records).
              </p>
            </div>

            <div>
              <h2>Access, correction and complaints</h2>
              <p className="mt-3">
                You can ask to see or correct the personal information we hold about you, or ask us to stop sending marketing, at any time. If you
                have a concern about how we&rsquo;ve handled your information, contact us first and we&rsquo;ll respond within 30 days. If you&rsquo;re
                not satisfied, you can contact the Office of the Australian Information Commissioner at oaic.gov.au.
              </p>
            </div>

            <div>
              <h2>Contact us</h2>
              <p className="mt-3">
                {siteConfig.name}
                <br />
                Phone: <a href={siteConfig.phoneHref} className="font-medium text-navy-900 hover:text-solar-600">{siteConfig.phone}</a>
                <br />
                Email: <a href={`mailto:${siteConfig.email}`} className="font-medium text-navy-900 hover:text-solar-600">{siteConfig.email}</a>
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
