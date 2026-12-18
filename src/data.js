import vigoDetails from './packageDetails.json'

// ------------------------------------------------------------------
//  Saara content yahan hai. Images daalne ke liye:
//  1) photo ko  public/images/  folder mein rakho
//  2) yahan us item ka  image: ''  ko  image: '/images/goa.jpg'  kar do
//  Jab tak image khaali hai, us jagah ek blank placeholder dikhega.
// ------------------------------------------------------------------

export const brand = {
  name: 'Limitless World',
  logo: '/images/logo.png',
  // TODO: apna address / phone / email daalo
  address: 'Your office address here, City - PIN',
  phone: '+91 90220 52346',
  phoneLink: '+919022052346',
  whatsapp: '919022052346',
  email: 'info@limitlessworld.in',
}

export const heroImage = '' // e.g. '/images/hero.jpg'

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
  { title: 'Corporate', items: [] },
  { title: 'Contact Us', items: [] },
]

export const heroStats = [
  { label: '11000+ Satisfied Clients', icon: '/images/icons/clients.png' },
  { label: '70+ Package Tours', icon: '/images/icons/tours.png' },
  { label: '14 Years of Memories', icon: '/images/icons/years.png' },
  { label: 'Expert Operator', icon: '/images/icons/operator.png' },
]

export const whyBook = {
  intro: 'We provide Luxury holiday experience at affordable price.',
  points: [
    { title: 'Value for Money', text: 'We have exclusive deals with verified hotels & fleet vendors all across India and the World. We maintain the highest level of quality offering full value for your money.' },
    { title: 'Customer Service', text: 'Our clients are taken utmost care of by our team during the trip. Our follow-up policy ensures that everything is going smoothly and as per the desired plans.' },
    { title: '24 X 7 Support', text: 'We assign a dedicated trip manager available 24 X 7 at your service.' },
    { title: 'Indian Food', text: 'Tie-ups with good quality Indian restaurants at foreign locations.' },
  ],
}

