import { Service, Review, GalleryItem } from '../types';

export const initialServices: Service[] = [
  {
    id: 1,
    slug: 'furniture-removal',
    name: 'Furniture Removal',
    short_description: 'Couches, sectionals, mattresses, dining sets, and dressers hauled out without scratching walls.',
    description: 'Getting old furniture out of a Houston house isn’t easy. Tight stairwells, narrow entryways, and two-ton sleeper sofas. Our crew handles the disassembly, navigation, and heavy carry. If the pieces are in usable condition, we direct them to local Houston donation centers first before anything sees a transfer station.',
    image: '/images/service-furniture.jpg',
    items_accepted: [
      'Couches, sofas, recliners, sectionals',
      'Dining tables, chairs, hutches',
      'Bed frames, headboards, mattresses & box springs',
      'Desks, dressers, bookcases, armoires',
      'Outdoor and patio furniture'
    ],
    faqs: [
      {
        q: 'Do you take mattresses?',
        a: 'Yes. We take mattresses and box springs of all sizes in any condition.'
      },
      {
        q: 'Do I need to carry it to the curb?',
        a: 'No. We do full inside pickup. Leave it right in the bedroom, upstairs, or living room.'
      },
      {
        q: 'What happens to good furniture?',
        a: 'Usable items are routed to local Houston donation partners to keep them out of landfills.'
      }
    ],
    featured: true
  },
  {
    id: 2,
    slug: 'appliance-removal',
    name: 'Appliance Removal',
    short_description: 'Refrigerators, washers, dryers, stoves, and water heaters disconnected and hauled.',
    description: 'Old appliances are heavy, awkward, and cannot go in regular curbside trash. We pull refrigerators, freezers, washing machines, dryers, and water heaters out of homes, garages, and commercial kitchens safely. Metals and refrigerants are processed according to EPA environmental guidelines.',
    image: '/images/service-appliance.jpg',
    items_accepted: [
      'Refrigerators & freezers',
      'Washing machines & dryers',
      'Stoves, ovens & microwaves',
      'Water heaters & boilers',
      'Dishwashers & trash compactors'
    ],
    faqs: [
      {
        q: 'Do you disconnect water lines?',
        a: 'We can disconnect standard water lines on washers and refrigerators.'
      },
      {
        q: 'How do you dispose of refrigerators?',
        a: 'Refrigerants (Freon) are properly reclaimed by certified handlers and metal is sent to licensed recyclers.'
      }
    ],
    featured: true
  },
  {
    id: 3,
    slug: 'construction-debris',
    name: 'Construction Debris',
    short_description: 'Drywall, tile, lumber, framing scraps, roofing shingles, and remodel tear-outs.',
    description: 'Contractors and DIYers: stop letting debris sit on site. We load sheetrock, lumber, tile, fixtures, concrete chunks, and packaging directly from your work area so your job site stays clean, safe, and on schedule.',
    image: '/images/service-construction.jpg',
    items_accepted: [
      'Drywall / Sheetrock scrap',
      'Lumber, framing studs, plywood',
      'Tile, flooring, carpet tear-outs',
      'Roofing materials & shingles',
      'Bathroom & kitchen demo fixtures'
    ],
    faqs: [
      {
        q: 'Do you do recurring job site cleanups?',
        a: 'Yes. We schedule recurring sweep-and-haul visits during active commercial or residential renovations.'
      },
      {
        q: 'Do you take heavy tile and drywall?',
        a: 'Yes, loaded directly onto our trucks and priced fairly by volume.'
      }
    ],
    featured: true
  },
  {
    id: 4,
    slug: 'garage-attic-cleanouts',
    name: 'Garage Cleanouts',
    short_description: 'Total space resets. We clear accumulated boxes, tools, old gear, and clutter.',
    description: 'Take back your garage so your car actually fits inside. Whether it’s 10 years of accumulated boxes, old sporting goods, broken tools, or attic overflow, we pull it all out, sort donation from trash, and sweep up the floor when we finish.',
    image: '/images/service-garage.jpg',
    items_accepted: [
      'Storage totes & cardboard boxes',
      'Old power tools & hardware',
      'Sporting goods, bicycles, gym equipment',
      'Seasonal decor & luggage',
      'Old electronics & e-waste'
    ],
    faqs: [
      {
        q: 'Do I need to box everything beforehand?',
        a: 'Not necessary. We can bag, box, and carry loose items directly on site.'
      },
      {
        q: 'Do you clean the floor after hauling?',
        a: 'Always. We broom-sweep the entire garage floor before we drive off.'
      }
    ],
    featured: true
  },
  {
    id: 5,
    slug: 'estate-cleanouts',
    name: 'Estate Cleanouts',
    short_description: 'Respectful, thorough property clearances for estates, foreclosures, and relocations.',
    description: 'Handling an estate or downsizing a family home can be overwhelming. We work with families, executors, and realtors with patience and respect. We sort out donation candidates, handle the full property sweep, and provide transparent volume billing.',
    image: '/images/service-estate.jpg',
    items_accepted: [
      'Full-house contents',
      'Antiques, books, kitchenware',
      'Clothing, linens, personal property clearance',
      'Shed, basement, and attic clearing',
      'Yard and patio clearing'
    ],
    faqs: [
      {
        q: 'Can you coordinate with out-of-town executors or realtors?',
        a: 'Yes. We provide photo updates, video walkthroughs, and secure electronic invoicing.'
      },
      {
        q: 'Do you set aside personal items?',
        a: 'If we encounter family photos, vital documents, or heirlooms, we carefully set them aside for you.'
      }
    ],
    featured: true
  },
  {
    id: 6,
    slug: 'commercial-junk-removal',
    name: 'Commercial Removal',
    short_description: 'Office cleanouts, retail fixture removals, warehouse clearances, and property management turnovers.',
    description: 'From cubicle teardowns to warehouse pallet cleanouts and retail tenant exits, we help Houston businesses and property managers clear space fast without disrupting tenant operations. Flexible evening and weekend hours available.',
    image: '/images/service-commercial.jpg',
    items_accepted: [
      'Office desks, cubicles, ergonomic chairs',
      'E-waste, monitors, computers, printers',
      'Retail fixtures, displays, shelving',
      'Warehouse pallets, racking, crates',
      'Apartment turnover bulk trash'
    ],
    faqs: [
      {
        q: 'Can you work outside of business hours?',
        a: 'Yes. We offer early morning, evening, and weekend windows for commercial clients.'
      },
      {
        q: 'Do you provide COI (Certificate of Insurance)?',
        a: 'Yes. We are fully insured and can issue COIs naming your property manager or building owner.'
      }
    ],
    featured: true
  },
  {
    id: 7,
    slug: 'yard-debris-removal',
    name: 'Yard Debris Removal',
    short_description: 'Branches, storm debris, fallen limbs, overgrown brush, and landscaping tear-outs.',
    description: 'Houston storms and heavy growth take a toll on properties. We haul tree limbs, bush clippings, bagged leaves, old fencing, deck wood, and yard waste directly to organic recycling centers whenever possible.',
    image: '/images/service-yard.jpg',
    items_accepted: [
      'Tree branches and limbs',
      'Shrub clippings & brush',
      'Old fencing & deck boards',
      'Bagged yard waste',
      'Damaged outdoor structures'
    ],
    faqs: [
      {
        q: 'Do you haul storm or hurricane debris?',
        a: 'Yes. We respond quickly after storms and severe weather events in Greater Houston.'
      }
    ],
    featured: false
  }
];

