export const SITE_INFO = {
  brandName: "Pawparazzi",
  parentCompany: "P6 Ventures",
  phoneDisplay: "+91 9849 69 9511",
  phoneHref: "tel:+919849699511",
  whatsappHref: "https://wa.me/919849699511",
  bookingHref: "https://p6ventures.odoo.com/book/p6ventures",
  instagramHref: "https://www.instagram.com/pawparazzipetstore/",
  instagramHandle: "@pawparazzipetstore",
  portfolioHref: "https://www.pawparazzi.in/commercialprojects",
  emails: ["boop.us@pawparazzi.in", "csm@pawparazzistore.com"],
  hours: "Mon-Sun 9:30AM — 10:30PM",
  logoColor: "/wp-content/uploads/2026/02/cropped-Pawparazzi_Logo-removebg-preview.png",
  logoWhite: "/wp-content/uploads/2025/12/Pawparazzi-LogoW-1.png",
  favicon: "/wp-content/uploads/2026/03/cropped-Untitled-design-192x192.jpg",
  ogImage: "/wp-content/uploads/2026/02/Pawparazzi-Brand-Shot-min.jpg",
};

/** Resolve the canonical site URL across Vercel environments and local dev. */
export function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL;

  if (configured) {
    const trimmed = configured.trim().replace(/\/+$/, "");
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  }

  return process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://www.pawparazzi.in";
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Pet Grooming", href: "/pet-grooming" },
      { label: "Pet Photography", href: "/pet-photography" },
    ],
  },
  {
    label: "Locations",
    href: "#",
    children: [
      { label: "Madhapur", href: "/madhapur" },
      { label: "Nallagandla", href: "/nallagandla" },
    ],
  },
  { label: "Blogs", href: "/blogs" },
  {
    label: "More",
    href: "#",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
];

export const PRESS_LOGOS = [
  { src: "/wp-content/uploads/2026/03/Mumbai-live-1.png", alt: "Mumbai Live" },
  { src: "/wp-content/uploads/2026/03/Creator-comapnion-1.png", alt: "Creature Companion" },
  { src: "/wp-content/uploads/2026/03/indian-express-1.png", alt: "The New Indian Express" },
  { src: "/wp-content/uploads/2026/03/vogue-1.png", alt: "Vogue India" },
];

export const HOME_SERVICES = [
  {
    number: "01",
    title: "Pet Grooming",
    href: "/pet-grooming",
    paragraphs: [
      "From basic hygiene grooming to full breed-specific styling, our experienced groomers take time to understand your pet’s temperament and coat type. We handle nervous pets gently, care for seniors with patience without rushing.",
    ],
    description:
      "From basic hygiene grooming to full breed-specific styling, our experienced groomers take time to understand your pet’s temperament and coat type. We handle nervous pets gently, care for seniors with patience without rushing.",
    listTitle: "Includes:",
    items: [
      "Full-body bath with premium products",
      "Breed-specific haircuts & styling",
      "Nail trimming & paw care",
      "Ear cleaning & teeth brushing",
      "Sanitary trim & deodorizing",
    ],
    bestFor: "All breeds, anxious pets, puppies, kittens, senior pets",
  },
  {
    number: "02",
    title: "Professional Pet Photography.",
    href: "/pet-photography",
    paragraphs: [
      "Whether it’s a birthday, adoption anniversary, or “just because,” our pet photography service captures the relationship you share with your fur-baby through timeless portraiture that you’ll cherish forever.",
    ],
    description:
      "Whether it’s a birthday, adoption anniversary, or “just because,” our pet photography service captures the relationship you share with your fur-baby through timeless portraiture that you’ll cherish forever.",
    listTitle: "Photography Includes:",
    items: [
      "Studio & outdoor sessions",
      "Birthday & celebration shoots",
      "Family portraits with pets",
      "Edited high-resolution photos",
      "Print & album options",
    ],
    bestFor: "Pet parents, celebrations, gifts, family shoots",
  },
  {
    number: "03",
    title: "Pet Retail.",
    href: "/pet-photography",
    paragraphs: [
      "At Pawparazzi, we bring together quality pet supplies thoughtfully selected for your pets’ health, comfort, and happiness. From nutritious pet food and treats to toys, accessories, grooming essentials, and wellness products, you’ll find everything your furry companion needs in one place.",
      "From nutritious treats and stylish accessories to wellness must-haves, everything is selected to keep your pets happy and healthy, backed by speedy deliveries that make caring for them effortless. Quality, heart, and convenience, all in one place for your pet’s every need.",
    ],
    description:
      "At Pawparazzi, we bring together quality pet supplies thoughtfully selected for your pets’ health, comfort, and happiness. From nutritious pet food and treats to toys, accessories, grooming essentials, and wellness products, you’ll find everything your furry companion needs in one place.",
    listTitle: "Store Includes:",
    items: [
      "Indie-homegrown pet brands",
      "Premium food & healthy treats",
      "Stylish collars, harnesses & accessories",
      "Grooming & wellness essentials",
      "Toys, enrichment & lifestyle products",
      "Fast & reliable delivery options",
    ],
    bestFor: "Pet parents, gifting, everyday essentials, premium pet care shoppers.",
  },
];

