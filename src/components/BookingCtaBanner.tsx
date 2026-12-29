import { Calendar } from "lucide-react";
import { SITE_INFO } from "@/data/site";

interface BookingCtaBannerProps {
  heading?: string;
  subtitle?: string;
  buttonText?: string;
  href?: string;
  backgroundImage?: string;
}

export function BookingCtaBanner({
  heading = "Book today. See the difference from the very first visit.",
  subtitle = "Your Pet Deserves the Pawparazzi Experience",
  buttonText = "Book Now",
  href = SITE_INFO.whatsappHref,
  backgroundImage = "/wp-content/uploads/2026/02/DSC08976-copy111-1.jpg",
}: BookingCtaBannerProps) {
  return (
    <section
      className="relative flex min-h-[320px] items-center justify-center bg-cover bg-center py-[50px] lg:min-h-[40vw] lg:py-20"
      style={{ backgroundImage: `url('${backgroundImage}')` }}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div className="p6-section-px relative z-10 w-full text-center">
        <h2 className="mx-auto max-w-[920px] font-heading text-[36px] font-medium leading-[39.78px] tracking-[-1.14px] text-white lg:text-[57px] lg:leading-[62.985px]">
          {heading}
        </h2>
        <p className="mx-auto mt-[15px] max-w-[700px] font-sans text-[15px] font-normal leading-[24px] text-white md:mt-6 md:text-[16px] md:leading-[26px]">
          {subtitle}
        </p>
        <div className="mt-[20px] md:mt-7">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-[10px] bg-[#A3342D] px-[32px] py-[14px] font-heading text-[16px] font-medium leading-[19px] text-white transition-colors hover:bg-[#911B13] xl:px-[40px] xl:py-[18px]"
          >
            <Calendar className="h-4 w-4" />
            <span>{buttonText}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
