import type { Metadata } from "next";
import { LOCATIONS, NALLAGANDLA_FAQS, NALLAGANDLA_TEAM_MEMBERS } from "@/data/site";
import { LocationPageTemplate, type LocationPageData } from "@/components/LocationPageTemplate";

export const metadata: Metadata = {
  title: "Trusted Pet Shop and Grooming Spa in Nallagandla",
  description:
    "Choose trusted pet shop and grooming spa in Nallagandla for dog haircut, clean coat, trimmed nails, fresh breath care, dog food and fun toys. Book now!",
};

const nallagandla = LOCATIONS[1];

const DATA: LocationPageData = {
  eyebrow: "LIVE NEAR NALLAGANDLA, NARSINGI, ORR, GACHIBOWLI, OR TELLAPUR?",
  eyebrowLine2: "TIRED OF DRIVING ACROSS HYDERABAD FOR SAFE, GENTLE, HIGH-QUALITY PET CARE?",
  h1: "Pet Grooming, Luxury Spa & Dog Photography Studio in Nallagandla, Hyderabad",
  introParagraph:
    "Welcome to Pawparazzi, Nallagandla — your neighbourhood’s boutique pet spa. From professional dog & cat grooming and a relaxed retail shopping experience to emotion-filled pet photography, we bring premium care closer to home.",
  highlights: ["No rushed sessions", "No harsh products", "No stressful handling"],
  perks: [
    "Spa from ₹800",
    "Photography from ₹19,500",
    "Indie Homegrown Brand",
    "Certified Pet Care Experts",
    "Premium All-in-One Studio",
    "Loved by Hyderabad Pet Parents",
  ],
  whyEyebrow: "Why Nallagandla Pet Parents Choose Pawparazzi",
  whyHeading: "Why Pet Parents in Nallagandla Choose Professional Care",
  whySubheading: "Growing neighbourhoods. Longer commutes. Busier family schedules. And pets who still deserve calm, thoughtful, premium care.",
  whyIntro:
    "At Pawparazzi, we understand life around Nallagandla, Narsingi, ORR, Tellapur, and Gachibowli, and we’ve designed our pet grooming in Nallagandla to fit effortlessly into your week.",
  whyCards: [
    {
      title: "Heavy ORR Schedules Demand Better Grooming Solutions",
      description:
        "Daily travel on the Outer Ring Road (ORR) and packed routines often turn home grooming into a rushed, stressful task. Our Nallagandla spa makes calm care effortless.",
    },
    {
      title: "Dust, Heat & Monsoon Humidity — Real Local Challenges",
      description:
        "Open layouts, ongoing development, and traffic dust settle quickly on your pet’s coat. Add Hyderabad’s heat and monsoon humidity, and professional skin & coat care becomes essential.",
    },
    {
      title: "One Visit. Complete Pet Care.",
      description:
        "Why divide your day between multiple places? Enjoy professional grooming, Indie Homegrown retail brands, and portrait sessions in Nallagandla in one visit.",
    },
    {
      title: "Designed for Nervous, Shy & Rescue Pets",
      description:
        "Every Pawparazzi studio is built around low-stress handling and emotional safety. Quiet spaces, patient grooming, and gentle touch help sensitive pets relax.",
    },
  ],
  servicesEyebrow: "OUR SERVICES IN NALLAGANDLA",
  servicesHeading: "Complete Pet Care in Nallagandla – Under One Roof",
  services: [
    {
      title: "Pet Grooming",
      description:
        "Full grooming, hygiene trims, breed styling, and maintenance care — handled patiently with pet-safe products for families in Nallagandla, Manikonda, Tellapur, and Gachibowli.",
      image: "/wp-content/uploads/2026/02/DSC09245-copy1-scaled-e1772072588477.jpg",
      href: "/pet-grooming",
    },
    {
      title: "Retail Shopping",
      description:
        "A calm & thoughtful shopping experience with Indie Homegrown brands that care for your fur-baby. Products made in small batches with love.",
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
  diffEyebrow: "WHY PAWPARAZZI NALLAGANDLA",
  diffHeading: "Why Pawparazzi Nallagandla Is Different",
  includesEyebrow: "WHAT EVERY VISIT INCLUDES",
  includesHeading: "What Your Pet Gets at Pawparazzi Nallagandla",
  teamHeading: "A Family-Run Pet Wellness Studio in Hyderabad",
  teamClosing:
    "When you trust us with your pet, you’re trusting fellow pet parents.",
  teamMembers: NALLAGANDLA_TEAM_MEMBERS,
  showTransformations: false,
  showInstagram: false,
  resultsHeading: "Real Pets from Nallagandla. Real Transformations.",
  reviewsEyebrow: "WHAT NALLAGANDLA PET PARENTS SAY",
  reviewsHeading: "Trusted by Pet Parents Around Nallagandla & ORR",
  studioCard: {
    title: "Pawparazzi Madhapur Pet Grooming, Spa & Photography Studio",
    perks: [
      "Easy access from Narsingi, Puppalaguda, Manikonda, Kollur",
      "Near ORR – quick in and out",
      "Advance booking recommended",
    ],
    visitLabel: "VISIT PAWPARAZZI MADHAPUR",
    address: "Nallagandla Road, opp. Aparna Sarovar Grande, HUDA Layout, Nallagandla, Hyderabad",
    hours: "Mon–Sun: 9:00 AM – 8:00 PM",
    phone: "98496 99511",
  },
  faqs: NALLAGANDLA_FAQS,
  ctaHeading: "Better Pet Care Starts Right Here in Nallagandla.",
  ctaSubtitle: "Premium grooming. Real wellness. Beautiful memories.",
  address: nallagandla.address,
  mapUrl: nallagandla.mapUrl,
  heroImage: "/wp-content/uploads/2026/02/DSC08534-copy21-scaled.jpg",
};

export default function NallagandlaPage() {
  return <LocationPageTemplate data={DATA} />;
}
