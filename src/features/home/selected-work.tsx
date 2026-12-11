import { work } from "@/content/work";
import { CaseCard } from "@/features/work/case-card";
import { HorizontalShowcase } from "./horizontal-showcase";

export function HomeSelectedWork() {
  return (
    <HorizontalShowcase>
      {work.map((study) => (
        <CaseCard key={study.slug} study={study} />
      ))}
    </HorizontalShowcase>
  );
}
