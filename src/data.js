import * as React from 'react';

export var services = {
  'landscape-design': {
    slug: 'landscape-design',
    title: 'Landscape Design',
    category: 'Design & Planning',
    img: '/images/photo-11.jpg',
    summary:
      'Custom landscape design that responds to your site, your home’s architecture, and the way you actually use your yard.',
    intro:
      'A great garden starts with a great plan. We begin every landscape design project with a thorough site visit — we look at sun and shade patterns through the day, how water moves across your property during winter rains, the condition of your soil, and the views from inside your home. From there we develop a planting and layout plan that balances beauty with the practical realities of the Willamette Valley climate.',
    sections: [
      {
        heading: 'What the design includes',
        body: 'Each design package includes a scaled site plan, a planting plan with species and spacing, a materials specification for paths and patios, and a phased installation schedule so you can build the garden over one season or several.',
      },
      {
        heading: 'Planting for every season',
        body: 'We choose plants that perform in our region — evergreen structure for winter, flowering shrubs for spring, perennials for summer, and foliage color for fall. The result is a garden that looks intentional twelve months of the year, not just in June.',
      },
      {
        heading: 'Working with your site',
        body: 'Sloping lots, shaded corners, wet spots, and tight urban yards are opportunities, not problems. We design with the land you already have rather than fighting it.',
      },
    ],
    benefits: [
      'Custom scaled site and planting plans',
      'Species selected for Portland-area microclimates',
      'Phased installation to fit your budget',
      'Year-round interest and structure',
    ],
    process: [
      {
        step: '01',
        title: 'Site visit & consultation',
        body: 'We walk your property, discuss your goals, and record sun, shade, drainage, and soil conditions.',
      },
      {
        step: '02',
        title: 'Concept design',
        body: 'We develop a layout concept showing where paths, patios, planting beds, and key plants will go.',
      },
      {
        step: '03',
        title: 'Planting & materials plan',
        body: 'A detailed planting plan with species, spacing, and a materials specification for hardscape elements.',
      },
      {
        step: '04',
        title: 'Installation',
        body: 'Our crew installs the design on schedule, with weekly check-ins and a final walkthrough.',
      },
    ],
  },
  'lawn-maintenance': {
    slug: 'lawn-maintenance',
    title: 'Lawn Maintenance',
    category: 'Ongoing Care',
    img: '/images/photo-4.jpg',
    summary:
      'Weekly mowing, edging, fertilization, and seasonal care that keeps your lawn healthy and neat all year.',
    intro:
      'A well-kept lawn is the foundation of a great-looking property, but it takes consistency. Our lawn maintenance program handles the weekly work — mowing, edging, trimming, and cleanup — plus the seasonal treatments that keep grass thick and resilient through Portland’s wet winters and dry summers.',
    sections: [
      {
        heading: 'Weekly service',
        body: 'Mowing with sharp blades at the right height, edging along walks and drives, and trimming around beds and fences. We blow off hard surfaces so your property looks finished, not just mowed.',
      },
      {
        heading: 'Fertilization & soil health',
        body: 'We apply a seasonal fertilizer schedule built for our climate, plus lime when soil pH calls for it. Healthy soil means fewer weeds and less need for intervention.',
      },
      {
        heading: 'Seasonal cleanups',
        body: 'Spring dethatching and aeration, fall leaf management, and a winter readiness visit keep your lawn in good shape through every season.',
      },
    ],
    benefits: [
      'Weekly mowing, edging, and trimming',
      'Seasonal fertilization program',
      'Spring and fall cleanups included',
      'Reliable, same-day-week scheduling',
    ],
    process: [
      {
        step: '01',
        title: 'Lawn assessment',
        body: 'We evaluate your grass type, soil, shade, and problem areas before setting a service plan.',
      },
      {
        step: '02',
        title: 'Weekly maintenance',
        body: 'Consistent mowing and edging on a schedule that works for your property.',
      },
      {
        step: '03',
        title: 'Seasonal treatments',
        body: 'Fertilization, aeration, and cleanup visits timed to the season.',
      },
    ],
  },
  'garden-installation': {
    slug: 'garden-installation',
    title: 'Garden Installation',
    category: 'Planting & Beds',
    img: '/images/photo-3.jpg',
    summary:
      'From new planting beds to complete garden builds, we install gardens that establish quickly and mature beautifully.',
    intro:
      'Planting is where design becomes real. We handle everything from soil preparation and amendments to sourcing quality nursery stock and placing each plant where it will thrive. Whether you want a native plant border, a cutting garden, or a full front-yard redo, we install it with care.',
    sections: [
      {
        heading: 'Soil first',
        body: 'We amend and prepare the soil before anything goes in, because a garden is only as good as the ground it grows in.',
      },
      {
        heading: 'Quality stock',
        body: 'We source from trusted regional nurseries and select plants with good structure and healthy root systems.',
      },
      {
        heading: 'Professional placement',
        body: 'Spacing, depth, and orientation all matter. We place each plant so it has room to grow into its intended form.',
      },
    ],
    benefits: [
      'Soil preparation and amendment',
      'Regionally sourced plant material',
      'Mulch and edging included',
      'Planting warrantied for one season',
    ],
    process: [
      {
        step: '01',
        title: 'Design & plant selection',
        body: 'We finalize the plant list and source material from local nurseries.',
      },
      {
        step: '02',
        title: 'Bed preparation',
        body: 'We clear, amend, and prepare the soil before planting begins.',
      },
      {
        step: '03',
        title: 'Planting',
        body: 'Each plant is set at the right depth, spaced correctly, and watered in.',
      },
      {
        step: '04',
        title: 'Mulch & finish',
        body: 'Mulch, edging, and a final walkthrough with care instructions.',
      },
    ],
  },
  'irrigation-systems': {
    slug: 'irrigation-systems',
    title: 'Irrigation Systems',
    category: 'Water Management',
    img: '/images/photo-6.jpg',
    summary:
      'Efficient irrigation design and installation that keeps plants hydrated without wasting water.',
    intro:
      'Portland gets plenty of rain in winter, but summer dry spells can stress new plantings and established gardens alike. We design and install drip irrigation and smart-controller systems that deliver water exactly where it’s needed, on a schedule that adjusts to the weather.',
    sections: [
      {
        heading: 'Drip irrigation',
        body: 'Drip lines deliver water slowly at the root zone, reducing evaporation and keeping foliage dry, which helps prevent disease.',
      },
      {
        heading: 'Smart controllers',
        body: 'Weather-based controllers skip watering after rain and adjust run times through the season, so you’re never watering unnecessarily.',
      },
      {
        heading: 'Winterization',
        body: 'We blow out and winterize your system each fall to protect lines from freezing, and start it back up each spring.',
      },
    ],
    benefits: [
      'Drip and sprinkler system design',
      'Smart weather-based controllers',
      'Fall winterization and spring startup',
      'Water-efficient layouts',
    ],
    process: [
      {
        step: '01',
        title: 'System design',
        body: 'We map your zones, water pressure, and plant water needs.',
      },
      {
        step: '02',
        title: 'Installation',
        body: 'Lines, heads, valves, and controller installed and tested.',
      },
      {
        step: '03',
        title: 'Programming & training',
        body: 'We set the controller and show you how to adjust it.',
      },
    ],
  },
  hardscaping: {
    slug: 'hardscaping',
    title: 'Hardscaping & Patios',
    category: 'Stone & Masonry',
    img: '/images/photo-5.jpg',
    summary:
      'Stone patios, retaining walls, walkways, and outdoor structures built to last through Oregon weather.',
    intro:
      'Hardscape gives your garden its bones. We build patios, walkways, steps, and retaining walls in natural stone and pavers, with proper base preparation and drainage so they don’t shift, settle, or hold water against your home.',
    sections: [
      {
        heading: 'Natural stone & pavers',
        body: 'Flagstone, bluestone, concrete pavers, and more — selected to match your home and landscape style.',
      },
      {
        heading: 'Retaining walls',
        body: 'Structurally sound walls that create level spaces on sloped lots and add visual definition.',
      },
      {
        heading: 'Drainage built in',
        body: 'Every hardscape project includes drainage planning so water moves away from structures and planting beds.',
      },
    ],
    benefits: [
      'Natural stone and paver installation',
      'Retaining walls and steps',
      'Proper base prep and drainage',
      'Built to withstand freeze-thaw cycles',
    ],
    process: [
      {
        step: '01',
        title: 'Design & layout',
        body: 'We lay out the design on site so you can see exactly how it will sit in your yard.',
      },
      {
        step: '02',
        title: 'Excavation & base',
        body: 'Proper excavation and compacted base material for stability.',
      },
      {
        step: '03',
        title: 'Installation',
        body: 'Stone and pavers set, jointed, and finished.',
      },
    ],
  },
  'outdoor-living': {
    slug: 'outdoor-living',
    title: 'Outdoor Living Spaces',
    category: 'Design & Build',
    img: '/images/photo-1.jpg',
    summary:
      'Patios, fire pits, seating walls, and lighting designed for outdoor living through every season.',
    intro:
      'Your yard should be an extension of your home. We design outdoor living spaces — patios sized for dining and lounging, fire pits for cool evenings, seating walls that double as gathering spots, and low-voltage lighting that makes the garden usable after dark.',
    sections: [
      {
        heading: 'Patios & decks',
        body: 'Flat, stable surfaces sized for furniture, dining, and movement.',
      },
      {
        heading: 'Fire & seating',
        body: 'Fire pits, fireplaces, and built-in seating that invite people to stay outside longer.',
      },
      {
        heading: 'Lighting',
        body: 'Low-voltage path and accent lighting for safety and atmosphere after sunset.',
      },
    ],
    benefits: [
      'Custom patio and seating design',
      'Fire pits and fireplaces',
      'Low-voltage landscape lighting',
      'Integrated planting around living areas',
    ],
    process: [
      {
        step: '01',
        title: 'Programming',
        body: 'We discuss how you want to use the space — dining, lounging, entertaining, or all three.',
      },
      {
        step: '02',
        title: 'Design',
        body: 'A layout that positions living areas for sun, shade, views, and privacy.',
      },
      {
        step: '03',
        title: 'Build',
        body: 'Patio, fire feature, seating, and lighting installed together.',
      },
    ],
  },
  'tree-shrub-care': {
    slug: 'tree-shrub-care',
    title: 'Tree & Shrub Care',
    category: 'Plant Health',
    img: '/images/photo-14.jpg',
    summary: 'Pruning, health assessments, and care for trees and shrubs of all sizes.',
    intro:
      'Mature trees and shrubs are the most valuable plants in your landscape, and they benefit from professional attention. We offer structural pruning, deadwood removal, health assessments, and seasonal care to keep your woody plants healthy, safe, and well-formed.',
    sections: [
      {
        heading: 'Structural pruning',
        body: 'Pruning for form, structure, and long-term health rather than just a quick trim.',
      },
      {
        heading: 'Health assessments',
        body: 'We identify disease, pests, and structural issues before they become serious problems.',
      },
      {
        heading: 'Seasonal care',
        body: 'Fertilization, mulching, and watering guidance timed to the season.',
      },
    ],
    benefits: [
      'Structural and aesthetic pruning',
      'Tree and shrub health assessments',
      'Deadwood and hazard removal',
      'Seasonal fertilization and mulching',
    ],
    process: [
      {
        step: '01',
        title: 'Assessment',
        body: 'We inspect each tree and shrub and note structure, health, and concerns.',
      },
      {
        step: '02',
        title: 'Pruning plan',
        body: 'A plan that addresses structure, health, and your goals.',
      },
      {
        step: '03',
        title: 'Pruning & cleanup',
        body: 'Precision pruning with all debris removed.',
      },
    ],
  },
  'seasonal-maintenance': {
    slug: 'seasonal-maintenance',
    title: 'Seasonal Maintenance',
    category: 'Ongoing Care',
    img: '/images/photo-8.jpg',
    summary: 'Year-round care that keeps your landscape looking its best through every season.',
    intro:
      'Gardens change with the seasons, and so does their care. Our seasonal maintenance program covers spring cleanup and pruning, summer irrigation checks and deadheading, fall leaf management and planting, and winter protection — so your landscape always looks intentional, never neglected.',
    sections: [
      {
        heading: 'Spring',
        body: 'Cleanup, pruning, bed edging, mulch, and fertilizer to start the season strong.',
      },
      {
        heading: 'Summer',
        body: 'Irrigation checks, deadheading, and weed control through the dry months.',
      },
      {
        heading: 'Fall',
        body: 'Leaf management, bulb planting, and winter preparation.',
      },
      {
        heading: 'Winter',
        body: 'Dormant pruning, irrigation winterization, and planning for the year ahead.',
      },
    ],
    benefits: [
      'Scheduled seasonal visits',
      'Spring cleanup and fall leaf management',
      'Irrigation checks and winterization',
      'Ongoing plant health monitoring',
    ],
    process: [
      {
        step: '01',
        title: 'Seasonal assessment',
        body: 'We assess what your landscape needs for the coming season.',
      },
      {
        step: '02',
        title: 'Scheduled service',
        body: 'Timely visits for pruning, cleanup, and plant care.',
      },
      {
        step: '03',
        title: 'Report & recommendations',
        body: 'A short summary of what was done and what to watch for next.',
      },
    ],
  },
};

