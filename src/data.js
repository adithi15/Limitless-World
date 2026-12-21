
// ------------------------------------------------------------------
//  Saara content yahan hai. Images daalne ke liye:
//  1) photo ko  public/images/  folder mein rakho
//  2) yahan us item ka  image: ''  ko  image: '/images/goa.jpg'  kar do
//  Jab tak image khaali hai, us jagah ek blank placeholder dikhega.
// ------------------------------------------------------------------

export const brand = {
  name: 'Limitless World',
  logo: '/images/logo.png',
  // Google Business listing wala address (SEO ke liye har jagah same rakho)
  address: 'G-3, Gopal Vihar, Opp. Shagun Hotel, Navagaon, Dahisar West, Mumbai - 400068',
  phone: '+91 90220 52346',
  phoneLink: '+919022052346',
  whatsapp: '919022052346',
  email: 'info@limitlessworld.in',
  // Website enquiries Web3Forms se limitlesstourism@gmail.com pe aati hain.
  // Yeh public access key hai (sirf aapke inbox pe email bhej sakti hai) - frontend mein rakhna safe hai.
  web3formsKey: '4db08719-631e-44d1-a08c-da9497edad0d',
}

export const heroImage = '/images/srilanka/15.webp'

export const menu = [
  {
    title: 'India Tourism',
    items: [
      'Himachal Tourism Package', 'Maharashtra & Gujarat', 'Tamil Nadu & Pondicherry',
      'Odisha', 'Andaman Tourism', 'Kerala', 'Goa', 'Rajasthan', 'Hyderabad',
      'North East India', 'Kashmir', 'Uttarakhand', 'Karnataka', 'Golden Triangle',
      'Madhya Pradesh', 'Ladakh', 'Lakshadweep', 'Bihar & Uttar Pradesh',
    ],
  },
  {
    title: 'International Tourism',
    items: [
      'Hong Kong & Macau', 'Thailand', 'Singapore', 'Malaysia', 'Bali', 'Vietnam',
      'Nepal', 'Bhutan', 'Sri Lanka', 'Cambodia', 'Japan', 'Australia', 'New Zealand',
      'Dubai', 'Jordan', 'South Africa', 'Europe', 'United Kingdom (UK)',
      'Russia', 'USA', 'Maldives', 'Mauritius', 'Seychelles',
    ],
  },
  { title: 'Honeymoon', items: ['Indian Destinations'] },
  { title: 'Education Tour', items: [] },
  { title: 'Corporate', items: [] },
  { title: 'Contact Us', items: [] },
]

// Menu (India / International / Honeymoon) ka item click karne pe kaunsa package page khule.
// Jis item ka package nahi hai, uspe "Customize your Tour" form khulta hai (destination bhara hua).
export const menuPackages = {
  'Himachal Tourism Package': 'golden-himachal-tour',
  'Andaman Tourism': 'andaman-tour-in-budget',
  'Kerala': 'kharismatic-kerala-god-s-own-country',
  'Goa': 'love-in-goa-honeymoon-special',
  'North East India': 'darjeeling-and-gangtok-tour',
  'Kashmir': 'ladakh-ex-srinagar-special-customised',
  'Ladakh': 'ladakh-ex-srinagar-special-customised',
  'Hong Kong & Macau': 'hong-kong-with-macau',
  'Thailand': 'magic-of-thailand',
  'Singapore': 'super-singapore',
  'Malaysia': 'malaysia-langkawi-island-kuala-lumpur',
  'Sri Lanka': 'srilanka-splendid',
  'Indian Destinations': 'love-in-goa-honeymoon-special',
}

export const heroStats = [
  // Sirf sahi / verify hone wale numbers rakho
  { label: '4.9★ Google Rating', icon: '/images/icons/clients.png', href: '/#testimonials' },
  { label: '40+ Destinations', icon: '/images/icons/tours.png', href: '/#packages' },
  { label: '9+ Years of Memories', icon: '/images/icons/years.png', href: '/about' },
  { label: 'Expert Operator', icon: '/images/icons/operator.png', href: '/about' },
]

