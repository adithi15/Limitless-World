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
  phone: '+91 00000 00000',
  phoneLink: '+910000000000',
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
  { label: '11000+ Satisfied Clients', icon: 'users' },
  { label: '70+ Package Tours', icon: 'map' },
  { label: '14 Years of Memories', icon: 'calendar' },
  { label: 'Expert Operator', icon: 'award' },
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
  { title: 'Flexible And Personalized Tours', icon: 'compass', text: 'We offer you a totally flexible and personal service. We offer a personalized experience and your own dedicated Tour Director to show you around.' },
  { title: 'Safe, Secure And Seamless Travel', icon: 'shield', text: 'We provide our clients with complete peace of mind by delivering the ultimate travel experience. Everyone in your touring party is in safe hands.' },
  { title: 'Local Expertise And 24/7 Support', icon: 'headset', text: "We'd love to hear from you! It can be about anything - help using the website, a question about our local experts or just a quick call to check we're real." },
]

export const topPackages = [
  { title: 'Love In Goa - Honeymoon Special', duration: '3 Nights & 4 Days', price: 11000, image: '' },
  { title: 'Delhi - Shimla - Manali - Delhi', duration: '6 Nights & 7 Days', price: 19850, image: '' },
  { title: 'Kullu & Manali Volvo (5N & 6D)', duration: '5 Nights & 6 Days', price: 12400, image: '' },
  { title: 'Hong Kong with Macau', duration: '4 Nights & 5 Days', price: 37950, image: '' },
  { title: "Kharismatic Kerala - God's Own Country", duration: '6 Nights & 7 Days', price: 17500, image: '' },
  { title: 'Darjeeling & Gangtok Tour', duration: '5 Nights & 6 Days', price: 26500, image: '' },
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

// TODO: apne social links daalo
export const socials = {
  facebook: '#',
  twitter: '#',
  whatsapp: '#',
  linkedin: '#',
  youtube: '#',
}

export const formatPrice = (n) => '₹' + n.toLocaleString('en-IN') + '/-'
