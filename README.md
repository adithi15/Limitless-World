# Limitless World – Travel Landing Page

A responsive landing page for **Limitless World Holidays**, built with **React + Vite**.

## Features
- Sticky header with mega dropdown menu (mobile hamburger included)
- Hero section with key stats
- Top Tour Packages & Popular Tours cards
- Enquiry form + auto-opening "Customize your Tour" popup
- Package detail page on every "Book Now" (`/package/<name>`) – gallery, day-wise itinerary, inclusions, policies, hotel & price
- Smooth Framer Motion animations throughout
- Footer with contact info and social links, floating share bar

## Getting Started
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Customize
All content lives in **`src/data.js`**:
- **Brand details** – address, phone, email, social links
- **Packages** – titles, durations, prices
- **Images** – put photos in `public/images/`, then set `image: '/images/your-photo.jpg'`
  (empty images show a grey placeholder)

- **Package detail info** – `defaultDetails` in `src/data.js` (currently Darjeeling & Gangtok sample).
  To give a package its own info, add `details: { description, itinerary, ... }` to that package.

Theme colours are defined at the top of **`src/index.css`** (`:root`).

## Project Structure
```
public/images/     logo & photos
src/components/    page sections (Header, Hero, Footer, ...)
src/pages/         package detail page
src/data.js        all text, prices & image paths
src/index.css      styles & theme colours
```
# Limitless-World
