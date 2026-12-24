// Service pages offered as related links. Merged services point at the page that was kept.
export const ALL_SERVICES = [
  { slug: "glass-partition-dubai", label: "Frameless Glass Partitions", to: "/glass-partition-dubai" },
  { slug: "aluminium-doors-dubai", label: "Aluminium Doors", to: "/services/aluminium-doors-dubai" },
  { slug: "aluminium-windows-dubai", label: "Aluminium Windows", to: "/services/aluminium-windows-dubai" },
  { slug: "shower-glass-dubai", label: "Shower Enclosures", to: "/shower-glass-dubai" },
  { slug: "custom-mirrors-dubai", label: "Custom Mirrors", to: "/services/custom-mirrors-dubai" },
  { slug: "glass-facade-dubai", label: "Glass Facades", to: "/glass-facade-dubai" },
] as const;

export function relatedFor(slug: string) {
  return ALL_SERVICES.filter((s) => s.slug !== slug).map((s) => ({ to: s.to, label: s.label }));
}
