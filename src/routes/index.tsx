import { createFileRoute } from "@tanstack/react-router";
import { SITE_CONFIG } from "@/config/site-config";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";

import { Flows } from "@/components/sections/Flows";

import { Problem } from "@/components/sections/Problem";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { LiveWorkflow } from "@/components/sections/LiveWorkflow";
import { LiveDemo } from "@/components/sections/LiveDemo";

import { Ecosystem } from "@/components/sections/Ecosystem";
import { LiveEcosystem } from "@/components/sections/LiveEcosystem";
import { Trust } from "@/components/sections/Trust";
import { DailyWorkflow } from "@/components/sections/DailyWorkflow";



import { Regain } from "@/components/sections/Regain";

import { HiddenCost } from "@/components/sections/HiddenCost";
import { Rhythm } from "@/components/sections/Rhythm";
import { ControlCenter } from "@/components/sections/ControlCenter";


import { Presence } from "@/components/sections/Presence";
import { Confidence } from "@/components/sections/Confidence";

import { Evolution } from "@/components/sections/Evolution";
import { Continuity } from "@/components/sections/Continuity";


import { Maturity } from "@/components/sections/Maturity";

import { OperationalFriction } from "@/components/sections/OperationalFriction";
import { ModernizationDelay } from "@/components/sections/ModernizationDelay";
import { AfterImplementation } from "@/components/sections/AfterImplementation";
import { NotAnotherTool } from "@/components/sections/NotAnotherTool";
import { OperationalEcosystem } from "@/components/sections/OperationalEcosystem";
import { Clinicas } from "@/components/sections/Clinicas";
import { Hosteleria } from "@/components/sections/Hosteleria";
import { Inmobiliarias } from "@/components/sections/Inmobiliarias";
import { CustomerExperienceLayer } from "@/components/sections/CustomerExperienceLayer";
import { OperationalRhythm } from "@/components/sections/OperationalRhythm";
import { Implementation } from "@/components/sections/Implementation";

import { CaseStudies } from "@/components/sections/CaseStudies";
import { OperationalConfidence } from "@/components/sections/OperationalConfidence";
import { Scenarios } from "@/components/sections/Scenarios";
import { Pricing } from "@/components/sections/Pricing";
import { Roi } from "@/components/sections/Roi";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { FinalCtaPremium } from "@/components/sections/FinalCtaPremium";
import { MidScrollCta } from "@/components/sections/MidScrollCta";

import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "LOQORA | Operational Coordination for Clinics, Restaurants and Real Estate" },
      {
        name: "description",
        content:
          "Reduce manual coordination, missed appointments and operational friction through one coordinated operational layer.",
      },
      { property: "og:title", content: "LOQORA | Operational Coordination for Clinics, Restaurants and Real Estate" },
      {
        property: "og:description",
        content:
          "Reduce manual coordination, missed appointments and operational friction through one coordinated operational layer.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_CONFIG.domain}/` },
      { property: "og:image", content: "/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "LOQORA — Operational Coordination for Clinics, Restaurants and Real Estate" },
      { property: "og:site_name", content: "LOQORA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "LOQORA | Operational Coordination for Clinics, Restaurants and Real Estate" },
      { name: "twitter:description", content: "Reduce manual coordination, missed appointments and operational friction through one coordinated operational layer." },
      { name: "twitter:image", content: "/og-image.jpg" },
      { name: "twitter:image:alt", content: "LOQORA — Operational Coordination for Clinics, Restaurants and Real Estate" },
    ],
    links: [
      { rel: "canonical", href: `${SITE_CONFIG.domain}/` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How difficult is LOQORA® to implement?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "LOQORA® is designed to fit around existing operations. We do not ask businesses to rebuild the way they work. Instead, LOQORA® creates operational bridges between communication, scheduling and daily workflows, helping teams stay coordinated with less friction and greater clarity.",
              },
            },
            {
              "@type": "Question",
              name: "Does LOQORA® replace our current tools?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Usually not. LOQORA® connects the tools businesses already use and helps them work together more effectively. The goal is better coordination, not replacing systems that already work.",
              },
            },
            {
              "@type": "Question",
              name: "Can clients communicate through their preferred channel?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. LOQORA® helps businesses coordinate communication across channels such as WhatsApp, SMS and email while maintaining operational visibility in one place.",
              },
            },
            {
              "@type": "Question",
              name: "Which businesses is LOQORA® designed for?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "LOQORA® is designed for businesses where appointments, communication and follow-up directly impact customer experience and operational performance. This includes clinics, restaurants, real estate agencies and other service-based businesses.",
              },
            },
            {
              "@type": "Question",
              name: "Will this reduce manual coordination for my team?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "That is exactly the goal. LOQORA® reduces repetitive coordination work so teams spend less time chasing confirmations and more time focusing on customers and daily operations.",
              },
            },
            {
              "@type": "Question",
              name: "How quickly can workflows become operational?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Every business is different, but operational improvements are often visible quickly once communication, scheduling and follow-up workflows begin working together in a coordinated way.",
              },
            },
            {
              "@type": "Question",
              name: "What results do businesses typically notice first?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Most businesses first notice faster response times, fewer missed appointments, reduced manual coordination and a more consistent client experience. As communication and scheduling become better coordinated, teams gain greater operational clarity and control.",
              },
            },
            {
              "@type": "Question",
              name: "Why not simply hire another employee?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Hiring more people often increases coordination complexity. LOQORA® helps existing teams operate more efficiently before additional staff becomes necessary.",
              },
            },
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <>
      <Navbar />
      <main className="narrative-flow">
        {/* I. Recognition */}
        <Hero />
        <NotAnotherTool />

        {/* II. Problem */}
        <Problem />

        {/* III. Verticals */}
        <Clinicas />
        <Hosteleria />
        <Inmobiliarias />

        {/* IV. How it works */}
        <HowItWorks />

        {/* V. Control center */}
        <ControlCenter />

        {/* VI. Mid-scroll CTA — consultative bridge */}
        <MidScrollCta />

        {/* VII. Proof */}
        <CaseStudies />

        {/* VIII. Pricing */}
        <Pricing />

        {/* IX. FAQ */}
        <Faq />

        {/* IX. Final CTA — transition to action */}
        <FinalCtaPremium />

        {/* X. Contact */}
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </>
  );
}
