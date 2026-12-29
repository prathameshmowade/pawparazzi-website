import type { Metadata } from "next";
import { LOCATIONS, MADHAPUR_FAQS } from "@/data/site";
import { LocationPageTemplate, type LocationPageData } from "@/components/LocationPageTemplate";

export const metadata: Metadata = {
  title: "Premium Pet Shop and Grooming Spa in Madhapur",
  description:
    "Visit premium pet shop and grooming spa in Madhapur for dog haircut, clean coat, trimmed nails, fresh breath care, dog food, pet food and toys today!",
};

const madhapur = LOCATIONS[0];

const DATA: LocationPageData = {
  eyebrow: "Live near HITEC City? Tired of long drives for good pet care?",
  h1: "Pet Grooming, Spa & Photography in Madhapur, Hyderabad",
  introParagraph:
    "Your pet deserves premium grooming, relaxing spa therapy, & beautiful photography right here in Madhapur. Just expert care your pet feels, sees, and enjoys.",
  highlights: ["No rushed sessions", "No harsh products", "No stressful handling"],
  perks: [
    "Spa from ₹800",
    "Photography from ₹19,500",
    "Indie Homegrown Brand",
    "Certified Pet Care Experts",
    "All-in-One Pet Wellness Studio",
    "Trusted by Hyderabad Pet Parents",
  ],
  whyEyebrow: "WHY MADHAPUR PET PARENTS CHOOSE PAWPARAZZI",
  whyHeading: "Discover a Trusted Pet Shop and Pet Grooming Services in Madhapur",
  whySubheading: "Fast lives. Busy schedules. Big hearts. And pets who still deserve the very best care.",
  whyIntro:
    "At Pawparazzi, we understand the rhythm of life in Madhapur, HITEC City, and Hyderabad’s IT corridor, and we’ve built our experience to fit seamlessly into your routine.",
  whyCards: [
    {
      title: "Beat the IT Corridor Lifestyle Stress",
      description:
        "Long workdays, packed schedules, and endless screen time leave little room for slow, careful home grooming. Our professional pet grooming in Madhapur fits neatly into your routine.",
    },
    {
      title: "Hyderabad Climate, Madhapur Reality",
      description:
        "Hyderabad’s heat, dust, humidity, and monsoon moisture can take a serious toll on your pet’s skin, coat, and overall comfort. Our pet spa treatments are tailored for every season.",
    },
    {
      title: "One Visit. Complete Pet Care.",
      description:
        "Why hop between three different places? At Pawparazzi, your pet can enjoy professional grooming & a calm, thoughtful retail shopping experience in one relaxed, unrushed visit.",
    },
    {
      title: "Designed for Anxious & Sensitive Pets",
      description:
        "Not all pets love grooming and that’s okay. Our studio is built around low-stress handling, calm energy, patient staff, and gentle processes.",
    },
  ],
  servicesEyebrow: "OUR SERVICES IN MADHAPUR",
  servicesHeading: "Complete Pet Care in Madhapur Under One Roof",
  services: [
    {
      title: "Pet Grooming",
      description:
        "From basic hygiene to full breed-specific styling. Clean coat, trimmed nails, fresh breath, and zero rushed handling. Ideal for busy pet parents in Madhapur.",
      image: "/wp-content/uploads/2026/02/DSC09245-copy1-scaled-e1772072588477.jpg",
      href: "/pet-grooming",
    },
    {
      title: "Retail Shopping",
      description:
        "A calm & thoughtful shopping experience with Indie Homegrown brands that care for your fur-baby. Products made in small batches with a whole lot of love.",
      image: "/wp-content/uploads/2026/02/DSC03089-copy-1-scaled.jpg",
      href: "/services",
    },
    {
      title: "Professional Pet Photography On Request",
      description:
        "Studio & outdoor photoshoots in Hyderabad. Capture your pet’s personality with timeless portraiture.",
      image: "/wp-content/uploads/2026/03/DSC06620-copy-scaled.jpg",
      href: "/pet-photography",
    },
  ],
  diffEyebrow: "WHY PAWPARAZZI MADHAPUR",
  diffHeading: "Why Pawparazzi Madhapur Is Different",
  includesEyebrow: "WHAT EVERY VISIT INCLUDES",
  includesHeading: "What Your Pet Gets at Pawparazzi Madhapur",
  teamHeading: "A Family-Run Pet Wellness Studio in Hyderabad",
  teamClosing:
    "When you trust us with your pet, you’re trusting fellow pet parents who truly get it.",
  resultsHeading: "Real Pets from Madhapur. Real Transformations.",
  reviewsEyebrow: "WHAT MADHAPUR PET PARENTS SAY",
  reviewsHeading: "Trusted by Pet Parents Near HITEC City",
  studioCard: {
    title: "Pawparazzi Madhapur – Pet Grooming, Spa & Photography Studio",
    perks: [
      "Easy access from HITEC City, Gachibowli, Kondapur",
      "Studio & outdoor photography nearby",
      "Advance booking recommended",
    ],
    visitLabel: "VISIT PAWPARAZZI MADHAPUR",
    address: "Kavuri Hills, Madhapur, Hyderabad",
    hours: "Mon–Sun: 9:00 AM – 8:00 PM",
    phone: "98496 99511",
  },
  faqs: MADHAPUR_FAQS,
  ctaHeading: "Your Pet Deserves Better Care Right Here in Madhapur.",
  ctaSubtitle: "Premium grooming. Real wellness. Beautiful memories.",
  address: madhapur.address,
  mapUrl: madhapur.mapUrl,
};

export default function MadhapurPage() {
  return <LocationPageTemplate data={DATA} />;
}
