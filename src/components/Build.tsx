"use client";

import { useCallback, useRef, useState } from "react";
import { AppScene } from "@/components/AppScene";
import { Hero } from "@/components/Hero";
import { Steps } from "@/components/Steps";

/** The hero and the steps, with the 3D app that gets put together next to them. */
export function Build() {
  const stepsRef = useRef<HTMLOListElement>(null);
  const [isPlain, setIsPlain] = useState(false);
  const showPlainPage = useCallback(() => setIsPlain(true), []);

  return (
    <div className="group/build relative" data-plain={isPlain || undefined}>
      {!isPlain && <AppScene stepsRef={stepsRef} onFail={showPlainPage} />}
      <Hero />
      <Steps ref={stepsRef} />
    </div>
  );
}
