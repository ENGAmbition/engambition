import { Bolt } from "@/components/Bolt";
import { TEAM_SIZE, TEAM_TEXT } from "@/data/team";

const MEMBERS = Array.from({ length: TEAM_SIZE }, (_, index) => index);

export function Team() {
  return (
    <section
      id="team"
      className="grid items-center gap-[48px] px-side py-[80px] desk:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] desk:gap-[60px] desk:py-[120px]"
    >
      <div className="grid gap-[28px]">
        <strong className="text-count font-black font-stretch-150%">{TEAM_SIZE}</strong>
        <p className="text-lead">{TEAM_TEXT}</p>
      </div>
      <ul aria-hidden="true" className="grid grid-cols-5 gap-[clamp(10px,1.6vw,26px)]">
        {MEMBERS.map((member) => (
          <li key={member} className="group">
            <Bolt />
          </li>
        ))}
      </ul>
    </section>
  );
}