export const TRANSFORMATION_IMAGES = [
  { src: "/wp-content/uploads/2026/02/KOM075951.jpg", alt: "Happy groomed dog at Pawparazzi" },
  { src: "/wp-content/uploads/2026/02/BA-SPA000051-scaled.jpg", alt: "Before and after spa grooming transformation" },
  { src: "/wp-content/uploads/2026/02/BA-SPA000041-scaled.jpg", alt: "Dog coat transformation at Pawparazzi spa" },
  { src: "/wp-content/uploads/2026/02/KOM07849-copy1.jpg", alt: "Groomed pet transformation portrait" },
  { src: "/wp-content/uploads/2026/02/KOM07729-copy1.jpg", alt: "Freshly styled dog after grooming spa" },
];

export const STEPS_3 = [
  {
    step: "Step 1 – Book",
    description: "Choose your service & location. Book online or WhatsApp us in under 2 minutes.",
  },
  {
    step: "Step 2 – Relax",
    description: "Give us and watch your pet’s grooming live on our screen through CCTV.",
  },
  {
    step: "Step 3 – Go Home Happy",
    description: "Go home with your groomed pet and a few products for them.",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Pratap",
    role: "Husband founders & lifelong animal lover",
    bio: "Leads Pawparazzi with gentleness, patience, and deep care for every pet, especially anxious, senior, and rescue pets.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh.jpg",
  },
  {
    name: "Poonam",
    role: "Wife founders & lifelong animal lover",
    bio: "Co-leads Pawparazzi with gentleness, patience, and deep care for every pet, ensuring every studio feels like home.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh1.jpg",
  },
  {
    name: "Prathima",
    role: "Owner – Pawparazzi Pet Photography",
    bio: "Creates meaningful pet portraits so families can preserve beautiful memories, not just snapshots.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh2.jpg",
  },
  {
    name: "Prajwal",
    role: "CEO – Chief Everything Officer",
    bio: "Oversees operations, retail curation, and seamless guest experiences across Hyderabad.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh3.jpg",
  },
  {
    name: "Prancer",
    role: "CEO – Chief Everything Officer",
    bio: "The heart of Pawparazzi, reminding us that love, joy, and loyalty come first for every pet we care for.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh5.jpg",
  },
  {
    name: "Pax",
    role: "CEO – Chief Everything Officer",
    bio: "Our inspiration behind Pawparazzi — reminding us to preserve love and cherish every moment with our pets.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh4.jpg",
  },
];

export const ABOUT_TEAM_MEMBERS = [
  {
    name: "Pratap",
    role: "Husband wife duo, owners, lifelong animal lovers.",
    bio: "They lead Pawparazzi with gentleness, patience, and deep care for every pet, especially anxious, senior, and rescue pets.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh.jpg",
  },
  {
    name: "Poonam",
    role: "Husband wife duo, owners, lifelong animal lovers.",
    bio: "They lead Pawparazzi with gentleness, patience, and deep care for every pet, especially anxious, senior, and rescue pets.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh1.jpg",
  },
  {
    name: "Prathima",
    role: "Owner, Pawparazzi Pet Photography",
    bio: "She creates meaningful pet portraits so families can preserve beautiful memories, not just snapshots.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh2.jpg",
  },
  {
    name: "Prajwal",
    role: "Owner, Pawparazzi Pet Photography",
    bio: "She creates meaningful pet portraits so families can preserve beautiful memories, not just snapshots.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh3.jpg",
  },
  {
    name: "Pax",
    role: "Owner, Pawparazzi Pet Photography",
    bio: "She creates meaningful pet portraits so families can preserve beautiful memories, not just snapshots.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh4.jpg",
  },
  {
    name: "Prancer",
    role: "CEO, Chief Everything Officer",
    bio: "The heart of Pawparazzi, reminding us that love, joy, and loyalty come first for every pet we care for.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh5.jpg",
  },
];

