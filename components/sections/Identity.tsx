import { IdentityDomainExplorer } from "@/components/motion/IdentityDomainExplorer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { identityDomains } from "@/content/identity";

export function Identity() {
  return (
    <>
      <SectionHeading
        id="identity-heading"
        number="01"
        title="Software x Networks x AI"
        description="Three connected disciplines, applied as one engineering practice."
      />

      <IdentityDomainExplorer domains={identityDomains} />
    </>
  );
}
