import { CouncilMember } from "@/types/team";
import CouncilMemberCard from "./CouncilMemberCard";

interface CouncilSectionProps {
  members: CouncilMember[];
}

export default function CouncilSection({ members }: CouncilSectionProps) {
  return (
    <div className="flex flex-col gap-[80px] items-start w-full">
      <div className="flex flex-col items-start leading-[1.1] pl-0 pr-0 md:pr-[204px] w-full">
        <h2 className="font-sans text-[36px] md:text-[48px] font-normal leading-[1.1] tracking-[-0.72px] md:tracking-[-0.96px] text-[#001f33] text-balance">
          International Scientific Board
        </h2>
      </div>
      {/* The negative margin cancels the spacing below the last row of cards, so the next section keeps the page rhythm. */}
      <div className="grid grid-cols-[204px] sm:grid-cols-[repeat(2,204px)] md:grid-cols-[repeat(3,204px)] xl:grid-cols-[repeat(5,204px)] justify-between gap-x-6 w-full -mb-14">
        {members.map((member) => (
          <CouncilMemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}