export var navLinks = [
  {
    to: '/',
    label: 'Home',
  },
  {
    to: '/services',
    label: 'Services',
    hasDropdown: !0,
  },
  {
    to: '/work',
    label: 'Our Work',
  },
  {
    to: '/about',
    label: 'About Us',
  },
  {
    to: '/reviews',
    label: 'Client Reviews',
  },
  {
    to: '/areas',
    label: 'Service Areas',
  },
  {
    to: '/contact',
    label: 'Contact',
  },
];

export var Si = [
  {
    label: 'Home',
    to: '/',
  },
  {
    label: 'Services',
    to: '/services',
  },
  {
    label: 'Our Work',
    to: '/work',
  },
  {
    label: 'About Us',
    to: '/about',
  },
  {
    label: 'Service Areas',
    to: '/areas',
  },
  {
    label: 'Contact',
    to: '/contact',
  },
];

export var Ci = [
  {
    label: 'Landscape Design',
    to: '/services/landscape-design',
  },
  {
    label: 'Lawn Maintenance',
    to: '/services/lawn-maintenance',
  },
  {
    label: 'Garden Installation',
    to: '/services/garden-installation',
  },
  {
    label: 'Irrigation Systems',
    to: '/services/irrigation-systems',
  },
  {
    label: 'Hardscaping & Patios',
    to: '/services/hardscaping',
  },
  {
    label: 'Outdoor Living Spaces',
    to: '/services/outdoor-living',
  },
  {
    label: 'Tree & Shrub Care',
    to: '/services/tree-shrub-care',
  },
  {
    label: 'Seasonal Maintenance',
    to: '/services/seasonal-maintenance',
  },
];

