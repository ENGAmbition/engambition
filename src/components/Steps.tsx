import type { Ref } from "react";
import { STEPS } from "@/data/steps";

/* The last step is taller so there's time for the bolts to go in and the app to turn around. */
const PHONE_LAYOUT = "h-[60svh] pt-[30px] last:h-svh";
const DESK_LAYOUT = "desk:h-svh desk:w-[42%] desk:pt-(--rest) desk:pr-0 desk:last:h-[160svh]";
const PLAIN_LAYOUT = "group-data-plain/build:h-auto! group-data-plain/build:py-[40px]";

type StepsProps = {
  ref: Ref<HTMLOListElement>;
};

export function Steps({ ref }: StepsProps) {
  return (
    <ol
      ref={ref}
      className="[--rest:calc(50svh+30px)] group-data-plain/build:pb-[40px] desk:[--rest:calc(50svh-90px)]"
    >
      {STEPS.map(({ name, text }) => (
        <li key={name} className={`px-side ${PHONE_LAYOUT} ${DESK_LAYOUT} ${PLAIN_LAYOUT}`}>
          <div className="sticky top-(--rest) grid gap-[22px] group-data-plain/build:static">
            <h2 className="text-step font-black uppercase font-stretch-130%">{name}</h2>
            <p className="text-lead">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