export const whyBook = {
  intro: 'Comfortable, well-planned holidays at honest prices – handled end to end by our own team.',
  points: [
    { title: 'Value for Money', text: 'We work directly with trusted hotels and transport partners across India and abroad, so you get good stays and vehicles without paying extra.' },
    { title: 'Personal Care', text: 'Our team stays in touch before and during your trip and follows up every day, so plans run smoothly and any issue is sorted quickly.' },
    { title: '24 x 7 Support', text: 'A dedicated trip coordinator is just a call or WhatsApp away, any time of day.' },
    { title: 'Indian Food', text: 'On international tours we arrange good Indian restaurants, so you never miss a familiar meal.' },
  ],
}

export const features = [
  { title: 'Flexible And Personalized Tours', icon: 'plane', text: 'Every trip can be shaped around you – dates, hotels, pace and budget. Tell us what you like and we plan the rest.' },
  { title: 'Safe, Secure And Seamless Travel', icon: 'shield', text: 'Verified hotels, experienced drivers and clear plans mean families, couples and student groups travel with complete peace of mind.' },
  { title: 'Local Expertise And 24/7 Support', icon: 'headset', text: 'From Ladakh to Langkawi, our team knows the routes and is available round the clock – just call or WhatsApp us.' },
]

export const topPackages = [
  { title: 'Love In Goa - Honeymoon Special', duration: '3 Nights & 4 Days', price: 11000, image: '' },
  { title: 'Delhi - Shimla - Manali - Delhi', duration: '6 Nights & 7 Days', price: 19850, image: '' },
  { title: 'Kullu & Manali Volvo (5N & 6D)', duration: '5 Nights & 6 Days', price: 12400, image: '' },
  { title: 'Hong Kong with Macau', duration: '4 Nights & 5 Days', price: 37950, image: '' },
  { title: "Kharismatic Kerala - God's Own Country", duration: '6 Nights & 7 Days', price: 17500, image: '' },
  { title: 'Darjeeling & Gangtok Tour', duration: '5 Nights & 6 Days', price: 26500, oldPrice: 28000, image: '' },
  { title: 'Goa Budget Trip', duration: '03 Nights & 04 Days', price: 5500, image: '' },
  { title: 'Andaman Tour In Budget', duration: '04 Nights & 05 Days', price: 22000, image: '' },
  { title: 'Ladakh - Ex Srinagar Special Customised', duration: '7 Nights & 8 Days', price: 35000, image: '' },
]

export const popularTours = [
  { title: 'Golden Himachal Tour', route: 'Amritsar - Dalhousie - Dharamshala - Amritsar..', price: 22500, image: '' },
  { title: 'Kullu & Manali Volvo (5N & 6D)', route: 'Amazing Kullu & Manali..', price: 12400, image: '' },
  { title: 'Beautiful Kullu & Manali (6 Nights & 7 Days)', route: '6 Nights & 7 Days (4 Nights in Hotel & 2 Nights in Volvo)..', price: 10800, image: '' },
  { title: 'Magic of Thailand', route: 'Pattaya (2 Nights) Bangkok (2 Nights)..', price: 14800, image: '' },
  { title: 'Malaysia - Langkawi Island - Kuala Lumpur', route: 'Langkawi Island (3N) Kuala Lumpur (3N)..', price: 29000, image: '' },
  { title: 'SriLanka Splendid', route: 'Kandy (2N) - Nuwara Eliya (1N) - Bentota (2N) - Colombo (1N)', price: 38000, image: '' },
  { title: 'Super Singapore', route: 'Singapore (4 Nights)..', price: 32500, image: '' },
  { title: 'Beach Lovers SriLanka', route: 'Bentota (2 Nights) Colombo (1 Night)..', price: 19500, image: '' },
  { title: "Kharismatic Kerala - God's Own Country", route: 'Munnar (2N) - Thekkady (2N) - Alleppey (1N)..', price: 17500, image: '' },
  { title: 'Goa Budget Trip', route: 'Goa 3 Nights & 4 Days..', price: 5500, image: '' },
  { title: 'Andaman Tour In Budget', route: 'Havelock Island & Port Blair Budget Tour..', price: 22000, image: '' },
  { title: 'Ladakh - Ex Srinagar Special Customised', route: 'Srinagar - Kargil - Leh - Nubra & Pangong..', price: 35000, image: '' },
]

