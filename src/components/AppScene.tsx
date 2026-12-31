"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { Loader } from "@/components/Loader";
import { PIPELINE } from "@/data/projects";

type AppSceneProps = {
  stepsRef: RefObject<HTMLOListElement | null>;
  onFail: () => void;
};

export function AppScene({ stepsRef, onFail }: AppSceneProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  // Otherwise it only starts loading once the 3D code is here
  preload(PIPELINE.picture.src, { as: "image" });

  useEffect(() => {
    const stage = stageRef.current;
    const steps = stepsRef.current;

    if (!stage || !steps) {
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;

    async function start(stageElement: HTMLElement, stepElements: Element[]) {
      try {
        const { startScene } = await import("@/scene/startScene");

        await startScene({
          stage: stageElement,
          steps: stepElements,
          pictureUrl: PIPELINE.picture.src,
          signal,
        });
        setIsReady(true);
      } catch (error) {
        if (!signal.aborted) {
          console.warn("The 3D scene couldn't start, so the page is shown without it.", error);
          onFail();
        }
      }
    }

    void start(stage, [...steps.children]);

    return () => controller.abort();
  }, [stepsRef, onFail]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 z-2 w-full desk:w-[60%]"
    >
      <div
        ref={stageRef}
        data-stage
        className="pointer-events-auto sticky top-0 isolate h-[50svh] cursor-grab touch-pan-y bg-orange active:cursor-grabbing desk:h-svh desk:bg-transparent"
      >
        {!isReady && <Loader />}
      </div>
    </div>
  );
}
