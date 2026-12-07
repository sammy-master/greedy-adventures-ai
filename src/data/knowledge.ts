export type ExperienceCategory = "tandem" | "course";

export interface PackageOption {
  id: string;
  experienceSlug: string;
  name: string;
  badge?: string;
  summary: string;
  priceDisplay: string;
  currency: "AED" | "THB" | "INR" | "USD";
  priceNumeric: number;
  inclusions: string[];
}

export interface ExperienceFaq {
  question: string;
  answer: string;
}

export interface Experience {
  slug: string;
  destinationId: "dubai" | "pattaya" | "mount-abu" | "nepal";
  destinationLabel: string;
  country: string;
  flagUrl: string;
  category: ExperienceCategory;
  title: string;
  duration: string;
  altitude: string;
  freefall: string;
  difficulty: string;
  subtitleTags: string[];
  startingPriceDisplay: string;
  heroImage: string;
  gallery: Array<{ url: string; alt: string }>;
  overview: string;
  highlights: string[];
  included: string[];
  notIncluded: string[];
  limits: {
    weight: string;
    age: string;
    medicalOrDocs: string;
    clothing: string;
  };
  packages: PackageOption[];
  faqs: ExperienceFaq[];
  sourceUrl: string;
}

export interface DestinationOverview {
  id: string;
  name: string;
  country: string;
  flagUrl: string;
  imageUrl: string;
  imageAlt: string;
  altitude?: string;
  startingPrice?: string;
  hasLivePackages: boolean;
  tagline: string;
}

export interface JumpVideoReel {
  id: string;
  country: string;
  destinationId: "pattaya" | "mount-abu" | "russia";
  flagUrl: string;
  categoryLabel: string;
  caption: string;
  videoUrl: string;
  posterImage: string;
}

export const BRAND = {
  name: "Greedy Adventures",
  tagline: "Find your kind of adventure",
  heroSubtitle: "Skydive around the world",
  logoUrl: "https://v2studio.greedyadventures.com/brand/greedy-adventures.png",
  heroImageUrl:
    "https://images.unsplash.com/photo-1659901992446-832c80b26354?auto=format&fit=crop&w=2000&q=80",
  heroImageAlt:
    "A camera flyer and a tandem pair in freefall high above the horizon",
  supportEmail: "business@greedyadventures.com",
  websiteUrl: "https://greedyadventures.com",
} as const;