export function Ti(e) {
  if (e === void 0)
    throw ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}

export var featuredServices = [
  {
    slug: 'landscape-design',
    title: 'Landscape Design',
    desc: 'Custom planting plans and site design tailored to your property.',
    img: '/images/photo-11.jpg',
  },
  {
    slug: 'lawn-maintenance',
    title: 'Lawn Maintenance',
    desc: 'Weekly mowing, edging, fertilization, and seasonal lawn care.',
    img: '/images/photo-4.jpg',
  },
  {
    slug: 'hardscaping',
    title: 'Hardscaping & Patios',
    desc: 'Stone patios, retaining walls, walkways, and outdoor structures.',
    img: '/images/photo-5.jpg',
  },
];

export var testimonials = [
  {
    name: 'Margaret Ellis',
    place: 'Portland, NW',
    quote:
      'Canopy & Stone turned a forgotten backyard into a garden we use every single day. The planting plan was perfect for our shady lot.',
  },
  {
    name: 'David Chen',
    place: 'Lake Oswego',
    quote:
      'Professional, punctual, and genuinely knowledgeable about plants. Our new patio and paths look like they’ve been there for decades.',
  },
  {
    name: 'Sarah & Tom Riley',
    place: 'Sellwood',
    quote:
      'They listened to what we wanted — low maintenance, lots of color, and space for the kids — and delivered exactly that.',
  },
];

