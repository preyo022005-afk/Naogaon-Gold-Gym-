export const GYM_INFO = {
  name: 'Naogaon Gold Gym',
  tagline: 'Your Fitness, Our Commitment.',
  address: 'Time Square Building, 4th Floor, Arazi Naogaon, Naogaon, Bangladesh.',
  shortLocation: 'Time Square Building, 4th Floor',
  cityLocation: 'Naogaon, Bangladesh',
  phoneDisplay: '01753-226227',
  phoneHref: 'tel:+8801753226227',
  whatsappNumber: '8801753226227',
  whatsappDisplay: '+8801753226227',
  email: 'info.naogaongoldgym@gmail.com',
  emailHref: 'mailto:info.naogaongoldgym@gmail.com',
  hoursOpen: '7:00 AM – 11:00 PM',
  hoursClosed: 'Friday: Closed',
  bengaliAbout:
    'নিয়মিত শরীরচর্চা, সুস্থ জীবনযাপন এবং নিজের লক্ষ্য পূরণের জন্য আপনার পাশে Naogaon Gold Gym।',
  logoSrc: '/assets/aistudio/FB_IMG_1795676315309_2197d48d.jpg',
  posterSrc: '/assets/aistudio/FB_IMG_1795675009166_31da3d6d.jpg',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Time+Square+Building+Arazi+Naogaon+Naogaon+Bangladesh',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Time%20Square%20Building,%20Arazi%20Naogaon,%20Naogaon,%20Bangladesh&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${GYM_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface FacilityItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  bgImage?: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'modern-equipment',
    number: '01',
    title: 'Modern Gym Equipment',
    category: 'Strength',
    description: 'Strength and resistance training equipment for daily workouts.',
    bgImage: '/assets/aistudio/A7S00848_1c5664af.jpg',
  },
  {
    id: 'cardio-zone',
    number: '02',
    title: 'Cardio Zone',
    category: 'Cardio',
    description: 'Dedicated space for cardio and endurance conditioning.',
  },
  {
    id: 'expert-trainer',
    number: '03',
    title: 'Expert Trainer Support',
    category: 'Coaching',
    description: 'On-floor trainer guidance to support your training form and routine.',
  },
  {
    id: 'salon-grooming',
    number: '04',
    title: 'In-House Salon & Grooming',
    category: 'Grooming',
    description: 'Convenient in-house salon and grooming services on-site.',
  },
  {
    id: 'fresh-juice-bar',
    number: '05',
    title: 'Fresh Juice Bar',
    category: 'Refreshment',
    description: 'Freshly prepared juices available at the gym.',
  },
  {
    id: 'sports-zone',
    number: '06',
    title: 'Sports Zone',
    category: 'Sports',
    description: 'Dedicated space for active sports and movement.',
  },
  {
    id: 'billiard-game-zone',
    number: '07',
    title: 'Billiard & Game Zone',
    category: 'Recreation',
    description: 'Billiard and game zone to unwind after your training session.',
  },
  {
    id: 'locker-facility',
    number: '08',
    title: 'Locker Facility',
    category: 'Storage',
    description: 'On-site lockers to store your personal belongings while you train.',
  },
  {
    id: 'shower-facility',
    number: '09',
    title: 'Shower Facility',
    category: 'Recovery',
    description: 'Dedicated shower facilities available for members.',
  },
  {
    id: 'clean-hygienic',
    number: '10',
    title: 'Clean & Hygienic Environment',
    category: 'Hygiene',
    description: 'Maintained clean and hygienic training environment.',
  },
];

export interface GoalItem {
  id: string;
  index: string;
  title: string;
  description: string;
  bgImage: string;
}

export const FITNESS_GOALS: GoalItem[] = [
  {
    id: 'fat-loss',
    index: '01',
    title: 'FAT LOSS',
    description:
      'Consistent cardio and full-body training routines tailored to support steady fat loss.',
    bgImage: '/assets/aistudio/weight-loss-exercise-plan_041afcdf.jpg',
  },
  {
    id: 'muscle-gain',
    index: '02',
    title: 'MUSCLE GAIN',
    description:
      'Progressive strength workouts with free weights, machines, and trainer support.',
    bgImage:
      '/assets/aistudio/best-workout-routine-for-weight-loss-and-muscle-gain-barbell-squat_db815c0d.jpg',
  },
  {
    id: 'fitness-maintenance',
    index: '03',
    title: 'FITNESS MAINTENANCE',
    description:
      'Balanced weekly movement to maintain energy, strength, and everyday wellbeing.',
    bgImage: '/assets/aistudio/residential.jpg.2603121433522_d7740a3f.jpg',
  },
];

