// Footer ke pages (About, FAQ, Policies). Text badalna ho to yahin badlo.
// Har section: { h: 'Heading', p: ['para', ...], list: ['point', ...] }
import { brand, defaultDetails, googleRating } from './data'

const contactLine = `${brand.address}. Phone / WhatsApp: ${brand.phone}. Email: ${brand.email}. Open Monday to Sunday, 9:00 AM – 6:00 PM.`

export const infoPages = {
  about: {
    title: 'About Us',
    seoTitle: 'About Limitless World & Holidays – Tour Operator in Dahisar, Mumbai',
    description: 'Limitless World & Holidays is a Mumbai tour operator in Dahisar West planning holidays, honeymoons, educational tours and industrial visits across India and abroad.',
    sections: [
      { p: [
        `${brand.name} & Holidays is a travel company based in Dahisar West, Mumbai. For close to a decade we have been planning holidays for families, couples, friends, schools and colleges – from Goa, Kerala and Kashmir to Ladakh, the North-East, Thailand, Singapore, Malaysia, Sri Lanka and Hong Kong.`,
        `Travellers rate us ${googleRating.rating} out of 5 on Google. They mention clear information before the trip, tour managers who know the places well and the care our team takes of every guest.`,
      ] },
      { h: 'What we do', list: [
        'Domestic and international holiday packages',
        'Honeymoon trips',
        'Educational tours and industrial visits for schools and colleges',
        'Corporate and group tours',
        'Fully customised itineraries – your dates, hotels and budget',
      ] },
      { h: 'Why travellers choose us', list: [
        'One team handles everything – hotels, transport, sightseeing and permits',
        'A trip coordinator reachable on phone and WhatsApp throughout the tour',
        'Clear prices with inclusions and exclusions written down before you pay',
        'Indian food arranged on international tours',
      ] },
      { h: 'Visit or contact us', p: [contactLine] },
    ],
  },
  faq: {
    title: "FAQ's",
    seoTitle: "FAQ's – Limitless World & Holidays, Mumbai",
    description: 'Answers to common questions about booking tours with Limitless World & Holidays – customisation, payment, cancellation, documents and contact details.',
    faqs: [
      ['Where is Limitless World & Holidays located?', `Our office is at ${brand.address}. We are open every day from 9:00 AM to 6:00 PM.`],
      ['How do I book a tour?', `Send an enquiry from any package page or the form on our home page, or call / WhatsApp us on ${brand.phone}. We confirm the plan and price, and the booking is final once the first payment is received.`],
      ['Can you customise a package?', 'Yes. Dates, hotels, number of days, sightseeing and budget can all be changed. Tell us what you need and we will share a tailored plan.'],
      ['Do you organise educational tours and industrial visits?', 'Yes. We plan educational tours and industrial visits for schools and colleges, as well as corporate and group trips.'],
      ['Which destinations do you cover?', 'Within India: Himachal, Kashmir, Ladakh, Goa, Kerala, Andaman, Rajasthan, the North-East, Uttarakhand and more. Abroad: Thailand, Singapore, Malaysia, Sri Lanka, Hong Kong & Macau, Dubai, Bali, Maldives, Europe and other destinations on request.'],
      ['Are flights included in the package price?', 'Unless a package says otherwise, airfare, train fare and visas are not included. We can book them for you on request.'],
      ['What is the payment schedule?', 'Usually 30% at the time of booking, 50% about 30 days before departure and the remaining 20% about 7 days before departure. Some packages have their own schedule, shown on the package page.'],
      ['What happens if I cancel?', 'Cancellation charges depend on how close to departure you cancel. See our Booking & Cancellation Policy page and the policy on your package page.'],
      ['What documents do I need?', 'A valid government photo ID for domestic tours and a passport (and visa where required) for international tours. Some places, like Tsomgo Lake, Ladakh and the Andamans, need permits – we tell you exactly what to carry.'],
      ['Is Indian food available on international tours?', 'Yes, we arrange good Indian restaurants on our international tours wherever possible.'],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    seoTitle: 'Terms & Conditions – Limitless World & Holidays',
    description: 'Booking terms and conditions for tours and holiday packages by Limitless World & Holidays, Mumbai.',
    sections: [
      { p: [`These terms apply to all tours and services booked with ${brand.name} & Holidays ("we", "us"). By confirming a booking you agree to them. Where a package page lists its own terms, those apply in addition.`] },
      { h: 'Bookings and prices', list: [
        'A booking is confirmed only after we receive the first payment and send written confirmation.',
        'Prices are per person, based on the number of travellers and the hotel category quoted, and are subject to availability at the time of booking.',
        'Government taxes (including GST), fuel prices, hotel tariffs or exchange rates may change before travel; any such change is passed on and informed to you in advance.',
        'Airfare, train fare and visas are not included unless clearly stated.',
      ] },
      { h: 'Hotels, transport and itinerary', list: [
        'If a listed hotel is unavailable, we provide a hotel of the same category.',
        'Check-in and check-out times follow each hotel\'s policy.',
        'Sightseeing may be re-ordered or replaced because of weather, road closures, permits, strikes or monument closures, to keep the tour safe and smooth.',
        'Extra costs caused by events beyond our control – natural events, flight delays, political unrest and similar – are payable by the traveller.',
      ] },
      { h: 'Traveller responsibilities', list: [
        'Carry valid ID, passports, visas and permits as advised. We are not responsible for denied boarding or entry due to missing documents.',
        'Follow the instructions of drivers, tour managers and local authorities, especially in high-altitude and restricted areas.',
        'Any damage to hotel or vehicle property is payable by the traveller.',
      ] },
      { h: 'Payments and cancellation', p: ['Payment and cancellation are governed by our Booking & Cancellation Policy and by the policy shown on each package page.'] },
      { h: 'Contact', p: [contactLine] },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy – Limitless World & Holidays',
    description: 'How Limitless World & Holidays collects, uses and protects the personal details you share through our website enquiry form.',
    sections: [
      { p: [`This policy explains how ${brand.name} & Holidays handles the information you share on ${'www.limitlessworld.in'}.`] },
      { h: 'What we collect', p: ['When you send an enquiry we receive the details you type in the form: your name, email address, phone number, and travel preferences such as destination, dates, number of travellers, hotel category and budget.'] },
      { h: 'How we use it', list: [
        'To reply to your enquiry and send you quotes and itineraries.',
        'To make bookings for you with hotels, transport providers and airlines when you confirm a tour – only the details they need.',
        'We do not sell or rent your personal details to anyone.',
      ] },
      { h: 'How it is sent and stored', p: ['Enquiries are delivered to our email inbox through Web3Forms, a form-to-email service. We keep enquiry emails only as long as needed to serve you and for our business records.'] },
      { h: 'Cookies and tracking', p: ['This website does not use advertising or analytics cookies. It only stores a small note in your browser session so the "Customize your Tour" pop-up is not shown again during the same visit. Fonts are loaded from Google Fonts.'] },
      { h: 'Your choices', p: [`You can ask us to update or delete the details you shared at any time by emailing ${brand.email} or calling ${brand.phone}.`] },
      { h: 'Contact', p: [contactLine] },
    ],
  },
  'booking-cancellation-policy': {
    title: 'Booking & Cancellation Policy',
    seoTitle: 'Booking & Cancellation Policy – Limitless World & Holidays',
    description: 'Payment schedule and cancellation charges for tours booked with Limitless World & Holidays. Package-specific policies apply where listed.',
    sections: [
      { p: ['This is our standard policy. Some packages – especially international tours – have their own payment and cancellation terms, shown on the package page; those apply to that package.'] },
      { h: 'Payment schedule', list: defaultDetails.paymentPolicy },
      { h: 'Cancellation charges', p: [defaultDetails.cancellationIntro], list: defaultDetails.cancellationPolicy },
      { h: 'Other points', list: [
        'Airline, railway, ferry and visa charges are refunded only as per the rules of those providers.',
        'Refunds, where due, are processed to the original payment method after deducting the charges above.',
        'No refund is given for unused services, missed sightseeing or early departure during the tour.',
        'If we have to cancel a tour, you get a full refund of the amount paid to us, or an alternative tour of your choice.',
      ] },
      { h: 'Contact', p: [contactLine] },
    ],
  },
}

export const footerRoutes = {
  Home: '/',
  Profile: '/about',
  'Contact Us': '/#enquiry',
  Terms: '/terms',
  'Privacy Policy': '/privacy-policy',
  "FAQ's": '/faq',
  'Booking & Cancellation Policy': '/booking-cancellation-policy',
}
