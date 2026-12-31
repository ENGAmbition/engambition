import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { FitLines } from "@/components/FitLines";
import { SITE_NAME } from "@/config/site";
import { NOT_FOUND_TITLE } from "@/data/lines";

export const metadata: Metadata = {
  title: `Page not found - ${SITE_NAME}`,
};

export default function NotFoundPage() {
  return (
    <main className="grid min-h-svh content-center justify-items-start gap-[34px] px-side py-[80px]">
      <h1 className="@container w-full leading-[0.86] font-black uppercase">
        <FitLines lines={NOT_FOUND_TITLE} />
      </h1>
      <Button href="/">Go to the home page</Button>
    </main>
  );
}