export var projects = [
  {
    id: '1',
    title: 'Shady Backyard Garden',
    location: 'Portland, NW',
    img: '/images/photo-12.jpg',
    desc: 'A full shade planting with hostas, ferns, and Japanese forest grass around a new flagstone path.',
  },
  {
    id: '2',
    title: 'Front Yard Redesign',
    location: 'Sellwood',
    img: '/images/photo-14.jpg',
    desc: 'Drought-tolerant front yard with ornamental grasses, lavender, and a new concrete walkway.',
  },
  {
    id: '3',
    title: 'Stone Patio & Fire Pit',
    location: 'Lake Oswego',
    img: '/images/photo-1.jpg',
    desc: 'Bluestone patio with a built-in fire pit and seating wall for evening gatherings.',
  },
  {
    id: '4',
    title: 'Native Pollinator Garden',
    location: 'Alberta Arts',
    img: '/images/photo-10.jpg',
    desc: 'Native Pacific Northwest plants chosen to attract bees, butterflies, and hummingbirds.',
  },
  {
    id: '5',
    title: 'Sloped Yard Terrace',
    location: 'West Hills',
    img: '/images/photo-11.jpg',
    desc: 'Retaining walls and tiered planting beds that turn a steep slope into usable garden space.',
  },
  {
    id: '6',
    title: 'Modern Courtyard',
    location: 'Pearl District',
    img: '/images/photo-5.jpg',
    desc: 'A compact courtyard with porcelain pavers, a water feature, and architectural planting.',
  },
];