export const DESTINATIONS: DestinationOverview[] = [
  {
    id: "pattaya",
    name: "Pattaya",
    country: "Thailand",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/th.svg",
    imageUrl:
      "https://images.unsplash.com/photo-1644902617098-45abe72a7445?auto=format&fit=crop&w=800&q=80",
    imageAlt: "The carved wooden Sanctuary of Truth temple in Pattaya",
    altitude: "13,000 ft",
    startingPrice: "฿9,500",
    hasLivePackages: true,
    tagline: "Beaches, islands and open sky on the Gulf of Thailand",
  },
  {
    id: "nepal",
    name: "Nepal",
    country: "Nepal",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/np.svg",
    imageUrl:
      "https://images.unsplash.com/photo-1582466520428-6241f6cae6a9?auto=format&fit=crop&w=800&q=80",
    imageAlt: "The snow-capped Machapuchare peak above Pokhara, Nepal",
    altitude: "13,000 ft",
    startingPrice: "$750",
    hasLivePackages: true,
    tagline: "The Himalaya, wild rivers and Phewa Lake in Pokhara",
  },
  {
    id: "mount-abu",
    name: "Mount Abu",
    country: "India",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/in.svg",
    imageUrl:
      "https://images.unsplash.com/photo-1630825828191-6f14ad0b84b8?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Nakki Lake and the hills of Mount Abu",
    altitude: "10,000 ft",
    startingPrice: "₹35,400",
    hasLivePackages: true,
    tagline: "Granite cliffs, forest trails and cool air above the Aravallis",
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/ae.svg",
    imageUrl:
      "https://images.unsplash.com/photo-1640968272493-8bc83db2cf41?auto=format&fit=crop&w=800&q=80",
    imageAlt: "A tandem skydiver in freefall above Palm Jumeirah, Dubai",
    altitude: "13,000 ft",
    startingPrice: "AED 2,749",
    hasLivePackages: true,
    tagline: "Desert dunes, warm sea and Palm Jumeirah from freefall",
  },
  {
    id: "indonesia",
    name: "Indonesia",
    country: "Indonesia",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/id.svg",
    imageUrl:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    imageAlt: "A multi-tiered Balinese temple reflected in a calm lake in Bali",
    hasLivePackages: false,
    tagline: "Listed destination — live packages coming soon via human inquiry",
  },
  {
    id: "russia",
    name: "Russia",
    country: "Russia",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/ru.svg",
    imageUrl:
      "https://images.unsplash.com/photo-1520106212299-d99c443e4568?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Saint Basil’s Cathedral in Moscow, Russia",
    hasLivePackages: false,
    tagline: "Listed destination — live packages coming soon via human inquiry",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    slug: "palm-tandem-skydive-dubai",
    destinationId: "dubai",
    destinationLabel: "Dubai",
    country: "United Arab Emirates",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/ae.svg",
    category: "tandem",
    title: "Palm Tandem Skydive",
    duration: "4 hours",
    altitude: "13,000 ft (parachute opens ~5,500 ft)",
    freefall: "Freefall directly above Palm Jumeirah",
    difficulty: "Beginner friendly",
    subtitleTags: ["Palm Dropzone, Dubai", "Photos and edited video"],
    startingPriceDisplay: "AED 2,749",
    heroImage:
      "https://v2studio.greedyadventures.com/api/public/media/c3792264-83ad-49ca-9124-ff64156dbbc6",
    gallery: [
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/c3792264-83ad-49ca-9124-ff64156dbbc6",
        alt: "Arms out in freefall with Palm Jumeirah below",
      },
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/16deaa05-0704-4eb5-a7da-5de92c83fb46",
        alt: "Tandem skydive over Dubai coastline and Palm Jumeirah",
      },
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/1d03dbdc-194d-4fe2-837f-fccfa2b1a997",
        alt: "Canopy descent toward Palm Dropzone in Dubai",
      },
    ],
    overview:
      "See Palm Jumeirah from freefall on a tandem skydive with an instructor at Palm Dropzone, Dubai. The Photos & Video package brings together the jump, photographs, a 3-minute edited video, and insurance.",
    highlights: [
      "The Palm shrinks below you",
      "Freefall over Palm Jumeirah and the Dubai skyline",
      "Parachute opens at about 5,500 ft for a scenic canopy glide",
      "Photos and a 3-minute edited video emailed normally within 48 hours",
    ],
    included: [
      "Tandem instructor and equipment",
      "Skydive photographs",
      "3-minute edited video",
      "Insurance",
    ],
    notIncluded: ["Personal cameras or phones on the jump (stored in lockers)"],
    limits: {
      weight:
        "Women: up to 90 kg and BMI 27.5. Men: up to 100 kg and BMI 30. Measurements include clothing and shoes.",
      age: "Operator age and medical clearance rules apply; review before booking.",
      medicalOrDocs:
        "Government photo ID required. Medical clearance required in specified circumstances.",
      clothing:
        "Athletic clothing and lace-up sports shoes. Protective goggles accommodate prescription glasses or contact lenses.",
    },
    packages: [
      {
        id: "dubai-photos-video",
        experienceSlug: "palm-tandem-skydive-dubai",
        name: "Photos & Video",
        badge: "All-in-one",
        summary: "Tandem jump over the Palm with photos, 3-minute edited video, and insurance.",
        priceDisplay: "AED 2,749",
        currency: "AED",
        priceNumeric: 2749,
        inclusions: [
          "Tandem instructor and equipment",
          "Skydive photographs",
          "3-minute edited video",
          "Insurance",
        ],
      },
    ],
    faqs: [
      {
        question: "Is tandem suitable for beginners?",
        answer:
          "Yes. You jump attached to an instructor who manages deployment and landing.",
      },
      {
        question: "How long does the experience take?",
        answer:
          "4 hours. Your reservation time is check-in time; weather can extend the visit.",
      },
      {
        question: "What weight and BMI limits apply in Dubai?",
        answer:
          "Women: up to 90 kg and BMI 27.5. Men: up to 100 kg and BMI 30 (including clothing and shoes).",
      },
      {
        question: "When will photos and video arrive?",
        answer:
          "The operator normally emails standard photos and video within 48 hours.",
      },
    ],
    sourceUrl:
      "https://greedyadventures.com/destinations/dubai/palm-tandem-skydive-dubai",
  },
  {
    slug: "sea-view-tandem-skydive-pattaya",
    destinationId: "pattaya",
    destinationLabel: "Pattaya",
    country: "Thailand",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/th.svg",
    category: "tandem",
    title: "Sea View Tandem Skydive – Pattaya",
    duration: "4–5 hours",
    altitude: "13,000 ft",
    freefall: "~60 seconds",
    difficulty: "Easy — No prior experience",
    subtitleTags: ["13,000 ft", "60s freefall"],
    startingPriceDisplay: "฿9,500",
    heroImage:
      "https://v2studio.greedyadventures.com/api/public/media/712ce8e8-5a4a-49db-9dbb-bdcfa8193b9c",
    gallery: [
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/712ce8e8-5a4a-49db-9dbb-bdcfa8193b9c",
        alt: "Tandem skydive above the Gulf of Thailand in Pattaya",
      },
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/0142c002-5eea-41f5-99fd-ff76baced49f",
        alt: "Freefall with turquoise Gulf of Thailand coastline below",
      },
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/206cf36c-d200-436b-ada5-09900b0845a0",
        alt: "Dropzone Thailand tandem jump over Pattaya",
      },
    ],
    overview:
      "Jump from approximately 13,000 ft with Dropzone Thailand in the Pattaya / Rayong area and experience around 60 seconds of freefall with sweeping views of the coastline and Gulf of Thailand. No prior experience needed.",
    highlights: [
      "13,000 ft exit altitude with ~60 seconds of freefall",
      "Sweeping views of the coastline and turquoise Gulf of Thailand",
      "4 flexible filming tiers from jump-only ECO to Double Cameraman",
      "Bangkok pickup can be requested (Dropzone Thailand quotes additional transfer cost)",
    ],
    included: [
      "Tandem jump from 13,000 ft with instructor",
      "Certificate",
      "Insurance",
      "Video/photo options depending on selected package",
    ],
    notIncluded: [
      "Bangkok pickup transfer (available on request at extra cost quoted by Dropzone Thailand)",
      "Video on the ECO tier",
    ],
    limits: {
      weight: "Not explicitly published on the Pattaya page — check with a human coordinator if unsure.",
      age: "No prior experience required.",
      medicalOrDocs: "Bring valid photo ID and booking confirmation.",
      clothing: "Comfortable athletic clothing and closed sports shoes.",
    },
    packages: [
      {
        id: "pattaya-eco",
        experienceSlug: "sea-view-tandem-skydive-pattaya",
        name: "ECO",
        summary: "Standard tandem jump from 13,000 ft over the Gulf of Thailand. No video.",
        priceDisplay: "฿9,500",
        currency: "THB",
        priceNumeric: 9500,
        inclusions: ["Tandem jump from 13,000 feet", "Certificate", "Insurance"],
      },
      {
        id: "pattaya-deluxe",
        experienceSlug: "sea-view-tandem-skydive-pattaya",
        name: "Deluxe",
        summary: "Tandem skydive with instructor handycam video coverage.",
        priceDisplay: "฿12,500",
        currency: "THB",
        priceNumeric: 12500,
        inclusions: [
          "Tandem jump from 13,000 feet",
          "Handycam video",
          "Certificate",
          "Insurance",
        ],
      },
      {
        id: "pattaya-vip",
        experienceSlug: "sea-view-tandem-skydive-pattaya",
        name: "VIP",
        badge: "Popular",
        summary:
          "13,000 ft jump with handycam + personal cameraman coverage, photos, and an edited video.",
        priceDisplay: "฿14,000",
        currency: "THB",
        priceNumeric: 14000,
        inclusions: [
          "Tandem jump from 13,000 feet",
          "Handycam video",
          "Personal cameraman & outside video",
          "Photos and edited video",
          "Certificate",
          "Insurance",
        ],
      },
      {
        id: "pattaya-double-cameraman",
        experienceSlug: "sea-view-tandem-skydive-pattaya",
        name: "Double Cameraman",
        summary:
          "Two personal cameramen filming from multiple angles, plus handycam, photos, and edited video.",
        priceDisplay: "฿20,000",
        currency: "THB",
        priceNumeric: 20000,
        inclusions: [
          "Tandem jump from 13,000 feet",
          "Handycam video",
          "Two personal cameramen (multi-angle video)",
          "Photos and edited video",
          "Certificate",
          "Insurance",
        ],
      },
    ],
    faqs: [
      {
        question: "Where does the Pattaya jump take place?",
        answer: "With Dropzone Thailand in the Pattaya / Rayong area of Thailand.",
      },
      {
        question: "Is Bangkok pickup available?",
        answer:
          "Yes, Bangkok pickup can be requested. Dropzone Thailand contacts you to confirm arrangements and quote the additional cost.",
      },
    ],
    sourceUrl:
      "https://greedyadventures.com/destinations/pattaya/sea-view-tandem-skydive-pattaya",
  },
  {
    slug: "mount-abu-tandem-skydiving",
    destinationId: "mount-abu",
    destinationLabel: "Mount Abu",
    country: "India",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/in.svg",
    category: "tandem",
    title: "Tandem Skydive — Mount Abu, Rajasthan",
    duration: "3–4 hours",
    altitude: "About 10,000 ft",
    freefall: "~30 seconds",
    difficulty: "Beginner friendly",
    subtitleTags: ["Mount Abu / Abu Road", "About 10,000 ft"],
    startingPriceDisplay: "₹35,400",
    heroImage:
      "https://v2studio.greedyadventures.com/api/public/media/f6240ed8-204e-4df2-989d-34694b2378e6",
    gallery: [
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/f6240ed8-204e-4df2-989d-34694b2378e6",
        alt: "Tandem freefall above Mount Abu and the Aravalli hills",
      },
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/07221341-2d40-4dee-a829-97a3dd4f242e",
        alt: "Exiting the GippsAero GA8 Airvan over Mount Abu",
      },
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/15a4a810-7c34-4f39-a81a-1b005325256c",
        alt: "Parachute descent over Abu Road valley",
      },
    ],
    overview:
      "Experience a tandem skydive above the Aravalli landscape at Abu Road, near Mount Abu, Rajasthan. Fly to about 10,000 ft in a GippsAero GA8 Airvan for roughly 30 seconds of freefall, with Handycam or Outside Cameraman filming.",
    highlights: [
      "Jump in India without needing an international flight",
      "Climb to ~10,000 ft in a GippsAero GA8 Airvan above the Aravalli hills",
      "Roughly 30 seconds of freefall plus scenic canopy glide",
      "Family and accompanying guests can watch from the dropzone viewing area",
    ],
    included: [
      "Safety briefing and equipment",
      "Tandem instructor",
      "Freefall, parachute descent and landing",
      "First-jump certificate",
      "Handcam video or Outside cameraman coverage (by package)",
    ],
    notIncluded: [
      "Participant insurance (operator does not supply skydiving insurance — arrange cover independently)",
      "Personal cameras or phones during the jump",
    ],
    limits: {
      weight:
        "Maximum weight is 113 kg. Weight surcharges apply for 95–104 kg and 105–113 kg bands.",
      age: "Minimum age 12+, with parental or guardian consent required for ages 12–17.",
      medicalOrDocs:
        "Bring government ID or passport, booking confirmation, and completed waivers.",
      clothing: "Sports clothing and closed shoes; avoid loose accessories.",
    },
    packages: [
      {
        id: "mount-abu-handycam",
        experienceSlug: "mount-abu-tandem-skydiving",
        name: "Handycam Video",
        summary: "Tandem jump from ~10,000 ft with instructor-recorded handcam video.",
        priceDisplay: "₹35,400",
        currency: "INR",
        priceNumeric: 35400,
        inclusions: [
          "Safety briefing and equipment",
          "Tandem instructor",
          "Freefall, parachute descent and landing",
          "First-jump certificate",
          "Handcam video recording",
        ],
      },
      {
        id: "mount-abu-outside-cameraman",
        experienceSlug: "mount-abu-tandem-skydiving",
        name: "Outside Cameraman",
        badge: "Pro footage",
        summary: "Tandem jump filmed by a separate outside cameraman in freefall.",
        priceDisplay: "₹47,200",
        currency: "INR",
        priceNumeric: 47200,
        inclusions: [
          "Safety briefing and equipment",
          "Tandem instructor",
          "Freefall, parachute descent and landing",
          "First-jump certificate",
          "Separate outside cameraman coverage",
        ],
      },
    ],
    faqs: [
      {
        question: "Do beginners need experience?",
        answer: "No experience is needed. An instructor guides the tandem jump after a briefing.",
      },
      {
        question: "Is insurance included in Mount Abu?",
        answer:
          "No. The Mount Abu operator does not provide skydiving insurance; check suitable cover independently.",
      },
      {
        question: "Can family watch?",
        answer: "Yes. Accompanying guests can watch from the viewing area.",
      },
      {
        question: "What is the minimum age and weight limit?",
        answer:
          "Minimum age is 12+ (parental consent for 12–17). Max weight is 113 kg, with surcharges in the 95–104 kg and 105–113 kg bands.",
      },
    ],
    sourceUrl:
      "https://greedyadventures.com/destinations/mount-abu/mount-abu-tandem-skydiving",
  },
  {
    slug: "tandem-skydive-pokhara-nepal",
    destinationId: "nepal",
    destinationLabel: "Nepal",
    country: "Nepal",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/np.svg",
    category: "tandem",
    title: "Tandem Skydive — Pokhara, Nepal",
    duration: "3 hours",
    altitude: "13,000 ft, as advertised",
    freefall: "~50 seconds",
    difficulty: "Beginner friendly",
    subtitleTags: ["Annapurna and Phewa Lake", "13,000 ft, as advertised"],
    startingPriceDisplay: "$750",
    heroImage:
      "https://v2studio.greedyadventures.com/api/public/media/82db9a6f-c4ee-4dd8-b228-fb02614a97a7",
    gallery: [
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/82db9a6f-c4ee-4dd8-b228-fb02614a97a7",
        alt: "Tandem pair in freefall with snow-covered Annapurna mountains behind them",
      },
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/1ebab7a3-ee92-4ec9-a5ed-7e135bf18b94",
        alt: "Tandem pair exiting a red helicopter above the Pokhara valley",
      },
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/257b23c8-7fe9-479c-aa1c-d5d9abdf8c8b",
        alt: "Parachute view over Phewa Lake in Pokhara",
      },
    ],
    overview:
      "Exit a red helicopter at 13,000 ft above Pokhara with panoramic views of the Annapurna range and Phewa Lake. About 50 seconds of freefall, with instructor, equipment, insurance, and return transfers within Pokhara valley included.",
    highlights: [
      "Exit from a red helicopter facing the snow-capped Annapurna Himalayas",
      "~50 seconds of freefall above Phewa Lake",
      "Return hotel pickup and drop within Pokhara valley included in all packages",
      "Handcam files delivered before departure; VIP/Platinum reels in 2–3 days",
    ],
    included: [
      "Return transfer within Pokhara valley",
      "Safety equipment and tandem instructor",
      "Briefing (~20 minutes) and harness fitting",
      "Aircraft, dropzone and landing fees",
      "Jump certificate & travel/adventure sports insurance (as advertised)",
    ],
    notIncluded: [
      "Accommodation and meals",
      "Transport to Pokhara (from outside Pokhara valley)",
      "Personal expenses and tips",
    ],
    limits: {
      weight:
        "Operator limit is 95 kg including clothing. Contact before booking if close to this limit.",
      age: "No prior experience necessary.",
      medicalOrDocs: "Weather updates sent via WhatsApp by the operator.",
      clothing:
        "Lace-up trainers, trousers, and a light layer; leave loose valuables behind. Goggles fit over glasses and contacts.",
    },
    packages: [
      {
        id: "pokhara-deluxe",
        experienceSlug: "tandem-skydive-pokhara-nepal",
        name: "Deluxe",
        summary: "13,000 ft jump with instructor handcam, Pokhara hotel transfers, and insurance.",
        priceDisplay: "$750",
        currency: "USD",
        priceNumeric: 750,
        inclusions: [
          "Tandem jump from 13,000 ft",
          "Instructor handcam video (delivered before departure)",
          "Hotel pickup and drop in Pokhara",
          "Jump Certificate",
          "Insurance",
        ],
      },
      {
        id: "pokhara-vip",
        experienceSlug: "tandem-skydive-pokhara-nepal",
        name: "VIP",
        badge: "Most booked",
        summary:
          "Handcam plus one dedicated camera flyer and an edited highlight reel with music.",
        priceDisplay: "$900",
        currency: "USD",
        priceNumeric: 900,
        inclusions: [
          "Tandem jump from 13,000 ft",
          "Instructor handcam video",
          "One dedicated cameraman",
          "Edited highlight reel with music (delivered in 2–3 days)",
          "Hotel pickup and drop in Pokhara",
          "Jump Certificate & Insurance",
        ],
      },
      {
        id: "pokhara-platinum",
        experienceSlug: "tandem-skydive-pokhara-nepal",
        name: "Platinum",
        summary:
          "Handcam plus two camera flyers, multi-angle aerial footage, and first-slot priority.",
        priceDisplay: "$1,200",
        currency: "USD",
        priceNumeric: 1200,
        inclusions: [
          "Tandem jump from 13,000 ft",
          "Instructor handcam video",
          "Two dedicated cameramen (multi-angle aerial footage)",
          "Edited highlight reel with music",
          "First slot of the day priority",
          "Hotel pickup and drop in Pokhara",
          "Jump Certificate & Insurance",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the weight limit in Pokhara?",
        answer: "95 kg including clothing. Contact the team before booking if you are close to 95 kg.",
      },
      {
        question: "Are hotel transfers included?",
        answer: "Yes, all packages include return transfers within Pokhara valley.",
      },
      {
        question: "When is footage delivered?",
        answer:
          "Handcam files are supplied before departure. VIP and Platinum edited reels normally arrive by download in 2 to 3 days.",
      },
    ],
    sourceUrl:
      "https://greedyadventures.com/destinations/nepal/tandem-skydive-pokhara-nepal",
  },
  {
    slug: "aff-course-pattaya",
    destinationId: "pattaya",
    destinationLabel: "Pattaya",
    country: "Thailand",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/th.svg",
    category: "course",
    title: "AFF Course",
    duration: "8 days",
    altitude: "13,000 ft",
    freefall: "7 instructor-assisted AFF jumps",
    difficulty: "Beginner student course",
    subtitleTags: ["7 Jumps", "Equipment Included"],
    startingPriceDisplay: "฿85,800",
    heroImage:
      "https://v2studio.greedyadventures.com/api/public/media/d28150b3-a99f-48ba-986d-5d1def03691e",
    gallery: [
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/d28150b3-a99f-48ba-986d-5d1def03691e",
        alt: "AFF student skydiver in freefall with two instructors above Pattaya",
      },
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/0af04aab-32f9-4360-b566-27d0d5b5b0de",
        alt: "Ground training and harness check for AFF course",
      },
    ],
    overview:
      "Start your solo skydiving journey with Accelerated Freefall (AFF) in Pattaya, Thailand. Plan around 8 days (plus weather buffer) covering an introductory tandem jump, ground school, AFF levels 1–7, student gear rental, and radio-assisted landings.",
    highlights: [
      "Includes an introductory tandem jump plus ground school",
      "Progress through AFF levels 1–7 with instructor briefings and video debriefs",
      "Student equipment rental and radio-assisted landings included",
      "First stage of training (does not include full A License pathway)",
    ],
    included: [
      "Introductory tandem jump",
      "On-site ground school (theory and practice)",
      "AFF levels 1–7 instructor-led jumps",
      "Instructor briefings and feedback",
      "Student equipment rental",
      "Radio-assisted landings",
    ],
    notIncluded: [
      "A License progression beyond AFF",
      "Accommodation, local transfers, flights, entry fees, meals",
      "Repeat or extra jumps, USPA membership & license fees, optional wind tunnel time",
    ],
    limits: {
      weight: "Confirm student weight/medical eligibility with coordinator before travel.",
      age: "Beginner students welcome; confirm start date and reporting time before booking.",
      medicalOrDocs: "Allow extra days for weather and individual progression.",
      clothing: "Athletic clothing and lace-up trainers.",
    },
    packages: [
      {
        id: "pattaya-aff-course",
        experienceSlug: "aff-course-pattaya",
        name: "AFF Course (8 Days · 7 Jumps)",
        summary: "Accelerated Freefall Levels 1–7 in Pattaya with intro tandem and gear rental.",
        priceDisplay: "฿85,800",
        currency: "THB",
        priceNumeric: 85800,
        inclusions: [
          "Introductory tandem jump",
          "On-site ground school",
          "AFF levels 1–7",
          "Instructor briefings and feedback",
          "Student equipment rental",
          "Radio-assisted landings",
        ],
      },
    ],
    faqs: [
      {
        question: "Does completing AFF give me an A License?",
        answer:
          "No. AFF is the initial student training path (levels 1–7). Further jumps, skills, exams, and instructor sign-offs are needed for the USPA A License.",
      },
      {
        question: "Are repeat jumps included?",
        answer:
          "No. Repeat jumps, USPA membership/license fees, optional tunnel flying, and extra stay costs are excluded.",
      },
    ],
    sourceUrl:
      "https://greedyadventures.com/destinations/pattaya/aff-course-pattaya",
  },
  {
    slug: "a-license-course-pattaya",
    destinationId: "pattaya",
    destinationLabel: "Pattaya",
    country: "Thailand",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/th.svg",
    category: "course",
    title: "A License Course",
    duration: "16 days",
    altitude: "13,000 ft",
    freefall: "25 Jumps toward USPA A License",
    difficulty: "Moderate",
    subtitleTags: ["25 Jumps", "USPA A License"],
    startingPriceDisplay: "฿155,800",
    heroImage:
      "https://v2studio.greedyadventures.com/api/public/media/f69dea6e-c0f4-4201-b63f-7c5e9cd6809d",
    gallery: [
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/f69dea6e-c0f4-4201-b63f-7c5e9cd6809d",
        alt: "Solo student skydiver in freefall above the Pattaya coastline",
      },
      {
        url: "https://v2studio.greedyadventures.com/api/public/media/045b390a-9409-4f70-9941-20be4441a32e",
        alt: "Student flying own canopy in Pattaya",
      },
    ],
    overview:
      "Train toward your USPA A License in Pattaya, Thailand over ~16 days (plus weather buffer). Includes tandem jump, ground school, instructor-led training jumps, canopy control, parachute packing guidance, and student gear rental.",
    highlights: [
      "25 jumps training pathway toward USPA A License",
      "Canopy control, parachute packing, theory, and written exam preparation",
      "Every jump debriefed on video with instructors",
      "Student gear rental included throughout progression",
    ],
    included: [
      "Introductory tandem jump",
      "Ground school & pre-jump instruction",
      "Instructor-led training jumps",
      "A License training progression (skills & sign-offs)",
      "Student equipment rental",
      "Packing guidance & radio-assisted landings",
    ],
    notIncluded: [
      "Accommodation, transfers, flights, entry fees, meals & personal spending",
      "USPA membership and license application fees",
      "Repeat or additional jumps and optional wind tunnel flying",
    ],
    limits: {
      weight: "Confirm student weight/medical eligibility before booking.",
      age: "Allow 16 days plus extra time for weather and progression.",
      medicalOrDocs:
        "Completing 25 jumps does not automatically grant the license — required skills, exams, and instructor sign-offs must be met.",
      clothing: "Athletic clothing and lace-up trainers.",
    },
    packages: [
      {
        id: "pattaya-a-license-course",
        experienceSlug: "a-license-course-pattaya",
        name: "A License Course (16 Days · 25 Jumps)",
        summary: "Full student pathway toward licensed solo skydiving in Pattaya.",
        priceDisplay: "฿155,800",
        currency: "THB",
        priceNumeric: 155800,
        inclusions: [
          "Tandem jump",
          "Ground School",
          "Instructor-led training jumps (25-jump progression)",
          "A License training skills & sign-offs",
          "Student equipment rental",
          "Packing & radio-assisted landing guidance",
        ],
      },
    ],
    faqs: [
      {
        question: "Does completing 25 jumps automatically earn the A License?",
        answer:
          "No. You must also complete the required skills, written exam, and instructor sign-offs.",
      },
      {
        question: "How long should I allow?",
        answer:
          "Plan around 16 days and allow extra time for weather and individual progression.",
      },
    ],
    sourceUrl:
      "https://greedyadventures.com/destinations/pattaya/a-license-course-pattaya",
  },
];