// ------------------------------------------------------------------
//  TESTIMONIALS - asli Google reviews (Limitless World & Holidays, Dahisar West)
//  Naya review add karna ho to is list mein ek line add karo.
// ------------------------------------------------------------------
export const googleRating = {
  rating: 4.9,
  count: 21,
  url: 'https://www.google.com/search?q=Limitless+World+%26+Holidays&kgmid=/g/11f0wmcfcm',
}

export const testimonials = [
  { name: 'Aakanksha Patil', when: '6 years ago', text: 'Awesome experiences with limitless world..!! They give proper information about your trip in advance,tour manager has perfect knowledge of the places you visit, takes proper care of the people..😊' },
  { name: 'Vrushali Vartak', when: '8 years ago', text: 'Love to travel with limitless , memorable tour to goa & kashmir' },
  { name: 'Harshal Churi', when: '6 years ago', text: 'Nice experience. Mount abu trip was amazing.' },
  { name: 'Rudabhai Daiya', when: '8 years ago', text: 'Awesome tour to leh' },
  { name: 'Rushiraj Brahmbhatt', when: '9 years ago', text: 'Amazing experience with limitless' },
  { name: 'Mithila Gaikar', when: '6 years ago', text: 'Limitless Experience!!' },
  { name: 'Anand Mishra', when: '2 years ago', text: 'Nice experience' },
]

export const enquiryImage = '/images/enquiry/kashmir-dal-lake.webp'

export const footerLinks = [
  'Home', 'Profile', 'Contact Us', 'Terms', 'Privacy Policy', "FAQ's", 'Booking & Cancellation Policy',
]

export const socials = {
  facebook: 'https://www.facebook.com/share/1ASCr9PsiP/',
  instagram: 'https://www.instagram.com/limitless.world_',
  whatsapp: 'https://wa.me/919022052346',
  youtube: '#', // TODO: YouTube link daalo
}



export const formatPrice = (n) => '₹' + n.toLocaleString('en-IN') + '/-'

// ------------------------------------------------------------------
//  PACKAGE DETAIL PAGE ("Book Now" click karne pe)
//  Abhi har package mein neeche wali default (Darjeeling & Gangtok) info dikhti hai.
//  Kisi package ki apni info daalni ho to us package mein  details: { ... }  add karo,
//  sirf wahi fields jo badalni hain (baaki default se aa jayengi). Example:
//    { title: 'Goa Budget Trip', ..., details: { description: '...', itinerary: [...] } }
// ------------------------------------------------------------------

export const slugify = (t) =>
  t.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

export const defaultDetails = {
  // Har package ki apni details src/packageDetails.json mein hain. Yeh sirf fallback hai.
  bannerImage: '',
  description: '',
  gallery: [],
  itinerary: [],
  inclusions: [],
  exclusions: [],
  notes: [],
  paymentPolicy: [
    '30% of the tour cost at the time of booking',
    '50% at least 30 days before departure',
    'Remaining 20% at least 7 days before departure',
  ],
  cancellationIntro: `Cancellations must be sent to ${brand.name} in writing (email). Charges below apply from the date we receive your cancellation:`,
  cancellationPolicy: [
    '30 days or more before departure – 30% of tour cost',
    '29 to 16 days before departure – 60% of tour cost',
    '15 to 8 days before departure – 75% of tour cost',
    '7 to 3 days before departure – 85% of tour cost',
    'Within 2 days of departure or no-show – no refund',
  ],
  seasons: ['January - March', 'April - June', 'July - September', 'October - December'],
  hotelPackages: [],
}

