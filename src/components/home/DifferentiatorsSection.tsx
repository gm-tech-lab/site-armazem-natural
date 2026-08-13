import VerifiedIcon from "@mui/icons-material/Verified";
import StorefrontIcon from "@mui/icons-material/Storefront";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import { Section } from "@/components/ui/Section";

const DIFFERENTIATORS = [
  { icon: VerifiedIcon, title: "Única loja com esse propósito", description: "Tudo em produtos naturais, num só lugar, em Dourados-MS." },
  { icon: StorefrontIcon, title: "Duas lojas físicas", description: "Jardim Central e Vila Aurora, além de atendimento pelo WhatsApp." },
  { icon: LocalShippingIcon, title: "Fazemos entrega", description: "Combine a entrega ou a retirada direto com a nossa equipe." },
];

export function DifferentiatorsSection() {
  return (
    <Section variant="surface" padding="lg" fullHeight>
      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {DIFFERENTIATORS.map((item) => (
          <li key={item.title} className="flex flex-col items-center text-center gap-3 p-6">
            <span className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <item.icon />
            </span>
            <h3 className="font-headline text-base font-semibold text-stone-800">{item.title}</h3>
            <p className="text-sm text-stone-600">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
