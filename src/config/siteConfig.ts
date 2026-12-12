// Site configuration - edit this file to update contact info, stats, and social links

// Verified rescue metrics - single source for the homepage rescue block and stats bar
const rescueStats = [
  { value: '15+', label: 'Horses Rescued' },
  { value: '11+', label: 'Forever Homes Found' },
];

export const siteConfig = {
  // Contact Information
  contact: {
    phone: '(919) 244-2647',
    phoneHref: 'tel:+19192442647',
    email: 'info@decodehorsemanship.com',
    location: 'Chapel Hill, NC',
    locationNote: 'By appointment only',
  },

  // Acuity Scheduling links
  acuity: {
    // Adds the Kids Small Group 4-session block ($180) to the cart and goes to checkout
    kidsSmallGroupPackageUrl:
      'https://app.acuityscheduling.com/catalog.php?owner=39789893&action=addCart&clear=1&id=2287663',
    // Less Talk, More Horse — UNtherapy (Free First Session) appointment type
    lessTalkFreeSessionUrl:
      'https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=101023339',
    // No Words — Free First Session appointment type
    noWordsFreeSessionUrl:
      'https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=101346014',
  },

  // Business Hours
  hours: {
    weekends: 'Saturdays & Sundays: by appointment',
    weekdays: '10am - 4pm',
  },

  // Social Media Links (set to null or empty string to hide)
  social: {
    facebook: 'https://facebook.com/decodehorsemanship',
    instagram: 'https://instagram.com/decode_horsemanship',
    youtube: 'https://youtube.com/@decodehorsemanship',
  },

  rescueStats,

  // Homepage Statistics
  stats: [
    ...rescueStats,
    { value: '6+', label: 'Years Experience' },
    { value: '100%', label: 'Commitment' },
  ],

  // Leadership tenure - use this phrase everywhere unless Dawn confirms a precise number
  leadershipTenure: 'More than two decades of corporate leadership across tech, healthcare, and finance.',

  // Branding
  branding: {
    tagline: 'Cracking the code to better horsemanship',
    // logoUrl: 'https://d64gsuwffb70l.cloudfront.net/6822481fe19cf40799737446_1769705516219_84b75dee.png',
    // logoUrl: 'https://ejmpxawxwapumcmkdcrx.supabase.co/storage/v1/object/sign/main-site-images/DECODE-transparent.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lMDljZDZmOC00YmQ2LTRjMWMtYTYzMS03ZDhlOTdlYzY0NzEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYWluLXNpdGUtaW1hZ2VzL0RFQ09ERS10cmFuc3BhcmVudC5wbmciLCJpYXQiOjE3NzA0MzIxODksImV4cCI6ODY1NzcwMzQ1Nzg5fQ.ATSpjVyvBf_A635ZunQSa0-Avw1-X43yz4BCNigQ_q4',
    logoUrl: 'https://ejmpxawxwapumcmkdcrx.supabase.co/storage/v1/object/sign/main-site-images/DECODE%20Logo%20for%20dark%20bg.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lMDljZDZmOC00YmQ2LTRjMWMtYTYzMS03ZDhlOTdlYzY0NzEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYWluLXNpdGUtaW1hZ2VzL0RFQ09ERSBMb2dvIGZvciBkYXJrIGJnLnBuZyIsImlhdCI6MTc3MDUxNDE2OCwiZXhwIjozMTU1MzM4OTc4MTY4fQ.VyyR8FVXGXa_qLUfhGVBlHevmyOWRrFvwSkDOe3O_vc',
    // logoUrl: 'https://ejmpxawxwapumcmkdcrx.supabase.co/storage/v1/object/sign/main-site-images/Decode--grey.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lMDljZDZmOC00YmQ2LTRjMWMtYTYzMS03ZDhlOTdlYzY0NzEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYWluLXNpdGUtaW1hZ2VzL0RlY29kZS0tZ3JleS5wbmciLCJpYXQiOjE3NzA0MzU2MjYsImV4cCI6MzE1NTMzODg5OTYyNn0.LoyU7W5QNtvYNhRDg71qPyxGUdZT9XKk9UU_itfiE5w',
    heroBackground: 'https://d64gsuwffb70l.cloudfront.net/697b9033c6fd9ff773d9e87a_1769705670637_61a7d0ac.png',
  },

  // Testimonials
  testimonials: [
    {
      id: 1,
      name: 'Sarah Mitchell',
      location: 'Austin, TX',
      horse: 'Adopted: Bella (2024)',
      image: 'https://d64gsuwffb70l.cloudfront.net/697b9033c6fd9ff773d9e87a_1769705692368_c3dc5514.jpg',
      text: "Decode Horsemanship didn't just sell me a horse—they matched me with my soulmate. Bella and I have been inseparable since day one. The transparency about her history and the ongoing support has been incredible.",
    },
    {
      id: 2,
      name: 'Michael Torres',
      location: 'Dallas, TX',
      horse: 'Adopted: Ranger (2023)',
      image: 'https://d64gsuwffb70l.cloudfront.net/697b9033c6fd9ff773d9e87a_1769705696030_ecabc084.jpg',
      text: "As a first-time horse owner, I was nervous. The team at Decode took the time to educate me and find the perfect match. Ranger is everything they said he'd be and more.",
    },
    {
      id: 3,
      name: 'Jennifer Adams',
      location: 'Houston, TX',
      horse: 'Adopted: Dusty (2024)',
      image: 'https://d64gsuwffb70l.cloudfront.net/697b9033c6fd9ff773d9e87a_1769705711765_994cc687.png',
      text: "Watching Dusty's transformation from a scared auction horse to my confident trail partner has been the most rewarding experience. Thank you, Decode, for giving him a second chance.",
    },
  ],
};