export const NALLAGANDLA_TEAM_MEMBERS = [
  TEAM_MEMBERS[0],
  TEAM_MEMBERS[1],
  TEAM_MEMBERS[2],
  {
    name: "Prajwal",
    role: "Owner – Pawparazzi Pet Photography",
    bio: "Oversees operations, retail curation, and seamless guest experiences across Hyderabad.",
    image: "/wp-content/uploads/2026/02/P6-Ventures-—-more-than-a-family-business.We-call-ourselves-P6-not-just-because-of-the-names-beh3.jpg",
  },
  TEAM_MEMBERS[5],
  TEAM_MEMBERS[4],
];

export const ABOUT_STORY_GALLERY = [
  {
    src: "/wp-content/uploads/elementor/thumbs/DSC_0163-5_Original-scaled-e1772281524295-rnwui7zomkdfh6drt6xblgpkm34cowpgj6unul7jno.webp",
    alt: "Pax cherished memory 1",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/IMG-20150622-WA0001_Original-rnwuigg8y0386o4cn90jrxzwh82gy28wi90m8s3m48.jpg",
    alt: "Pax cherished memory 2",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/12345999_972924202799810_872844347_n_Original-rnwui8xjfbsxlsf9v5rj7zw7q53j8hf1t7sqekeri0.jpg",
    alt: "Pax cherished memory 3",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/IMG_3100_Original-scaled-rnwuigg83axq22eqk0eqaot1r34bvtzwdzszxsrk3g.jpg",
    alt: "Pax cherished memory 4",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/IMG_7982-rnwui71v1nqcyki064ya30dajdcst37l4yhrg0hjug.jpg",
    alt: "Pax cherished memory 5",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/IMG_7981-rnwui71vnl4krkkvdldv51sh21gm4ytg2uscipq5v0.jpg",
    alt: "Pax cherished memory 6",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/Pax-Original-rnwui8xiteepsscenpby5yh17gzpwlt6vbi5bv65hg.jpg",
    alt: "Pax cherished memory 7",
  },
  {
    src: "/wp-content/uploads/elementor/thumbs/DSC_0213-2_Original-scaled-rnwuigg8y0386o4cn90jrxzwh82gy28wi90m8s3m48.webp",
    alt: "Pax cherished memory 8",
  },
];

export const WHY_PAWPARAZZI = [
  {
    title: "Premium, Pet-Safe Products",
    description:
      "Find daily pet food and basic supplies here. We also offer safe pet care and grooming products for regular use.",
  },
  {
    title: "Assigned groomer for each pet",
    description:
      "We never crowd pets during grooming. Each pet receives calm care without loud noise or strange animals nearby.",
  },
  {
    title: "Pre-Groom Comfort Check",
    description:
      "Before grooming, we learn about pet’s comfort and past visits. This helps us provide pet care that suits their mood.",
  },
  {
    title: "Clear, Transparent Process",
    description:
      "Watch your pet grooming session live on our CCTV screen. This helps you feel sure about their care and safety.",
  },
  {
    title: "Certified Professionals",
    description:
      "Our groomers have six years of pet grooming experience. They know how to comfort pets and keep them relaxed.",
  },
  {
    title: "Calm Stress-Free Space",
    description:
      "We keep our grooming space clean and quiet. There is no rush, only calm pet care for every visit.",
  },
];

export const FULL_GROOMING_CARD_HEADER_ITEMS = [
  "Eyes, Ears & Teeth Cleaning",
  "De Shedding",
  "Nail Clipping",
  "Bath (Deep Cleansing)",
  "Conditioning",
  "Blow Drying",
  "Sanitary Trim",
];

export const FULL_GROOMING_CARD_PRICES = [
  { size: "Small (0 to 15 Kgs)", price: "₹2000", detail: "(₹1500 X 5)" },
  { size: "Medium (15 to 40 Kgs)", price: "₹2300", detail: "(₹1700 X 5)" },
  { size: "Large (40 to 60 Kgs)", price: "₹2700", detail: "(₹2000 X 5)" },
  { size: "Extra Large (6 Kgs & above)", price: "₹3000", detail: "(₹2250 X 5)" },
];

export const FULL_GROOMING_INCLUDES = [
  "Eyes, ears, and teeth cleaning",
  "De-shedding",
  "Bath (deep cleansing or flea treatment)",
  "Nail clipping",
  "Conditioning",
  "Blow drying",
  "Sanitary trim (for long coat only)",
];

