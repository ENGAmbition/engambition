import Link from "next/link";
import type { ReactNode } from "react";

const BUTTON_STYLE =
  "inline-flex min-h-[56px] items-center rounded-[8px] bg-black px-[26px] text-[18px] font-extrabold text-white outline-black transition-transform duration-200 hover:-translate-y-[3px]";

type ButtonProps = {
  href: string;
  children: ReactNode;
};

export function Button({ href, children }: ButtonProps) {
  const isPage = href.startsWith("/");

  if (isPage) {
    return (
      <Link href={href} className={BUTTON_STYLE}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={BUTTON_STYLE}>
      {children}
    </a>
  );
}