export const VIDEO_REELS: JumpVideoReel[] = [
  {
    id: "thailand-tandem-2",
    country: "THAILAND",
    destinationId: "pattaya",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/th.svg",
    categoryLabel: "Tandem jump",
    caption: "Out the door at 13,000 ft and straight into the clouds.",
    videoUrl: "https://greedyadventures.com/media/reels/thailand_tandem2.mp4",
    posterImage:
      "https://v2studio.greedyadventures.com/api/public/media/712ce8e8-5a4a-49db-9dbb-bdcfa8193b9c",
  },
  {
    id: "india-tandem-2",
    country: "INDIA",
    destinationId: "mount-abu",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/in.svg",
    categoryLabel: "Tandem jump",
    caption: "Nervous on the ground, high-fives after.",
    videoUrl: "https://greedyadventures.com/media/reels/india_tandem2.mp4",
    posterImage:
      "https://v2studio.greedyadventures.com/api/public/media/f6240ed8-204e-4df2-989d-34694b2378e6",
  },
  {
    id: "thailand-student-1",
    country: "THAILAND",
    destinationId: "pattaya",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/th.svg",
    categoryLabel: "A License course",
    caption: "First freefall, an instructor holding on.",
    videoUrl: "https://greedyadventures.com/media/reels/thailand_student_1.mp4",
    posterImage:
      "https://v2studio.greedyadventures.com/api/public/media/d28150b3-a99f-48ba-986d-5d1def03691e",
  },
  {
    id: "russia-windtunnel",
    country: "RUSSIA",
    destinationId: "russia",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/ru.svg",
    categoryLabel: "Wind tunnel",
    caption: "Head-down flying indoors, no plane needed.",
    videoUrl: "https://greedyadventures.com/media/reels/russia_windtunnel.mp4",
    posterImage:
      "https://images.unsplash.com/photo-1520106212299-d99c443e4568?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "thailand-tandem-3",
    country: "THAILAND",
    destinationId: "pattaya",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/th.svg",
    categoryLabel: "Tandem jump",
    caption: "Pulling faces in the plane, all smiles under canopy.",
    videoUrl: "https://greedyadventures.com/media/reels/thailand3.mp4",
    posterImage:
      "https://v2studio.greedyadventures.com/api/public/media/0142c002-5eea-41f5-99fd-ff76baced49f",
  },
  {
    id: "india-tandem-1",
    country: "INDIA",
    destinationId: "mount-abu",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/in.svg",
    categoryLabel: "Tandem jump",
    caption: "A first jump with friends and a soft landing.",
    videoUrl: "https://greedyadventures.com/media/reels/india_tandem.mp4",
    posterImage:
      "https://v2studio.greedyadventures.com/api/public/media/07221341-2d40-4dee-a829-97a3dd4f242e",
  },
];