export const SINGLE_SESSION_PACKAGES = [
  { size: "Small", mobileRange: "0 to 15 Kgs", weight: "0 TO 15 KGS", price: "₹ 2000" },
  { size: "Medium", mobileRange: "15 to 40 Kgs", weight: "15 TO 40 KGS", price: "₹ 2350" },
  { size: "Large", mobileRange: "40 to 60 Kgs", weight: "40 TO 60 KGS", price: "₹ 2700" },
  { size: "Extra Large", mobileRange: "60 Kgs & above", weight: "60 KGS AND ABOVE", price: "₹ 3000" },
];

export const TEN_SESSION_PACKAGES = [
  { size: "Small (0 to 15 Kgs)", original: "₹15,000", discounted: "₹10,500", detail: "(₹1,500 × 10)" },
  { size: "Medium (15 to 40 Kgs)", original: "₹17,500", discounted: "₹12,250", detail: "(₹1,750 × 10)" },
  { size: "Large (40 to 60 Kgs)", original: "₹20,000", discounted: "₹14,000", detail: "(₹2,000 × 10)" },
  { size: "Extra Large (60 Kgs & above)", original: "₹22,500", discounted: "₹15,750", detail: "(₹2,250 × 10)" },
];

export const FIVE_SESSION_PACKAGES = [
  { size: "Small (0 to 15 Kgs)", original: "₹7,500", discounted: "₹6,000", detail: "(₹1,500 × 5)" },
  { size: "Medium (15 to 40 Kgs)", original: "₹8,750", discounted: "₹7,000", detail: "(₹1,750 × 5)" },
  { size: "Large (40 to 60 Kgs)", original: "₹10,000", discounted: "₹8,000", detail: "(₹2,000 × 5)" },
];

export const ADD_ONS = [
  { name: "Senior Stylist Premium Grooming", price: "₹750" },
  { name: "Senior Stylist Premium Haircut", price: "₹750" },
];

export const OTHER_SERVICES = [
  {
    service: "Hair Cut & Styling",
    included: "For long coat dogs. Bath and blow-dry included.",
    price: "₹ 1350/-",
  },
  {
    service: "Sanitary Trim",
    included: "Trimming fur on the belly, underpads, anal area & around the eyes",
    price: "₹ 500/-",
  },
  {
    service: "Quick service 1",
    included: "Cleaning ears, eyes, teeth & nail clipping",
    price: "₹ 400/-",
  },
  {
    service: "Quick service 2",
    included: "Cleaning ears, eyes, teeth wipes, face trim & nail clipping",
    price: "₹ 1000/-",
  },
  {
    service: "Quick service 3",
    included: "Cleaning ears, eyes, teeth wipes, nail clipping & sanitary trim",
    price: "₹ 1000/-",
  },
];

export const LOCATIONS = [
  {
    slug: "madhapur",
    name: "Madhapur",
    address: "Ground Floor, Vasa Cascade, 269, Kavuri Hills Rd, Kavuri Hills, Madhapur, Hyderabad, Telangana 500033",
    shortAddress: "Ground Floor, Vasa Cascade, 269, Kavuri Hills Rd, Kavuri Hills, Madhapur",
    phone: "+91 98496 99511",
    mapUrl: "https://maps.app.goo.gl/ezKWkfTmFBYTimru6",
    href: "/madhapur",
  },
  {
    slug: "nallagandla",
    name: "Nallagandla",
    address: "Ground Floor, Plot No 92/C, Nallagandla Rd, opp. Aparna Sarovar Grande Road, HUDA Layout, Nallagandla, Hyderabad, Telangana 500046",
    shortAddress: "Ground Floor, Plot No 92/C, Nallagandla Rd, opp. Aparna Sarovar Grande Road, HUDA Layout, Nallagandla",
    phone: "+91 98496 99511",
    mapUrl: "https://maps.app.goo.gl/SibGibpwvp5XXwpA9",
    href: "/nallagandla",
  },
  {
    slug: "banjara-hills",
    name: "Banjara Hills",
    address: "Ground floor, Sanali Arcade, Shoukat Nagar, Road No. 2, UBI Colony, Andhra Pradesh Real Estate, Green Valley, Banjara Hills, Hyderabad",
    shortAddress: "Ground floor, Sanali Arcade, Shoukat Nagar, Road No. 2, UBI Colony, Green Valley, Banjara Hills",
    phone: "+91 98496 99511",
    mapUrl: "https://maps.app.goo.gl/vDyiLemm6b3FDkN5A",
    href: "/contact-us",
  },
];

