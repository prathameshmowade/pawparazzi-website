import { TRANSFORMATION_IMAGES } from "@/data/site";

interface TransformationsGalleryProps {
  heading?: string;
}

export function TransformationsGallery({
  heading = "Real pets. Real transformations.",
}: TransformationsGalleryProps) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
            RESULTS & MOMENTS
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-black sm:text-4xl">
            {heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {TRANSFORMATION_IMAGES.map((img) => (
            <div
              key={img.src}
              className="group aspect-[4/5] overflow-hidden rounded-2xl border border-brand-border bg-brand-cream"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