export const CANCELLATION_POLICY = {
  shortSummary:
    "If the weather stops you jumping, you do not lose your money. If you cancel, it depends on notice. If you do not turn up (no-show), the slot is lost.",
  weatherPolicy: [
    "Wait for the next window the same day, at no cost",
    "Move to any other date, at no cost",
    "Take a 100% full refund of anything you have paid — zero admin fee",
  ],
  partWayStop:
    "If an aircraft turns back or an activity stops part-way, the operator re-runs it when conditions allow or refunds the unused part.",
  singleDayCancellation:
    "More than 48 hours' notice: free (nothing to pay). Inside 48 hours: operator fee may apply (communicated before you confirm anything).",
  courseCancellation:
    "More than 7 days before start date: full deposit refund. Inside 7 days: deposit may be held against reserved instructor time. Once started: non-refundable, though usually pausable and resumable within the same season.",
  noShow: "A no-show forfeits the slot.",
} as const;

export const WHY_PILLARS = [
  {
    title: "Vetted dropzones",
    subtitle: "Licensed. Rated. Checked.",
  },
  {
    title: "Pick your date",
    subtitle: "Confirmed on WhatsApp",
  },
  {
    title: "The price you see",
    subtitle: "No surprises at the desk",
  },
  {
    title: "Free weather reschedule",
    subtitle: "Or your money back",
  },
] as const;

