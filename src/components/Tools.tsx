import { FitLine } from "@/components/FitLines";
import { SectionHeading } from "@/components/SectionHeading";
import { TOOLS } from "@/data/tools";

const LARGEST_TOOL = "150px";

export function Tools() {
  return (
    <section className="bg-black px-side py-[80px] text-white desk:py-[120px]">
      <SectionHeading>What we build with</SectionHeading>
      <ul className="mt-[40px] grid gap-[0.1em] leading-[0.86] font-black desk:mt-[60px]">
        {TOOLS.map((tool) => (
          <li
            key={tool.text}
            className="@container transition-colors duration-200 ease-[ease] hover:text-orange"
          >
            <FitLine line={tool} largest={LARGEST_TOOL} />
          </li>
        ))}
      </ul>
    </section>
  );
}