// ------------------------------------------------------------------
//  PACKAGE PHOTOS (public/images/<place>/NN.jpg)
//  cover = card + banner photo, gallery = package page ki Photo Gallery
// ------------------------------------------------------------------
export const packageImages = {
  'love-in-goa-honeymoon-special': {
    cover: '/images/goa/04.webp',
    gallery: ["/images/goa/01.webp", "/images/goa/02.webp", "/images/goa/03.webp", "/images/goa/04.webp", "/images/goa/05.webp", "/images/goa/06.webp", "/images/goa/07.webp", "/images/goa/08.webp", "/images/goa/09.webp"],
  },
  'goa-budget-trip': {
    cover: '/images/goa/07.webp',
    gallery: ["/images/goa/01.webp", "/images/goa/02.webp", "/images/goa/03.webp", "/images/goa/04.webp", "/images/goa/05.webp", "/images/goa/06.webp", "/images/goa/07.webp", "/images/goa/08.webp", "/images/goa/09.webp"],
  },
  'delhi-shimla-manali-delhi': {
    cover: '/images/shimla-manali/09.webp',
    gallery: ["/images/shimla-manali/01.webp", "/images/shimla-manali/02.webp", "/images/shimla-manali/03.webp", "/images/shimla-manali/04.webp", "/images/shimla-manali/05.webp", "/images/shimla-manali/06.webp", "/images/shimla-manali/07.webp", "/images/shimla-manali/08.webp", "/images/shimla-manali/09.webp", "/images/shimla-manali/10.webp", "/images/shimla-manali/11.webp", "/images/shimla-manali/12.webp", "/images/shimla-manali/13.webp", "/images/shimla-manali/14.webp"],
  },
  'kullu-and-manali-volvo-5n-and-6d': {
    cover: '/images/kullu-manali/07.webp',
    gallery: ["/images/kullu-manali/01.webp", "/images/kullu-manali/02.webp", "/images/kullu-manali/03.webp", "/images/kullu-manali/04.webp", "/images/kullu-manali/05.webp", "/images/kullu-manali/06.webp", "/images/kullu-manali/07.webp", "/images/manikaran/01.webp", "/images/manikaran/02.webp", "/images/manikaran/03.webp"],
  },
  'beautiful-kullu-and-manali-6-nights-and-7-days': {
    cover: '/images/kullu-manali/02.webp',
    gallery: ["/images/kullu-manali/01.webp", "/images/kullu-manali/02.webp", "/images/kullu-manali/03.webp", "/images/kullu-manali/04.webp", "/images/kullu-manali/05.webp", "/images/kullu-manali/06.webp", "/images/kullu-manali/07.webp", "/images/manikaran/01.webp", "/images/manikaran/02.webp", "/images/manikaran/03.webp"],
  },
  'hong-kong-with-macau': {
    cover: '/images/hongkong/03.webp',
    gallery: ["/images/hongkong/01.webp", "/images/hongkong/02.webp", "/images/hongkong/03.webp", "/images/hongkong/04.webp", "/images/hongkong/05.webp", "/images/hongkong/06.webp", "/images/hongkong/07.webp", "/images/hongkong/08.webp", "/images/hongkong/09.webp"],
  },
  'kharismatic-kerala-god-s-own-country': {
    cover: '/images/kerala/01.webp',
    gallery: ["/images/kerala/01.webp", "/images/kerala/02.webp", "/images/kerala/03.webp", "/images/kerala/04.webp", "/images/kerala/05.webp", "/images/kerala/06.webp", "/images/kerala/07.webp", "/images/kerala/08.webp", "/images/kerala/09.webp", "/images/kerala/10.webp", "/images/kerala/11.webp", "/images/alleppey/01.webp", "/images/alleppey/02.webp", "/images/alleppey/03.webp", "/images/alleppey/04.webp"],
  },
  'darjeeling-and-gangtok-tour': {
    cover: '/images/darjeeling/12.webp',
    gallery: ["/images/darjeeling/01.webp", "/images/darjeeling/02.webp", "/images/darjeeling/03.webp", "/images/darjeeling/04.webp", "/images/darjeeling/05.webp", "/images/darjeeling/06.webp", "/images/darjeeling/07.webp", "/images/darjeeling/08.webp", "/images/darjeeling/09.webp", "/images/darjeeling/10.webp", "/images/darjeeling/11.webp", "/images/darjeeling/12.webp", "/images/darjeeling/13.webp", "/images/darjeeling/14.webp", "/images/darjeeling/15.webp"],
  },
  'andaman-tour-in-budget': {
    cover: '/images/andaman/10.webp',
    gallery: ["/images/andaman/01.webp", "/images/andaman/02.webp", "/images/andaman/03.webp", "/images/andaman/04.webp", "/images/andaman/05.webp", "/images/andaman/06.webp", "/images/andaman/07.webp", "/images/andaman/08.webp", "/images/andaman/09.webp", "/images/andaman/10.webp", "/images/andaman/11.webp", "/images/andaman/12.webp", "/images/andaman/13.webp", "/images/andaman/14.webp"],
  },
  'ladakh-ex-srinagar-special-customised': {
    cover: '/images/ladakh/12.webp',
    gallery: ["/images/ladakh/01.webp", "/images/ladakh/02.webp", "/images/ladakh/03.webp", "/images/ladakh/04.webp", "/images/ladakh/05.webp", "/images/ladakh/06.webp", "/images/ladakh/07.webp", "/images/ladakh/08.webp", "/images/ladakh/09.webp", "/images/ladakh/10.webp", "/images/ladakh/11.webp", "/images/ladakh/12.webp", "/images/ladakh/13.webp", "/images/ladakh/14.webp"],
  },
  'golden-himachal-tour': {
    cover: '/images/himachal/08.webp',
    gallery: ["/images/himachal/01.webp", "/images/himachal/02.webp", "/images/himachal/03.webp", "/images/himachal/04.webp", "/images/himachal/05.webp", "/images/himachal/06.webp", "/images/himachal/07.webp", "/images/himachal/08.webp", "/images/himachal/09.webp", "/images/himachal/10.webp"],
  },
  'magic-of-thailand': {
    cover: '/images/thailand/05.webp',
    gallery: ["/images/thailand/01.webp", "/images/thailand/02.webp", "/images/thailand/03.webp", "/images/thailand/04.webp", "/images/thailand/05.webp", "/images/thailand/06.webp", "/images/thailand/07.webp", "/images/thailand/08.webp", "/images/thailand/09.webp"],
  },
  'malaysia-langkawi-island-kuala-lumpur': {
    cover: '/images/malaysia/07.webp',
    gallery: ["/images/malaysia/01.webp", "/images/malaysia/02.webp", "/images/malaysia/03.webp", "/images/malaysia/04.webp", "/images/malaysia/05.webp", "/images/malaysia/06.webp", "/images/malaysia/07.webp", "/images/malaysia/08.webp", "/images/malaysia/09.webp", "/images/malaysia/10.webp", "/images/malaysia/11.webp"],
  },
  'srilanka-splendid': {
    cover: '/images/srilanka/14.webp',
    gallery: ["/images/srilanka/01.webp", "/images/srilanka/02.webp", "/images/srilanka/03.webp", "/images/srilanka/04.webp", "/images/srilanka/05.webp", "/images/srilanka/06.webp", "/images/srilanka/07.webp", "/images/srilanka/08.webp", "/images/srilanka/09.webp", "/images/srilanka/10.webp", "/images/srilanka/11.webp", "/images/srilanka/12.webp", "/images/srilanka/13.webp", "/images/srilanka/14.webp", "/images/srilanka/15.webp"],
  },
  'super-singapore': {
    cover: '/images/singapore/10.webp',
    gallery: ["/images/singapore/01.webp", "/images/singapore/02.webp", "/images/singapore/03.webp", "/images/singapore/04.webp", "/images/singapore/05.webp", "/images/singapore/06.webp", "/images/singapore/07.webp", "/images/singapore/08.webp", "/images/singapore/09.webp", "/images/singapore/10.webp", "/images/singapore/11.webp", "/images/singapore/12.webp"],
  },
  'beach-lovers-srilanka': {
    cover: '/images/srilanka/09.webp',
    gallery: ["/images/srilanka/05.webp", "/images/srilanka/06.webp", "/images/srilanka/07.webp", "/images/srilanka/08.webp", "/images/srilanka/09.webp", "/images/srilanka/10.webp", "/images/srilanka/11.webp"],
  },
}

// Top + Popular dono lists ko ek jagah (slug ke saath)
const allPackages = (() => {
  const map = new Map()
  ;[...topPackages, ...popularTours].forEach((p) => {
    const slug = slugify(p.title)
    p.slug = slug
    const imgs = packageImages[slug]
    if (imgs) {
      if (!p.image) p.image = imgs.cover
      p.details = { gallery: imgs.gallery, ...(p.details || {}) }
    }
    if (!map.has(slug)) map.set(slug, p)
  })
  return map
})()

export const packagesList = [...allPackages.values()]

// Package ki poori details (itinerary, policies) -> src/packageData.js (sirf package page pe load hoti hai)
export const findPackage = (slug) => allPackages.get(slug) || null