export const BLOG_POSTS = [
  {
    title: "Skydiving in Dubai: Ultimate Guide to Palm Dropzone",
    href: "https://greedyadventures.com/blog/skydiving-in-dubai-palm-dropzone",
    image:
      "https://v2studio.greedyadventures.com/api/public/media/c3792264-83ad-49ca-9124-ff64156dbbc6",
  },
  {
    title: "What is an AFF Course? Your Complete Guide to Learning Solo Skydiving",
    href: "https://greedyadventures.com/blog/what-is-aff-course",
    image:
      "https://v2studio.greedyadventures.com/api/public/media/d28150b3-a99f-48ba-986d-5d1def03691e",
  },
  {
    title: "Skydiving in Nepal: Complete Guide to Pokhara",
    href: "https://greedyadventures.com/blog/skydiving-nepal-pokhara",
    image:
      "https://v2studio.greedyadventures.com/api/public/media/82db9a6f-c4ee-4dd8-b228-fb02614a97a7",
  },
] as const;

export function getExperienceBySlug(slug: string): Experience | undefined {
  return EXPERIENCES.find((exp) => exp.slug === slug);
}

export function getAllPackages(): Array<{
  experience: Experience;
  pkg: PackageOption;
}> {
  return EXPERIENCES.flatMap((experience) =>
    experience.packages.map((pkg) => ({ experience, pkg }))
  );
}

