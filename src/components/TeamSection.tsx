import { TEAM_MEMBERS } from "@/data/site";

interface TeamSectionProps {
  heading?: string;
  eyebrow?: string;
  intro?: string;
  subheading?: string;
  closingNote?: string;
  showBio?: boolean;
}

export function TeamSection({
  heading = "Meet the People Behind Pawparazzi",
  eyebrow = "WHO ARE WE?",
  intro = "Pawparazzi is a P6 Ventures brand, and the name comes from all of us, Pratap, Poonam, Prathima, Prajwal, Pax, and Prancer. Pawparazzi began with Prathima’s love for pets and her wish to create a place where every pet receives the care they truly deserve, from quality pet products to gentle grooming. What started as one person’s dream is now something we all proudly share.",
  subheading = "Meet the Humans (Hoomans) Behind Pawparazzi:",
  closingNote = "When you trust us with your pet, you’re trusting fellow pet parents who truly get it.",
  showBio = false,
}: TeamSectionProps) {
  return (
    <section className="bg-white py-[65px] lg:py-[110px]">
      <div className="p6-section-px">
        <div className="max-w-[820px]">
          <h6 className="font-heading text-[14px] font-medium uppercase leading-[14px] tracking-[1px] text-[#A3342D]">
            {eyebrow}
          </h6>
          <h2 className="mt-3 font-heading text-[31px] font-medium leading-[1.13] text-[#A3342D] sm:text-[47px] sm:leading-[53.11px]">
            {heading}
          </h2>
          <p className="mt-4 font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
            {intro}
          </p>
          {subheading && (
            <h6 className="mt-6 font-heading text-[19px] font-medium leading-[24.035px] text-black">
              {subheading}
            </h6>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2 xl:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.name} className="group">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-[#F1E8DB]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-4">
                <h6 className="font-heading text-[19px] font-medium leading-[24.035px] text-black">
                  {member.name}
                </h6>
                <p className="mt-1 font-sans text-[15px] font-normal leading-[18px] text-[#86898C]">
                  {member.role}
                </p>
                {showBio && (
                  <p className="mt-2 font-sans text-[14px] leading-[22px] text-[#86898C]">
                    {member.bio}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {closingNote && (
          <p className="mt-10 font-sans text-[16px] font-normal leading-[26px] text-[#86898C]">
            {closingNote}
          </p>
        )}
      </div>
    </section>
  );
}
