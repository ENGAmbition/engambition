import { Button } from "@/components/Button";
import { FitLines } from "@/components/FitLines";
import { SITE_DESCRIPTION } from "@/config/site";
import { TITLE } from "@/data/lines";

const PHONE_LAYOUT =
  "flex-col-reverse justify-end gap-[26px] pt-[calc(50svh+8px)] pb-[60px] group-data-plain/build:pt-[104px]";
const DESK_LAYOUT =
  "desk:h-svh desk:min-h-[640px] desk:flex-col desk:justify-between desk:gap-[40px] desk:pt-[140px] desk:pb-[40px] desk:group-data-plain/build:pt-[140px]";

export function Hero() {
  return (
    <section className={`flex px-side ${PHONE_LAYOUT} ${DESK_LAYOUT}`}>
      <div className="grid justify-items-start gap-[22px] desk:w-[38%] desk:gap-[28px]">
        <p className="text-lead">{SITE_DESCRIPTION}</p>
        <Button href="#work">{"See what we've built"}</Button>
      </div>
      <h1 className="@container leading-[0.86] font-black uppercase">
        <FitLines lines={TITLE} />
      </h1>
    </section>
  );
}