export function findPackageById(packageId: string): {
  experience: Experience;
  pkg: PackageOption;
} | null {
  for (const experience of EXPERIENCES) {
    const pkg = experience.packages.find((p) => p.id === packageId);
    if (pkg) {
      return { experience, pkg };
    }
  }
  return null;
}

export function filterPackages(options: {
  destination?: string;
  category?: "tandem" | "course" | "all";
  packageIds?: string[];
}) {
  let entries = getAllPackages();

  if (options.packageIds && options.packageIds.length > 0) {
    const wanted = new Set(options.packageIds.map((id) => id.toLowerCase()));
    const byId = entries.filter(({ pkg }) => wanted.has(pkg.id.toLowerCase()));
    if (byId.length > 0) {
      return byId;
    }
  }

  if (options.category && options.category !== "all") {
    entries = entries.filter(
      ({ experience }) => experience.category === options.category
    );
  }

  if (options.destination && options.destination !== "all") {
    const query = options.destination.toLowerCase();
    const matched = entries.filter(
      ({ experience }) =>
        experience.destinationId.includes(query) ||
        experience.destinationLabel.toLowerCase().includes(query) ||
        experience.country.toLowerCase().includes(query) ||
        experience.slug.includes(query)
    );
    if (matched.length > 0) {
      return matched;
    }
  } else {
    // When comparing across all destinations, show one flagship package per experience
    // so the user sees every bookable destination (Dubai, Pattaya, Mount Abu, Pokhara).
    const seenSlugs = new Set<string>();
    const onePerExperience: typeof entries = [];
    for (const entry of entries) {
      if (!seenSlugs.has(entry.experience.slug)) {
        seenSlugs.add(entry.experience.slug);
        onePerExperience.push(entry);
      }
    }
    return onePerExperience;
  }

  return entries;
}