export const initialReviews: Review[] = [
  {
    id: 1,
    customer_name: 'Marcus Vance',
    rating: 5,
    location: 'Houston, TX (The Heights)',
    service: 'Garage Cleanout',
    comment: 'These guys cleared out 8 years of junk in our Heights garage in under 45 minutes. Upfront pricing, no bait-and-switch. Swept the whole floor before leaving. 10/10.',
    created_at: '2026-06-12'
  },
  {
    id: 2,
    customer_name: 'Elena Rostova',
    rating: 5,
    location: 'Katy, TX',
    service: 'Furniture Removal',
    comment: 'Called at 9am, crew was at my door in Katy by 1pm. Carried a massive 3-piece sectional down a spiral staircase without touching a wall. Fast, professional, super polite.',
    created_at: '2026-06-28'
  },
  {
    id: 3,
    customer_name: 'David Sterling',
    rating: 5,
    location: 'Sugar Land, TX',
    service: 'Construction Debris',
    comment: 'Had a pile of drywall and old kitchen cabinets sitting after a remodel. AK Trash Trackers gave a flat quote on the spot and loaded the entire truck in no time.',
    created_at: '2026-07-04'
  },
  {
    id: 4,
    customer_name: 'Sarah Jenkins',
    rating: 5,
    location: 'The Woodlands, TX',
    service: 'Estate Cleanout',
    comment: 'Handled an emotional estate cleanout with immense care and patience. They donated what they could and kept us updated the whole time. Couldn’t recommend more.',
    created_at: '2026-07-19'
  },
  {
    id: 5,
    customer_name: 'Carlos Mendez',
    rating: 5,
    location: 'Cypress, TX',
    service: 'Appliance Removal',
    comment: 'Removed two huge commercial freezers and a washer. Price was exactly what was quoted over the phone. Real workhorses.',
    created_at: '2026-07-29'
  },
  {
    id: 6,
    customer_name: 'Brian K.',
    rating: 4,
    location: 'Memorial, Houston',
    service: 'Commercial Removal',
    comment: 'Helped us decommission an office space on short notice. On time, proper paperwork, clean truck.',
    created_at: '2026-08-02'
  }
];

export const initialGallery: GalleryItem[] = [
  { id: 1, title: 'Garage Overhaul Cleanout', category: 'Cleanout', image: '/images/gallery-1.jpg' },
  { id: 2, title: 'Full House Estate Clearance', category: 'Residential', image: '/images/gallery-2.jpg' },
  { id: 3, title: 'Commercial Office Space Reset', category: 'Commercial', image: '/images/gallery-3.jpg' },
  { id: 4, title: 'Heavy Furniture Disassembly & Haul', category: 'Residential', image: '/images/gallery-4.jpg' },
  { id: 5, title: 'Post-Remodel Sheetrock & Tile', category: 'Construction', image: '/images/gallery-5.jpg' },
  { id: 6, title: 'Appliance Recycling Pickup', category: 'Residential', image: '/images/gallery-6.jpg' },
  { id: 7, title: 'Storm Yard Debris Clearance', category: 'Yard', image: '/images/gallery-7.jpg' },
  { id: 8, title: 'Bulk Warehouse Pallet Removal', category: 'Commercial', image: '/images/gallery-8.jpg' }
];

export const serviceAreas = [
  'Houston',
  'Katy',
  'Sugar Land',
  'The Woodlands',
  'Cypress',
  'Spring',
  'Pearland',
  'Pasadena',
  'Bellaire',
  'Memorial',
  'Humble',
  'Friendswood',
  'Missouri City',
  'Richmond',
  'Tomball',
  'Atascocita'
];