export const GOOGLE_REVIEWS = [
  {
    author: "rachana varman",
    date: "11 months ago",
    rating: 5,
    text: "I had a very nice experience at PAWPARAZZI . The staff are very considerate, friendly, and truly helpful. On request, they even accompany the pet safely from the main road, which shows how caring and responsible they are.\n\nEven after the store changed from Heads Up For Tails to Pawparazzi, I honestly don’t see much difference in the quality of service. The team’s efforts, dedication, and professionalism remain commendable.\n\nI would definitely recommend this grooming place to fellow pet parents to bring their fur babies. They are in safe and caring hands here.",
  },
  {
    author: "Amit Malik",
    date: "11 months ago",
    rating: 5,
    text: "Very professional services, courteous staff and positive experience always",
  },
  {
    author: "Ankita Mahajan",
    date: "11 months ago",
    rating: 5,
    text: "Very good service and they explain things really well.",
  },
  {
    author: "Vishal Sharma",
    date: "11 months ago",
    rating: 5,
    text: "We have done our golden spa frequently from this place. Service is really good and spa has been done by experience staff. They are maintaining good variety of products for pets.",
  },
  {
    author: "ajay halepaty",
    date: "11 months ago",
    rating: 5,
    text: "Amazing spa service provided to our fur babies. They took care of them really well.",
  },
  {
    author: "Nidhi Srivastava",
    date: "12 months ago",
    rating: 5,
    text: "Really happy with their service. I am regular here for the past 4 years",
  },
  {
    author: "Gourang Ahuja",
    date: "12 months ago",
    rating: 5,
    text: "I had an experience with this store that genuinely deserves appreciation.\n\nI accidentally made a UPI payment to the number linked to the store’s phone via WhatsApp while placing order through a chat, not realizing that the UPI ID was being misused by someone completely unrelated to the store. Because of this, the payment went to the wrong person and I had to repay to the correct UPI ID to get my pet’s food.\n\nWhat stood out was how the store manager, Revanth, handled the situation. Even though it was clearly not the store’s fault, he felt personally responsible for the inconvenience. For me the matter was closed but in background, he immediately escalated the issue to the owner, followed up relentlessly.\n\nThe owner then took it a step further by raising formal complaints, including with the bank and RBI channels. After proper investigation, they were able to trace the misuse of the number, retrieve details of the person involved, and recover payments made by multiple other customers. A month later, got a phone call from Revanth, explaining the issue and the wrongly transferred amount was returned.\n\nThis level of ownership, integrity, and customer-first attitude is rare. Revanth was calm, empathetic, and proactive throughout, and the store’s commitment to doing the right thing left a very strong impression on me.\n\nHighly recommend this store not just for their products, but for the people behind it. They genuinely care about their customers.",
  },
];

export const FAQS = [
  {
    question: "What breeds do you service?",
    answer:
      "We welcome all breeds and sizes – from Chihuahuas to Great Danes, Indies, Cats, Puppies & Kittens! Our groomers are also trained for breed-specific grooming needs. If you have a rare breed, just call and we’ll confirm your preferred grooming requirements!",
  },
  {
    question: "How long does a grooming session take?",
    answer:
      "Time taken for each service depends on the breed, coat length, condition of the fur and services chosen.",
  },
  {
    question: "Are your products safe for sensitive skin?",
    answer:
      "Of course! We use vet-approved, hypoallergenic, pH-balanced products with no harsh chemicals. If your pet has allergies or skin issues, please let us know at the time of booking the session & we will make sure to accommodate for the same!",
  },
  {
    question: "Can I stay with my pet during grooming?",
    answer:
      "Pets usually stay calmer without their parents present. You can watch your pet’s grooming through the TV display in our store that shows you the Live CCTV footage from the spa!",
  },
  {
    question: "What’s included in your spa treatments?",
    answer:
      "Our spa includes deep conditioning, calming massages, paw trimming, teeth cleaning & sanitary trimming! Each session is customized to your pet’s needs, so do mention exactly what you’re opting for at the time of booking the session!",
  },
  {
    question: "Do you offer home pickup and delivery?",
    answer:
      "No. We provide Spa services only at our Madhapur & Nallagandla Spas to ensure a calm, hygienic, and stress-free environment for pets. We do offer Home Delivery across Hyderabad for any products you would like to purchase!",
  },
  {
    question: "What vaccinations does my pet need?",
    answer:
      "Dogs need Rabies, Distemper, and Bordetella vaccines. Cats need Rabies and FVRCP. Please share those vaccination records with us on your first visit. Special cases can be discussed with our team.",
  },
  {
    question: "How do I prepare my pet for their appointment?",
    answer:
      "Avoid heavy meals before the visit, take dogs for a quick walk, and bring vaccination records, medication details, and allergy information. Try to keep your pet calm and DO NOT bathe or trim them right before the appointment.",
  },
  {
    question: "Can you handle aggressive or very anxious pets?",
    answer:
      "Yes, with advance notice. Our trained team uses calm handling and positive techniques. For highly anxious or aggressive pets, we may recommend shorter sessions or special safety measures.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellations with 24+ hours’ notice can be rescheduled or refunded. Less than 24 hours may incur a 50% fee, and no-shows are charged in full. For emergencies, call us and we’ll be happy to help.",
  },
  {
    question: "Do you offer discounts or loyalty programs?",
    answer:
      "Yes. We offer first-time visitor discounts, loyalty rewards, referral bonuses, multi-pet discounts, memberships, and seasonal offers. Ask our team about current deals when booking.",
  },
];

