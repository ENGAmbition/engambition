import type { StaticImageData } from "next/image";
import pipelinePicture from "@/assets/pipeline.webp";

export type Project = {
  name: string;
  text: string;
  url: string;
  picture: StaticImageData;
  pictureText: string;
};

export const PIPELINE: Project = {
  name: "Pipeline to Success",
  text: "A website for the Guelph club that helps students get into clinics, research and MCAT prep.",
  url: "https://www.pipelinetosuccess.ca/",
  picture: pipelinePicture,
  pictureText: "The Pipeline to Success home page",
};

export const PROJECTS: Project[] = [PIPELINE];
