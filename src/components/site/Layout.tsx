import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppBot } from "./WhatsAppBot";
import { SmoothScroll } from "./SmoothScroll";
import { AutoReveal } from "./AutoReveal";
import { ScrollProgress } from "./ScrollProgress";
import { FitOutCallout } from "./FitOutCallout";

export function Layout({ children, reference = false }: { children: ReactNode; reference?: boolean }) {
  if (reference) return <>{children}</>;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SmoothScroll />
      <AutoReveal />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">{children}<FitOutCallout /></main>
      <Footer />
      <WhatsAppBot />
    </div>
  );
}

