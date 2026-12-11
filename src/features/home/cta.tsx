import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button";
import type { Route } from "next";

export function HomeCta({
  label = "Start a project",
  href = "/contact",
}: {
  label?: string;
  href?: Route;
}) {
  return (
    <Magnetic>
      <ButtonLink href={href} size="lg" arrow>
        {label}
      </ButtonLink>
    </Magnetic>
  );
}
