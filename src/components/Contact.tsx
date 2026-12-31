import { Button } from "@/components/Button";
import { FitLines } from "@/components/FitLines";
import { GITHUB_URL } from "@/config/site";
import { CONTACT_TITLE } from "@/data/lines";

export function Contact() {
  return (
    <section
      id="contact"
      className="grid justify-items-start gap-[34px] px-side pt-[90px] pb-[80px] desk:pt-[130px] desk:pb-[120px]"
    >
      <h2 className="@container w-full leading-[0.9] font-black uppercase">
        <FitLines lines={CONTACT_TITLE} />
      </h2>
      <Button href={GITHUB_URL}>Find us on GitHub</Button>
    </section>
  );
}
