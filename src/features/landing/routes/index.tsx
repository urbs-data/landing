import { createFileRoute } from "@tanstack/react-router";
import { CTA } from "../components/cta";
import { DataFlow } from "../components/data-flow";
import { Hero } from "../components/hero";
import { ProblemSection } from "../components/problem-section";
import { ProcessSection } from "../components/process-section";
import { Pymes } from "../components/pymes";
import { Services } from "../components/services";
import { TrustedCompanies } from "../components/trusted-companies";
import { homePage } from "../lib/seo";

export const Route = createFileRoute("/")({
  head: () => homePage.head({ params: {} }),
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main>
      <Hero />
      <ProblemSection />
      <ProcessSection />
      <Services />
      <DataFlow />
      <Pymes />
      <TrustedCompanies />
      <CTA />
    </main>
  );
}
