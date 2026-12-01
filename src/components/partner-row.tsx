import { Link } from "@tanstack/react-router";
import type { Provider } from "@/data/providers";
import { ProviderLogo } from "@/components/provider-logo";

export type PartnerRowProvider = Pick<Provider, "slug" | "name" | "tagline"> & {
  startingPriceGB?: number;
  priceNote?: string;
  href?: string;
};

export function PartnerRow({ provider }: { provider: PartnerRowProvider }) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-md border border-border bg-card p-5 shadow-card sm:flex-row sm:items-center sm:gap-6">
      <ProviderLogo provider={provider} size="lg" />
      <div className="flex-1">
        <p className="text-base font-semibold text-foreground">{provider.name} — {provider.tagline}</p>
        <p className="mt-1 text-xs italic text-muted-foreground">
          ({provider.priceNote ?? `Pricing from $${provider.startingPriceGB}/GB`} — terms apply.)
        </p>
      </div>
      <a
        href={provider.href ?? `/go/${provider.slug}`}
        target="_blank"
        rel="noopener noreferrer sponsored nofollow"
        className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-blue-hover"
      >
        Visit Site
      </a>
    </div>
  );
}

export { ProviderLogo };