export const GROOMING_SESSION_STEPS = [
  {
    title: "Eyes, Ears, and Teeth Cleaning",
    description:
      "We clean the eyes, ears, and teeth as part of every session to keep things hygienic and to spot any early signs of irritation or infection.",
    image: "/wp-content/uploads/2026/03/DSC08801-copy-1-scaled.jpg",
  },
  {
    title: "Nail Clipping",
    description: "Nails are trimmed to keep your pet comfortable while walking and to avoid overgrowth.",
    image: "/wp-content/uploads/2026/03/DSC09182-copy-1.jpg",
  },
  {
    title: "Conditioning",
    description: "We condition the coat to keep it soft, manageable, and easier to maintain between visits.",
    image: "/wp-content/uploads/2026/03/DSC08861-copy-1.jpg",
  },
  {
    title: "Sanitary Trim",
    description: "For long coat pets, we include a basic hygiene trim around areas that need regular upkeep.",
    image: "/wp-content/uploads/2026/03/DSC04529-copy-1.jpg",
  },
  {
    title: "Blow Drying",
    description: "Pets are fully dried after the bath so they do not leave damp, especially during the monsoon season.",
    image: "/wp-content/uploads/2026/03/DSC09014-copy-1.jpg",
  },
  {
    title: "De-Shedding",
    description:
      "Loose fur is removed during grooming, which helps reduce shedding at home and keeps your pet more comfortable, especially in warmer weather.",
    image: "/wp-content/uploads/2026/03/DSC09140-copy-1.jpg",
  },
  {
    title: "Bath with Deep Cleansing or Flea Care",
    description:
      "Each pet gets a proper bath. If ticks or fleas are found, we switch to a suitable flea treatment as part of the session.",
    image: "/wp-content/uploads/2026/03/DSC08976-copy.jpg",
  },
];

export const PHOTOGRAPHY_PACKAGES = [
  {
    name: "Package 1",
    price: "₹ 19,500",
    features: [
      "1 hour",
      "1 location (flexible)",
      "1 dog or cat",
      "15 edited images",
      "5 archival prints",
      "Gift Box with goodies",
    ],
  },
  {
    name: "Package 2",
    price: "₹ 29,500",
    popular: true,
    features: [
      "2 hours",
      "2 locations (flexible)",
      "Up to 2 dogs/cats",
      "25 edited images",
      "4 prints + 1 frame (8×12 inch)",
      "Gift Box with goodies",
    ],
  },
  {
    name: "Package 3",
    price: "₹ 49,500",
    features: [
      "3 hours",
      "3 locations (flexible)",
      "Up to 3 dogs/cats",
      "45 edited images",
      "4 prints + 3 frames (8×12 & 6×8 inch)",
      "Gift Box with goodies",
    ],
  },
];

export const PHOTOGRAPHY_GALLERY = [
  { src: "/wp-content/uploads/2026/03/DSC06620-copy-scaled.jpg", alt: "Outdoor pet portrait" },
  { src: "/wp-content/uploads/2026/03/DSC02260-copy-scaled.jpg", alt: "Dog family portrait" },
  { src: "/wp-content/uploads/2026/03/DSC06863-copy-scaled.jpg", alt: "Candid puppy portrait" },
  { src: "/wp-content/uploads/2026/03/DSC07133-copy-scaled.jpg", alt: "Studio dog photoshoot" },
  { src: "/wp-content/uploads/2026/03/DSC05760-copy.jpg", alt: "Celebration pet portrait" },
  { src: "/wp-content/uploads/2026/03/DSC08064-copy-scaled.webp", alt: "Dog portrait session" },
  { src: "/wp-content/uploads/2026/03/DSC1953-copy-scaled.jpg", alt: "Natural light pet photography" },
  { src: "/wp-content/uploads/2026/03/DSC6757-copy-scaled.jpg", alt: "Golden hour pet portrait" },
  { src: "/wp-content/uploads/2026/03/RIS00004-copy-scaled-e1772653122606.jpg", alt: "Editorial dog portrait" },
  { src: "/wp-content/uploads/2026/03/DSC01893.jpg", alt: "Playful dog photoshoot" },
  { src: "/wp-content/uploads/2026/03/DSC02305-copy.jpg", alt: "Pet parent and dog portrait" },
  { src: "/wp-content/uploads/2026/03/10801276832-scaled.jpg", alt: "Pawparazzi pet photography highlight" },
];