export function filterMedia(options: {
  destination?: string;
  mediaType?: "all" | "photos" | "videos";
}) {
  const dest = options.destination?.toLowerCase();
  const type = options.mediaType ?? "all";

  const photos =
    type === "videos"
      ? []
      : EXPERIENCES.filter(
          (exp) =>
            !dest ||
            dest === "all" ||
            exp.destinationId.includes(dest) ||
            exp.destinationLabel.toLowerCase().includes(dest) ||
            exp.country.toLowerCase().includes(dest)
        ).flatMap((exp) =>
          exp.gallery.slice(0, 2).map((img) => ({
            url: img.url,
            alt: img.alt,
            destination: exp.destinationLabel,
            experienceTitle: exp.title,
          }))
        );

  const videos =
    type === "photos"
      ? []
      : VIDEO_REELS.filter(
          (reel) =>
            !dest ||
            dest === "all" ||
            reel.destinationId.includes(dest) ||
            reel.country.toLowerCase().includes(dest)
        );

  return {
    photos: photos.slice(0, 4),
    videos: videos.slice(0, 3),
  };
}

export function buildGroundingContext(): string {
  const expText = EXPERIENCES.map((exp) => {
    const pkgLines = exp.packages
      .map(
        (p) =>
          `  - packageId="${p.id}" | ${p.name} (${p.priceDisplay}/person)${p.badge ? ` [${p.badge}]` : ""}: ${p.summary} | Includes: ${p.inclusions.join("; ")}`
      )
      .join("\n");
    const faqLines = exp.faqs
      .map((f) => `  - Q: ${f.question} A: ${f.answer}`)
      .join("\n");

    return [
      `EXPERIENCE: ${exp.title} (slug="${exp.slug}", destination="${exp.destinationLabel}, ${exp.country}", category="${exp.category}")`,
      `  Duration: ${exp.duration} | Altitude: ${exp.altitude} | Freefall: ${exp.freefall}`,
      `  Overview: ${exp.overview}`,
      `  Included: ${exp.included.join("; ")}`,
      `  Not Included: ${exp.notIncluded.join("; ")}`,
      `  Weight limit: ${exp.limits.weight}`,
      `  Age limit: ${exp.limits.age}`,
      `  Docs/Medical: ${exp.limits.medicalOrDocs}`,
      `  Clothing: ${exp.limits.clothing}`,
      `  Packages:\n${pkgLines}`,
      `  FAQs:\n${faqLines}`,
    ].join("\n");
  }).join("\n\n");

  const unlisted = DESTINATIONS.filter((d) => !d.hasLivePackages)
    .map((d) => `- ${d.name} (${d.country}): listed on site but NO published packages or prices yet.`)
    .join("\n");

  return [
    "=== GREEDY ADVENTURES VERIFIED KNOWLEDGE BASE ===",
    `Website: ${BRAND.websiteUrl} | Human support email: ${BRAND.supportEmail}`,
    "",
    "--- BOOKABLE EXPERIENCES & EXACT PACKAGES ---",
    expText,
    "",
    "--- DESTINATIONS WITHOUT PUBLISHED PACKAGES YET ---",
    unlisted,
    "",
    "--- CANCELLATION & WEATHER POLICY ---",
    `Summary: ${CANCELLATION_POLICY.shortSummary}`,
    `Weather stops: ${CANCELLATION_POLICY.weatherPolicy.join(" OR ")}`,
    `Stopped part-way: ${CANCELLATION_POLICY.partWayStop}`,
    `Single-day tandem cancellation: ${CANCELLATION_POLICY.singleDayCancellation}`,
    `Courses cancellation: ${CANCELLATION_POLICY.courseCancellation}`,
    `No-show: ${CANCELLATION_POLICY.noShow}`,
    "",
    "--- AVAILABLE VIDEO REELS ---",
    VIDEO_REELS.map(
      (r) => `- ${r.country} (${r.destinationId}) — ${r.categoryLabel}: ${r.caption}`
    ).join("\n"),
  ].join("\n");
}