export var bJ = [
  '/images/photo-3.jpg',
  '/images/photo-8.jpg',
  '/images/photo-13.jpg',
  '/images/photo-6.jpg',
  '/images/photo-2.jpg',
  '/images/photo-7.jpg',
];

export var CJ = [
  {
    number: '14+',
    label: 'Years in business',
  },
  {
    number: '280+',
    label: 'Gardens installed',
  },
  {
    number: '4.9',
    label: 'Average client rating',
  },
  {
    number: '100%',
    label: 'Workmanship guaranteed',
  },
];

export var wJ = [
  {
    name: 'Ellis Morgan',
    role: 'Founder & Lead Designer',
    bio: 'Ellis started Canopy & Stone in 2012 after years working in nurseries and landscape crews. She believes a garden should feel like it belongs to the land it sits on.',
  },
  {
    name: 'Jamal Okoro',
    role: 'Head of Installation',
    bio: 'Jamal runs our install teams with a focus on proper base prep, drainage, and craftsmanship that holds up through Oregon winters.',
  },
  {
    name: 'Mira Chen',
    role: 'Plant Specialist',
    bio: 'Mira handles plant selection and sourcing, choosing species that thrive in our climate and look great in every season.',
  },
];

export var EJ = [
  {
    name: 'Margaret Ellis',
    place: 'Portland, NW',
    service: 'Landscape Design',
    quote:
      'Canopy & Stone turned a forgotten backyard into a garden we use every single day. The planting plan was perfect for our shady lot.',
    stars: 5,
  },
  {
    name: 'David Chen',
    place: 'Lake Oswego',
    service: 'Hardscaping & Patios',
    quote:
      'Professional, punctual, and genuinely knowledgeable about plants. Our new patio and paths look like they’ve been there for decades.',
    stars: 5,
  },
  {
    name: 'Sarah & Tom Riley',
    place: 'Sellwood',
    service: 'Full Garden Renovation',
    quote:
      'They listened to what we wanted — low maintenance, lots of color, and space for the kids — and delivered exactly that.',
    stars: 5,
  },
  {
    name: 'Priya Natarajan',
    place: 'Beaverton',
    service: 'Lawn Maintenance',
    quote:
      'Our lawn has never looked better. The crew is reliable, tidy, and they actually show up when they say they will.',
    stars: 5,
  },
  {
    name: 'James Whitfield',
    place: 'Milwaukie',
    service: 'Retaining Walls',
    quote:
      'We had a sloped, unusable yard. They built a terraced garden with stone walls that completely changed how we live outside.',
    stars: 5,
  },
  {
    name: 'Elena Rodriguez',
    place: 'Portland, SE',
    service: 'Landscape Design',
    quote:
      'From the first sketch to the final planting, everything was thoughtful and well communicated. Worth every penny.',
    stars: 5,
  },
  {
    name: 'Mark Johnson',
    place: 'Happy Valley',
    service: 'Hardscaping & Patios',
    quote:
      'The new stone walkway and fire pit area became the centerpiece of our summers. Craftsmanship you can see and feel.',
    stars: 5,
  },
  {
    name: 'Grace Liu',
    place: 'West Linn',
    service: 'Full Garden Renovation',
    quote:
      'They transformed our overgrown lot into a peaceful, colorful garden. The team was respectful of our home and schedule.',
    stars: 5,
  },
  {
    name: 'Robert & Anne Keller',
    place: 'Portland, SW',
    service: 'Lawn Maintenance',
    quote:
      'Ten years with Canopy & Stone and our property has never looked better. They’re simply part of the routine now.',
    stars: 5,
  },
];

