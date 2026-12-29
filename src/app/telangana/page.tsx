import type { Metadata } from "next";
import { TELANGANA_FAQS } from "@/data/site";
import { LocationPageTemplate, type LocationPageData } from "@/components/LocationPageTemplate";

export const metadata: Metadata = {
  title: "Premium Pet Shop and Grooming Spa in Telangana",
  description:
    "Visit Pawparazzi pet shop and grooming spa in Telangana for dog haircuts, clean coats, trimmed nails, fresh breath care, dog food, and pet accessories.",
};

const DATA: LocationPageData = {
  eyebrow: "LIVE NEAR HITEC CITY? TIRED OF LONG DRIVES FOR GOOD PET CARE?",
  h1: "Pet Grooming, Spa & Photography in Telangana",
  introParagraph:
    "Your pet deserves premium grooming, relaxing spa therapy, & beautiful photography right here in Telangana. Just expert care your pet feels, sees, and enjoys.",
  highlights: ["No rushed sessions", "No harsh products", "No stressful handling"],
  perks: [
    "Spa from ₹800",
    "Photography from ₹19,500",
    "Indie Homegrown Brand",
    "Certified Pet Care Experts",
    "All-in-One Pet Wellness Studio",
    "Trusted by Telangana Pet Parents",
  ],
  whyEyebrow: "WHY TELANGANA PET PARENTS CHOOSE PAWPARAZZI",
  whyHeading: "Discover a Trusted Pet Shop and Pet Grooming Services in Telangana",
  whySubheading: "Fast lives. Busy schedules. Big hearts. And pets who still deserve the very best care.",
  whyIntro:
    "At Pawparazzi, we understand the rhythm of life across Hyderabad and Telangana, and we’ve built our studios to give your pet calm, thoughtful care in every season.",
  whyCards: [
    {
      title: "Beat the IT Corridor Lifestyle Stress",
      description:
        "Long workdays and packed schedules leave little room for slow, careful home grooming. Our professional pet grooming sessions make regular upkeep calm and dependable.",
    },
    {
      title: "Telangana Climate",
      description:
        "Telangana’s heat, dust, humidity, and monsoon moisture can take a serious toll on your pet’s skin and coat. Our spa treatments are tailored for seasonal comfort.",
    },
    {
      title: "One Visit. Complete Pet Care.",
      description:
        "Enjoy professional grooming, curated Indie Homegrown pet supplies, and portrait photography all under one roof.",
    },
    {
      title: "Designed for Anxious & Sensitive Pets",
      description:
        "Our studios are built around low-stress handling, calm energy, patient staff, and gentle processes.",
    },
  ],
  servicesEyebrow: "OUR SERVICES IN TELANGANA",
  servicesHeading: "Complete Pet Care in Telangana Under One Roof",
  services: [
    {
      title: "Pet Grooming",
      description:
        "From basic hygiene to full breed-specific styling. Clean coat, trimmed nails, fresh breath, and zero rushed handling for busy pet parents in Telangana.",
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
        "Studio & outdoor photoshoots in Telangana. Capture your pet’s personality with timeless portraiture.",
      image: "/wp-content/uploads/2026/03/DSC06620-copy-scaled.jpg",
      href: "/pet-photography",
    },
  ],
  diffEyebrow: "WHY PAWPARAZZI TELANGANA",
  diffHeading: "Why Pawparazzi Telangana Is Different",
  includesEyebrow: "WHAT EVERY VISIT INCLUDES",
  includesHeading: "What Your Pet Gets at Pawparazzi Telangana",
  teamHeading: "A Family-Run Pet Wellness Studio in Telangana",
  teamClosing:
    "When you trust us with your pet, you’re trusting fellow pet parents who truly get it.",
  resultsHeading: "Real Pets from Telangana. Real Transformations.",
  showInstagram: true,
  reviewsEyebrow: "WHAT TELANGANA PET PARENTS SAY",
  reviewsHeading: "Trusted by Pet Parents In Telangana",
  studioCard: {
    title: "Pawparazzi Telangana – Pet Grooming, Spa & Photography Studio",
    perks: [
      "Easy access from HITEC City, Gachibowli, Kondapur",
      "Studio & outdoor photography nearby",
      "Advance booking recommended",
    ],
    visitLabel: "VISIT PAWPARAZZI TELANGANA",
    address: "Kavuri Hills, Madhapur, Hyderabad",
    hours: "Mon–Sun: 9:00 AM – 8:00 PM",
    phone: "98496 99511",
  },
  faqs: TELANGANA_FAQS,
  ctaHeading: "Your Pet Deserves Better Care Right Here in Telangana.",
  ctaSubtitle: "Premium grooming. Real wellness. Beautiful memories.",
};

export default function TelanganaPage() {
  return <LocationPageTemplate data={DATA} />;
}
