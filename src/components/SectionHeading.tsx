type SectionHeadingProps = {
  children: string;
};

export function SectionHeading({ children }: SectionHeadingProps) {
  return <h2 className="text-heading font-black uppercase font-stretch-130%">{children}</h2>;
}