export var nY = (e) =>
  (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join('-').toLowerCase();

export function rY(e, t, n = []) {
  if (t == null) throw Error('[lucide]: iconNode is required when icon name is used');
  return {
    name: nY(e),
    size: 24,
    node: t,
    ...(n.length > 0
      ? {
          aliases: n,
        }
      : {}),
  };
}

export var iY = (e) => {
  let t = '',
    n = !1;
  for (let r of e)
    r === '-' || r === '_' || r <= ' '
      ? (n = t.length > 0)
      : (t.length === 0 ? (t += r.toLowerCase()) : (t += n ? r.toUpperCase() : r), (n = !1));
  return t;
};

export var aY = (e) => {
  let t = iY(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};

export var oY = (...e) => {
  let t = new Set();
  for (let n of e) if (typeof n == 'string') for (let e of n.split(/\s+/)) e && t.add(e);
  return [...t].join(' ');
};

export var sY = {
  xmlns: 'http://www.w3.org/2000/svg',
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': 2,
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
};

export function cY(e) {
  return e != null;
}

export function lY(e, t = {}) {
  let n = t.attributeNames ?? {},
    r = (e) => n[e] ?? e,
    i = e.size ?? e.width ?? sY.width,
    a = e.size ?? e.height ?? sY.height,
    o =
      e.aliases?.filter((e) => typeof e == 'string' && e.trim() !== '').map((e) => `lucide-${e}`) ??
      [],
    s = [...(e.name ? [`lucide-${e.name}`] : []), ...o],
    c = t.className?.split(' ').filter(Boolean) ?? [],
    l = t.includeDefaultClasses === !1 ? oY(...c) : oY('lucide', ...s, ...c),
    u = t.strokeWidth ?? sY['stroke-width'];
  if (t.absoluteStrokeWidth) {
    let n =
      (Number(u) * Number(e.size ?? e.width ?? sY.width)) / Number(t.size ?? t.width ?? sY.width);
    Number.isFinite(n) && (u = n);
  }
  return [
    'svg',
    {
      ...Object.entries(sY).reduce((e, [t, n]) => ((e[r(t)] = n), e), {}),
      ...('color' in t &&
        t.color && {
          [r('stroke')]: t.color,
        }),
      ...('size' in t &&
        cY(t.size) && {
          [r('width')]: t.size,
          [r('height')]: t.size,
        }),
      ...('width' in t &&
        cY(t.width) && {
          [r('width')]: t.width,
        }),
      ...('height' in t &&
        cY(t.height) && {
          [r('height')]: t.height,
        }),
      [r('stroke-width')]: u,
      ...(l && {
        [r('class')]: l,
      }),
      [r('viewBox')]: `0 0 ${i} ${a}`,
      ...(t.hasA11yProp === !1
        ? {
            [r('aria-hidden')]: 'true',
          }
        : {}),
      ...('attributes' in t && t.attributes),
    },
    e.node.map((e) => {
      let [n, i, a] = e,
        o = t.nonScalingStroke
          ? {
              [r('vector-effect')]: 'non-scaling-stroke',
              ...i,
            }
          : i;
      return a ? [n, o, a] : [n, o];
    }),
  ];
}

export function uY(e, t = {}) {
  return lY(e, {
    ...t,
    attributeNames: {
      ...t.attributeNames,
      class: 'className',
      'stroke-width': 'strokeWidth',
      'stroke-linecap': 'strokeLinecap',
      'stroke-linejoin': 'strokeLinejoin',
      'vector-effect': 'vectorEffect',
    },
  });
}

export var dY = (e) => {
  if (typeof e != 'object' || !e) return !1;
  for (let t in e)
    if (
      Object.prototype.hasOwnProperty.call(e, t) &&
      (t.startsWith('aria-') || t === 'role' || t === 'title') &&
      e[t] != null
    )
      return !0;
  return !1;
};

export var fY = React.createContext({});

export var pY = () => React.useContext(fY);

export var mY = React.forwardRef(
  (
    {
      color: e,
      size: t,
      width: n,
      height: r,
      strokeWidth: i,
      absoluteStrokeWidth: a,
      nonScalingStroke: o,
      className: s = '',
      children: c,
      iconNode: l = [],
      icon: u = {
        node: l,
        aliases: [],
        size: 24,
      },
      ...d
    },
    f,
  ) => {
    let {
        size: p = 24,
        strokeWidth: m = 2,
        absoluteStrokeWidth: h = !1,
        nonScalingStroke: g = !1,
        color: _ = 'currentColor',
        className: v = '',
      } = pY() ?? {},
      b = dY(d),
      [x, S, C = []] = uY(u, {
        color: e ?? _,
        width: n ?? t ?? p,
        height: r ?? t ?? p,
        strokeWidth: i ?? m,
        absoluteStrokeWidth: a ?? h,
        nonScalingStroke: o ?? g,
        className: oY(v, s),
        hasA11yProp: b,
        attributes: d,
      });
    return React.createElement(
      x,
      {
        ref: f,
        ...S,
      },
      [...C.map(([e, t]) => React.createElement(e, t)), ...(Array.isArray(c) ? c : [c])],
    );
  },
);

export function hY(e, t = [], n = []) {
  let r = typeof e == 'string' ? rY(e, t, n) : e,
    i = React.forwardRef(({ className: e, ...t }, n) =>
      React.createElement(mY, {
        ref: n,
        icon: r,
        className: e,
        ...t,
      }),
    );
  return (r.name && (i.displayName = aY(r.name)), i);
}

export var gY = {
  name: 'check',
  size: 24,
  node: [
    [
      'path',
      {
        d: 'M20 6 9 17l-5-5',
        key: '1gmf2c',
      },
    ],
  ],
};

export var _Y = hY(gY);

export var vY = {
  name: 'clock',
  size: 24,
  node: [
    [
      'circle',
      {
        cx: '12',
        cy: '12',
        r: '10',
        key: '1mglay',
      },
    ],
    [
      'path',
      {
        d: 'M12 6v6l4 2',
        key: 'mmk7yg',
      },
    ],
  ],
};

export var yY = hY(vY);

export var bY = {
  name: 'mail',
  size: 24,
  node: [
    [
      'path',
      {
        d: 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7',
        key: '132q7q',
      },
    ],
    [
      'rect',
      {
        x: '2',
        y: '4',
        width: '20',
        height: '16',
        rx: '2',
        key: 'izxlao',
      },
    ],
  ],
};

export var xY = hY(bY);

export var SY = {
  name: 'map-pin',
  size: 24,
  node: [
    [
      'path',
      {
        d: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
        key: '1r0f0z',
      },
    ],
    [
      'circle',
      {
        cx: '12',
        cy: '10',
        r: '3',
        key: 'ilqhr7',
      },
    ],
  ],
};

export var CY = hY(SY);

export var wY = {
  name: 'phone',
  size: 24,
  node: [
    [
      'path',
      {
        d: 'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
        key: '9njp5v',
      },
    ],
  ],
};

export var TY = hY(wY);

export var EY = [
  'Landscape design',
  'Lawn maintenance',
  'Garden installation',
  'Irrigation systems',
  'Hardscaping',
  'Outdoor living spaces',
  'Tree & shrub care',
  'Seasonal maintenance',
  'Not sure yet',
];
