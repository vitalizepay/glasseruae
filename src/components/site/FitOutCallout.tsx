import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FIT_OUT_PAGE, showsFitOutCallout } from "@/lib/fitout-callout";

/** Compact pointer to the fit-out page, shown after the main content of service, location and blog pages. */
export function FitOutCallout() {
  const pathname = useLocation({ select: (l) => l.pathname });
  if (!showsFitOutCallout(pathname)) return null;
  return (
    <aside data-fitout-callout data-no-auto-reveal aria-labelledby="fitout-callout-heading" className="border-t border-border bg-surface py-10">
      <div className="container mx-auto px-6 max-w-5xl flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <h2 id="fitout-callout-heading" className="text-xl md:text-2xl text-navy font-medium">Fit-out company or interior designer?</h2>
          <p className="mt-2 text-muted-foreground font-light">Send your drawings or BOQ and we will price the glass and aluminium package.</p>
        </div>
        <Button asChild size="lg" className="shrink-0 self-start md:self-auto">
          <Link to={FIT_OUT_PAGE}>See fit-out solutions <ArrowRight size={16} /></Link>
        </Button>
      </div>
    </aside>
  );
}