export const features = [
  { title: 'Flexible And Personalized Tours', icon: 'plane', text: 'We offer you a totally flexible and personal service. We offer a personalized experience and your own dedicated Tour Director to show you around.' },
  { title: 'Safe, Secure And Seamless Travel', icon: 'shield', text: 'We provide our clients with complete peace of mind by delivering the ultimate travel experience. Everyone in your touring party is in safe hands.' },
  { title: 'Local Expertise And 24/7 Support', icon: 'headset', text: "We'd love to hear from you! It can be about anything - help using the website, a question about our local experts or just a quick call to check we're real." },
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

export const enquiryImage = '' // e.g. '/images/family.png'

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
  bannerImage: '', // e.g. '/images/darjeeling-banner.jpg'
  description:
    'Beaming faces with heart-warming smiles are the hallmark of the natives of Sikkim & Darjeeling. Its mounting hills and deep valleys, sparkling lakes, swathes of tea plantations, spectacular sunrises, and the mighty Kanchenjunga are distinguishing enough. And yet, what will touch you, dear traveller, is the warmth of its people. Be prepared to be surprised as locals smile and greet you wholeheartedly, making you feel at home instantly. With such inviting hosts, a holiday here feels more like a family visit. Come, and discover the true meaning of atithi devo bhava.',
  gallery: ['', '', '', '', '', ''], // photo paths daalo, e.g. '/images/gallery/1.jpg'
  itinerary: [
    { title: 'Arrival Bagdogra Airport/NJP Railway Station to Darjeeling', meals: 'Dinner',
      text: 'Meet & Greet on arrival at NJP / IXB & transfer to Darjeeling the “Queen of the hill stations”, its name derived from “Dorje-Line” which means the place of “Dorje”, the mystic thunderbolt. After a very scenic drive through the mountains, tea gardens etc, Evening free to explore this hill queen. Overnight stay at hotel.' },
    { title: 'Darjeeling Sightseeing', meals: 'Breakfast + Dinner',
      text: 'Early Morning at 04:00 AM visit Tiger Hill, famous for sunrise over Mt. Kanchendzonga, on the way back to visit Ghoom Monastery, Batasia Loop and back to hotel. After breakfast proceed for visit Mix points, covering The Himalayan Mountaineering Institute, PNZ Zoological Park (closed on Thursday) Tenzing Rock, Tibetans Refuge Centre (closed on Sunday), Tea Garden (outer view), Rope way, Japanese Temple, Ava Art Gallery & Peace pagoda. Overnight stay at hotel.' },
    { title: 'Darjeeling to Gangtok Sightseeing', meals: 'Breakfast + Dinner',
      text: 'Morning Transfer to Gangtok (5500 Ft) the capital of Sikkim, Sikkim - the Land of the Pristine and un-spoilt natural beauty with alpine landscapes and thick luxuriant forests, rivers and peaceful lakes, via Peshok Tea Gardens. Overnight stay at hotel.' },
    { title: 'Gangtok Sightseeing', meals: 'Breakfast + Dinner',
      text: 'After breakfast go for a day sightseeing covering Tashi View Point, Ganesh Tok, Hanuman Tok, Jhakri Water Falls, Ranka Monastery, Research Institute of Tibetology (Closed on Sunday & govt. Holidays), Do-Drul Chorten, Directorate of Handicrafts & Handloom (Closed on Sunday & Govt. Holidays), Flower Show. Evening free for leisure. Overnight stay at hotel.' },
    { title: 'Tsomgo Lake & Baba Mandir', meals: 'Breakfast + Dinner',
      text: 'A day excursion to Tsomgo Lake (departure at 09:00 to 09:30 AM hrs) - situated at a height of 3,780 Mts. with an average depth of 50 ft & Baba Mandir - The shrine made in memory of sepoy Harbhajan Singh, Back to Gangtok. Evening free. Overnight stay at hotel.' },
    { title: 'Gangtok to Bagdogra Airport/NJP Railway Station', meals: 'Breakfast',
      text: 'Morning free for packing & personal activities. After breakfast transfer to NJP / IXB Airport for return journey - Tour Ends.' },
  ],
  inclusions: [
    'Meet & Assistance on arrival.',
    'Meals As per Map plan (Breakfast + Dinner) in Hotel',
    'Pick up from Airport & transfer as per mention itinerary.',
    'Transportation as mentioned above',
    'Accommodation as mentioned above',
    'Tour plan - As mentioned above.',
    'Exclusive NAC/AC Vehicle for transfers & sightseeing as mentioned above.',
    'All Hotel Applicable taxes.',
    'Toll, Permit charge, driver Allowances, Fuel, Intercity/State Permit Charge, Parking Etc',
  ],
  exclusions: [
    'Airfare / Train Fare',
    'Boating, Paragliding, Horse / Yak ride, River Rafting or any activity not mentioned in the package',
    'Meals, beverages, laundry or any personal expenses which are not mentioned in the inclusions',
    'GST 5% payable to Govt.',
  ],
  notes: [
    'The above package can be customized as per the customer’s Requirement.',
    'Check In time 12:00 noon & check out Time 10:00 noon as per Hotel Policies',
    'Meals Timings must be followed as per the instructed time of the hotels. For any un-availed meals we shall not be responsible.',
    'We shall not be responsible for any cancellation of cabs or buses due to bad weather & are not liable for it.',
    'In North-East, the facilities of Hotel, Services, and Aids etc. cannot be matched to developed destinations. Hotels are categorized on the basis of location, Services and costing and not as per Star Categorization i.e.; 1*, 2*, 3* and so on.',
    'We may have to re-schedule the sightseeing days due to closing of any monument during that particular day as to ensure smooth execution of tours.',
    'Extra cost would be applicable for any unforeseen event.',
    'It is obligatory to carry any photo ID card with address, 02 duplicates & 04 Passport size Photos for all travelers while heading out to Tsomgo Lake, Nathula Pass, Baba Mandir & Lachung - Yumthang Valley. These places are restricted areas and permits have to be taken from Indian Army & Govt. of Sikkim to visit those places.',
  ],
  paymentPolicy: [
    '30% of the total tour amount to be paid at the time of initial booking',
    'Another 50% to be paid 30 days prior to the departure date',
    'Another 20% to be paid 07 days prior to the departure date',
  ],
  cancellationIntro: `In case of any cancellation, ${brand.name} Holidays & Travels must be informed about it in writing (Email). Below are the cancellation charges that will be effective from the day we receive the cancellation letter:`,
  cancellationPolicy: [
    '30 or more days prior to departure - 30% of tour cost',
    '29-16 days prior to departure - 60% of tour cost',
    '15-08 days prior to departure - 75% of tour cost',
    '07-03 days prior to departure - 85% of tour cost',
    'Cancellation done 2 days prior to departure, or no show - NO REFUND',
  ],
  seasons: ['January - March', 'April - June', 'July - September', 'October - December'],
  hotelPackages: [
    {
      name: 'Deluxe Package',
      image: '',
      hotels: ['Hotel White Yak - 3 Star - Darjeeling', 'Sai Residency - 3 Star - Gangtok'],
    },
  ],
}

// Top + Popular dono lists ko ek jagah (slug ke saath)
const allPackages = (() => {
  const map = new Map()
  ;[...topPackages, ...popularTours].forEach((p) => {
    const slug = slugify(p.title)
    p.slug = slug
    if (!map.has(slug)) map.set(slug, p)
  })
  return map
})()

export const packagesList = [...allPackages.values()]

export function getPackage(slug) {
  const p = allPackages.get(slug)
  if (!p) return null
  const fill = (v) =>
    typeof v === 'string' ? v.replace(/\{brand\}/g, brand.name)
    : Array.isArray(v) ? v.map(fill)
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]))
    : v
  const own = fill(vigoDetails[slug] || {})
  return { ...p, details: { ...defaultDetails, ...own, ...(p.details || {}) } }
}
