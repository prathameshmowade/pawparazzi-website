import { TEAM_MEMBERS } from "@/data/site";

interface TeamSectionProps {
  heading?: string;
  eyebrow?: string;
  intro?: string;
  closingNote?: string;
  showBio?: boolean;
}

export function TeamSection({
  heading = "Meet the People Behind Pawparazzi",
  eyebrow = "WHO ARE WE?",
  intro = "Pawparazzi is a P6 Ventures brand, and the name comes from all of us: Pratap, Poonam, Prathima, Prajwal, Pax, and Prancer. Pawparazzi began with our love for pets and our promise to treat every fur-baby like family.",
  closingNote = "When you trust us with your pet, you’re trusting fellow pet parents who truly get it.",
  showBio = false,
}: TeamSectionProps) {
  return (
    <section className="bg-brand-cream-soft py-16 sm:py-20">
      <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
            {eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-slate">{intro}</p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="group overflow-hidden rounded-2xl border border-brand-border bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-brand-cream">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-heading text-base font-bold text-black">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-brand-primary">
                  {member.role}
                </p>
                {showBio && (
                  <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                    {member.bio}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {closingNote && (
          <p className="mt-8 text-center font-heading text-base font-medium text-brand-slate">
            {closingNote}
          </p>
        )}
      </div>
    </section>
  );
}
