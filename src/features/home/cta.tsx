import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button";

export function HomeCta({ label = "Start a project" }: { label?: string }) {
  return (
    <Magnetic>
      <ButtonLink href="/contact" size="lg" arrow>
        {label}
      </ButtonLink>
    </Magnetic>
  );
}