export const GROOMING_FAQS = [
  {
    question: "How often should I groom my pet in Hyderabad?",
    answer:
      "Long coats: every 4–6 weeks. Short coats: every 6–8 weeks. Monsoon: every 2–3 weeks. Summer: every 3–4 weeks. Winter: every 6–8 weeks.",
  },
  {
    question: "What’s the difference between full grooming and hair cut services?",
    answer:
      "Full grooming includes bath, de-shedding, nails, ears, teeth, conditioning, drying, and sanitary trim (no haircut). Hair cut includes breed-specific styling with bath & blow-dry.",
  },
  {
    question: "How long does a full grooming session take?",
    answer:
      "A full grooming session depends mainly on the length and type of your dog’s coat. Smaller dogs usually take longer because they often have longer hair and need haircuts, while bigger dogs take less time due to shorter fur. On average, grooming takes 1.5–2 hours for small dogs, 2–2.5 hours for medium dogs, 2.5–3 hours for large dogs, and 3–3.5 hours for extra-large dogs. Haircuts can add 45–60 minutes, while quick services take about 20–30 minutes.",
  },
  {
    question: "Do you handle anxious or aggressive pets?",
    answer:
      "Yes. We welcome pets of all temperaments using calm handling, breaks for them to relax, and positive reinforcement. We regularly groom pets other salons refuse.",
  },
  {
    question: "What products do you use for grooming?",
    answer:
      "We use vet-approved, pH-balanced, hypoallergenic, professional pet products —never human shampoo. Sensitive-skin options available. All included in the price.",
  },
  {
    question: "Are vaccinations required?",
    answer:
      "Yes. Dogs: Rabies, DHPP/Distemper, Bordetella. Cats: Rabies, FVRCP. Bring records on your first visit. Medical exemptions are accommodated with advance notice.",
  },
  {
    question: "Can I stay and watch my pet being groomed?",
    answer:
      "Pets usually stay calmer without their parents present. You can watch your pet’s grooming though the TV display in our store that shows you the Live CCTV footage from the spa!",
  },
  {
    question: "What if my pet has severely matted fur?",
    answer:
      "We safely de-mat using professional tools. If mats are painful, we recommend a short “reset” cut. Prevent the matting with daily brushing in monsoon and grooming every 2–3 weeks.",
  },
  {
    question: "Do you groom cats?",
    answer:
      "Yes! All cat breeds are welcome. Full grooming starts at ₹1,500 (Small category). We use gentle, cat-safe handling.",
  },
  {
    question: "Do you offer multi-session spa packages?",
    answer:
      "Yes. Discounted multi-session packages are available for regular grooming, multiple pets, and high-maintenance breeds. Ask any location for options.",
  },
];

