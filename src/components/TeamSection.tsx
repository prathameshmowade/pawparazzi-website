import { ReactNode } from "react";
import { TEAM_MEMBERS } from "@/data/site";

interface TeamMemberItem {
  name: string;
  role: string;
  bio: string;
  image: string;
}

interface TeamSectionProps {
  heading?: ReactNode;
  eyebrow?: string;
  hideEyebrow?: boolean;
  intro?: string;
  subheading?: string;
  closingNote?: string;
  showBio?: boolean;
  members?: TeamMemberItem[];
  variant?: "default" | "about";
  alignLeftHeading?: boolean;
}

export function TeamSection({
  heading = (
    <>
      Meet the People
      <br className="hidden xl:inline" /> Behind Pawparazzi
    </>
  ),
  eyebrow = "WHO ARE WE?",
  hideEyebrow = false,
  intro = "Pawparazzi is a P6 Ventures brand, and the name comes from all of us, Pratap, Poonam, Prathima, Prajwal, Pax, and Prancer. Pawparazzi began with Prathima’s love for pets and her wish to create a place where every pet receives the care they truly deserve, from quality pet products to gentle grooming. What started as one person’s dream is now something we all proudly share.",
  subheading = "Meet the Humans (Hoomans) Behind Pawparazzi:",
  closingNote = "When you trust us with your pet, you’re trusting fellow pet parents who truly get it.",
  showBio = false,
  members = TEAM_MEMBERS,
  variant = "default",
  alignLeftHeading = false,
}: TeamSectionProps) {
  const displayBio = showBio || variant === "about";

  return (
    <section className="bg-white py-[50px] lg:py-[5vw]">
      <div className="p6-section-px">
        <div className={alignLeftHeading ? "text-left" : "text-center"}>
          {!hideEyebrow && eyebrow && (
            <h6 className="font-heading text-[13px] font-medium uppercase leading-[1em] tracking-[1px] text-[#A3342D] md:text-[14px]">
              {eyebrow}
            </h6>
          )}
          <h2
            className={`${!hideEyebrow && eyebrow ? "mt-3 " : ""}font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]`}
          >
            {heading}
          </h2>
          {intro && (
            <p
              className={`${
                alignLeftHeading ? "mt-4 max-w-[960px]" : "mx-auto mt-4 max-w-[960px]"
              } font-sans text-[15px] font-normal leading-[24.375px] text-[#86898C] md:text-[16px] md:leading-[26px]`}
            >
              {intro}
            </p>
          )}
          {subheading && (
            <h6 className="mt-6 font-heading text-[17px] font-medium leading-[22px] text-black md:text-[19px] md:leading-[24.035px]">
              {subheading}
            </h6>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2 xl:grid-cols-3">
          {members.map((member) => (
            <div key={member.name} className="group">
              <div className="mb-[15px] aspect-[4/5] w-full overflow-hidden rounded-[10px] md:mb-[20px] xl:mb-[30px]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full rounded-[10px] object-cover transition-transform duration-[350ms] ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="text-left">
                {variant === "about" ? (
                  <h3 className="mb-[6px] font-heading text-[26px] font-medium leading-[1.18] text-black md:text-[35px] md:leading-[40.25px]">
                    {member.name}
                  </h3>
                ) : (
                  <h6 className="mb-[5px] font-heading text-[17px] font-medium leading-[22px] text-black md:text-[19px] md:leading-[24.035px]">
                    {member.name}
                  </h6>
                )}
                <p className="font-sans text-[15px] font-normal leading-[21px] text-[#86898C]">
                  {member.role}
                </p>
                {displayBio && (
                  <p className="mt-2 font-sans text-[15px] leading-[24px] text-[#86898C]">
                    {member.bio}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {closingNote && (
          <p className="mt-10 text-center font-sans text-[15px] font-normal leading-[24.375px] text-[#86898C] md:text-left md:text-[16px] md:leading-[26px]">
            {closingNote}
          </p>
        )}
      </div>
    </section>
  );
}
