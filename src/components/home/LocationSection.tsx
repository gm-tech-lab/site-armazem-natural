import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { StoreLocationCard } from "@/components/shared/StoreLocationCard";
import { siteConfig } from "@/config/site";

export function LocationSection() {
  return (
    <Section id="localizacao" variant="surface" padding="lg" className="scroll-mt-36" fullHeight>
      <Heading as="h2" size="lg" className="text-primary mb-10">
        Duas lojas em {siteConfig.city}-{siteConfig.state}
      </Heading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {siteConfig.locations.map((location) => (
          <StoreLocationCard key={location.id} location={location} />
        ))}
      </div>
    </Section>
  );
}