export const MADHAPUR_FAQS = [
  {
    question: "Do you offer pet grooming in Madhapur?",
    answer:
      "Yes, Pawparazzi provides professional pet grooming in Madhapur, including bathing, blow drying, nail trimming, ear cleaning, coat care, and styling services.",
  },
  {
    question: "Do you offer early morning or late evening appointments in Madhapur?",
    answer: "Our spa is open from 11am – 7:30pm every day, no days off!",
  },
  {
    question: "What products are available at your pet shop in Madhapur?",
    answer:
      "Our pet shop offers pet food, treats, toys, accessories, grooming products, healthcare essentials, and other daily pet care items.",
  },
  {
    question: "Is parking available near the Madhapur studio?",
    answer: "Yes. Convenient parking is available near our Kavuri Hills location for easy drop-offs and pickups.",
  },
  {
    question: "How often should I book pet grooming for my pet?",
    answer: "Most pets benefit from professional grooming every 4–8 weeks, depending on their breed, coat type, and lifestyle.",
  },
  {
    question: "Can I book same-day appointments at Pawparazzi Madhapur?",
    answer: "Same-day slots are sometimes available for grooming. Pet Photography services require advance booking.",
  },
  {
    question: "How do you ensure hygiene between pets?",
    answer: "All tools, tables, tubs, and surfaces are sanitized after every session using pet-safe disinfectants.",
  },
  {
    question: "Do you separate cats and dogs during services?",
    answer: "Cat grooming sessions are usually slotted when there are no dogs in the spa.",
  },
  {
    question: "Can I reschedule my appointment if my work schedule changes?",
    answer: "Yes. You can reschedule with prior notice.",
  },
  {
    question: "Do you provide reminders before my appointment?",
    answer: "Yes. We send WhatsApp reminders and confirmations before your scheduled visit.",
  },
  {
    question: "Can I wait at the studio during my pet’s session?",
    answer: "Yes. You can wait in our reception area or step out nearby and return at pickup time.",
  },
  {
    question: "Are your services suitable for first-time pet parents?",
    answer: "Absolutely. We guide first-time pet parents on care routines, service frequency, and aftercare.",
  },
  {
    question: "Do you offer gift vouchers for pet grooming, spa, or photoshoots?",
    answer: "Yes. Gift vouchers are available and make great presents for birthdays, adoptions, and festive occasions.",
  },
];

export const NALLAGANDLA_FAQS = [
  {
    question: "Do you offer doorstep pickup or drop-off in Nallagandla?",
    answer:
      "No. Services are provided at our spa to ensure a calm, hygienic environment for pets. We would love for you to bring them in & enjoy the Pawparazzi Experience",
  },
  {
    question: "Is Pawparazzi Nallagandla suitable for puppies and kittens on their first visit?",
    answer:
      "Yes ofcourse! We offer gentle, short introductory sessions for first-time visitors to build comfort and trust.",
  },
  {
    question: "Can I book weekend slots at the Nallagandla studio?",
    answer: "Yes. We’re open on weekends, but slots fill fast. Advance booking is recommended.",
  },
  {
    question: "Do you accommodate large breeds comfortably at this location?",
    answer: "Yes! Our Nallagandla studio is equipped for large and giant breeds with spacious grooming and spa areas.",
  },
  {
    question: "Are siblings or multiple pets scheduled together at Nallagandla?",
    answer: "Yes. We can schedule siblings together or back-to-back for convenience.",
  },
  {
    question: "Can I tour the Nallagandla studio before booking?",
    answer: "Yes. Quick walkthroughs are welcome!",
  },
];

export const TELANGANA_FAQS = [
  {
    question: "Do you offer pet grooming in Telangana?",
    answer:
      "Yes, Pawparazzi provides professional pet grooming in Telangana, including bathing, blow drying, nail trimming, ear cleaning, coat care, and styling services.",
  },
  {
    question: "Do you offer early morning or late evening appointments in Telangana?",
    answer: "Our spa is open from 11am – 7:30pm every day, no days off!",
  },
  {
    question: "What products are available at your pet shop in Telangana?",
    answer:
      "Our pet shop offers pet food, treats, toys, accessories, grooming products, healthcare essentials, and other daily pet care items.",
  },
  {
    question: "How often should I book pet grooming for my pet?",
    answer: "Most pets benefit from professional grooming every 4–8 weeks, depending on their breed, coat type, and lifestyle.",
  },
  {
    question: "Can I book same-day appointments?",
    answer: "Same-day slots are sometimes available for grooming. Pet Photography services require advance booking.",
  },
  {
    question: "How do you ensure hygiene between pets?",
    answer: "All tools, tables, tubs, and surfaces are sanitized after every session using pet-safe disinfectants.",
  },
  {
    question: "Do you separate cats and dogs during services?",
    answer: "Cat grooming sessions are usually slotted when there are no dogs in the spa.",
  },
  {
    question: "Can I reschedule my appointment if my work schedule changes?",
    answer: "Yes. You can reschedule with prior notice.",
  },
  {
    question: "Do you provide reminders before my appointment?",
    answer: "Yes. We send WhatsApp reminders and confirmations before your scheduled visit.",
  },
  {
    question: "Can I wait at the studio during my pet’s session?",
    answer: "Yes. You can wait in our reception area or step out nearby and return at pickup time.",
  },
  {
    question: "Are your services suitable for first-time pet parents?",
    answer: "Absolutely. We guide first-time pet parents on care routines, service frequency, and aftercare.",
  },
  {
    question: "Do you offer gift vouchers for pet grooming, spa, or photoshoots?",
    answer: "Yes. Gift vouchers are available and make great presents for birthdays, adoptions, and festive occasions.",
  },
];
