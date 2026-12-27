export interface FaqItem {
  q: string;
  a: string;
}

export function FaqList({ faqs, heading = "Frequently asked questions" }: { faqs: FaqItem[]; heading?: string }) {
  return (
    <section className="py-16 bg-surface">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-2xl md:text-3xl text-navy font-medium mb-6">{heading}</h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5 rounded-2xl border border-border bg-background">
              <summary className="cursor-pointer text-navy font-medium list-none flex justify-between gap-4">
                <span>{f.q}</span>
                <span className="text-orange text-xl leading-none group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground font-light leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
