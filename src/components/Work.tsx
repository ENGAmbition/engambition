import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { PROJECTS, type Project } from "@/data/projects";

type ProjectPreviewProps = {
  project: Project;
};

function ProjectPreview({ project }: ProjectPreviewProps) {
  const { name, text, url, picture, pictureText } = project;

  return (
    <article className="grid gap-[34px] desk:gap-[56px]">
      <a href={url} className="group block overflow-hidden rounded-[12px]">
        <Image
          src={picture}
          alt={pictureText}
          className="block h-auto w-full transition-transform duration-600 ease-[ease] group-hover:scale-103"
        />
      </a>
      <div className="grid items-start gap-x-[60px] gap-y-[20px] desk:grid-cols-2">
        <h3 className="text-project font-black font-stretch-115%">{name}</h3>
        <p className="text-lead">{text}</p>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section
      id="work"
      className="grid gap-[34px] bg-white px-side py-[80px] desk:gap-[56px] desk:py-[120px]"
    >
      <SectionHeading>{"What we've built"}</SectionHeading>
      {PROJECTS.map((project) => (
        <ProjectPreview key={project.url} project={project} />
      ))}
    </section>
  );
}