export interface PricingTier {
  duration: string;
  price: string;
  bonus?: string;
  note: string;
  isPermanent?: boolean;
}

export interface MembershipCategory {
  id: string;
  name: string;
  shortName: string;
  climate: 'AC' | 'NON-AC';
  permanentBreakdown: string;
  tiers: PricingTier[];
}

export const MEMBERSHIP_CATEGORIES: MembershipCategory[] = [
  {
    id: 'ac-both',
    name: 'AC GYM — LADIES & GENTS',
    shortName: 'AC Gym (Ladies & Gents)',
    climate: 'AC',
    permanentBreakdown: '৳2,000 + ৳1,400 admission fee',
    tiers: [
      {
        duration: 'Permanent Membership',
        price: '৳3,400',
        note: '৳2,000 + ৳1,400 admission fee',
        isPermanent: true,
      },
      {
        duration: '3 Months',
        price: '৳4,200',
        note: 'Without admission fee',
      },
      {
        duration: '6 Months',
        price: '৳8,400',
        bonus: '+ 1 Month Free',
        note: 'Without admission fee',
      },
      {
        duration: '1 Year',
        price: '৳16,800',
        bonus: '+ 2 Months Free',
        note: 'Without admission fee',
      },
    ],
  },
  {
    id: 'non-ac-gents',
    name: 'NON-AC GYM — GENTS',
    shortName: 'Non-AC (Gents)',
    climate: 'NON-AC',
    permanentBreakdown: '৳1,500 + ৳700 admission fee',
    tiers: [
      {
        duration: 'Permanent Membership',
        price: '৳2,200',
        note: '৳1,500 + ৳700 admission fee',
        isPermanent: true,
      },
      {
        duration: '3 Months',
        price: '৳2,100',
        note: 'Without admission fee',
      },
      {
        duration: '6 Months',
        price: '৳4,200',
        bonus: '+ 1 Month Free',
        note: 'Without admission fee',
      },
      {
        duration: '1 Year',
        price: '৳8,400',
        bonus: '+ 2 Months Free',
        note: 'Without admission fee',
      },
    ],
  },
  {
    id: 'non-ac-ladies',
    name: 'NON-AC GYM — LADIES',
    shortName: 'Non-AC (Ladies)',
    climate: 'NON-AC',
    permanentBreakdown: '৳1,500 + ৳800 admission fee',
    tiers: [
      {
        duration: 'Permanent Membership',
        price: '৳2,300',
        note: '৳1,500 + ৳800 admission fee',
        isPermanent: true,
      },
      {
        duration: '3 Months',
        price: '৳2,400',
        note: 'Without admission fee',
      },
      {
        duration: '6 Months',
        price: '৳4,800',
        bonus: '+ 1 Month Free',
        note: 'Without admission fee',
      },
      {
        duration: '1 Year',
        price: '৳9,600',
        bonus: '+ 2 Months Free',
        note: 'Without admission fee',
      },
    ],
  },
  {
    id: 'treadmill-both',
    name: 'WITH TREADMILL — BOTH',
    shortName: 'With Treadmill (Both)',
    climate: 'NON-AC',
    permanentBreakdown: '৳1,500 + ৳1,100 admission fee',
    tiers: [
      {
        duration: 'Permanent Membership',
        price: '৳2,600',
        note: '৳1,500 + ৳1,100 admission fee',
        isPermanent: true,
      },
      {
        duration: '3 Months',
        price: '৳3,300',
        note: 'Without admission fee',
      },
      {
        duration: '6 Months',
        price: '৳6,600',
        bonus: '+ 1 Month Free',
        note: 'Without admission fee',
      },
      {
        duration: '1 Year',
        price: '৳13,200',
        bonus: '+ 2 Months Free',
        note: 'Without admission fee',
      },
    ],
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Modern Equipment',
    summary: 'Strength and cardio equipment ready for everyday training.',
  },
  {
    number: '02',
    title: 'Expert Trainers',
    summary: 'On-floor trainer support to help guide your exercises.',
  },
  {
    number: '03',
    title: 'Ladies & Gents Membership',
    summary: 'Dedicated AC and Non-AC membership options for ladies and gents.',
  },
  {
    number: '04',
    title: 'Fitness and Lifestyle Facilities',
    summary: 'Juice bar, salon & grooming, sports zone, billiard zone, lockers, and showers.',
  },
  {
    number: '05',
    title: 'Clean & Hygienic Environment',
    summary: 'Clean, well-kept spaces open 7:00 AM – 11:00 PM (Friday closed).',
  },
];
