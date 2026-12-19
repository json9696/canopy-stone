export interface Service {
  slug: string
  title: string
  category: string
  img: string
  summary: string
  intro: string
  sections: ServiceSection[]
  benefits: string[]
  process: ServiceProcess[]
}

export interface ServiceSection {
  heading: string
  body: string
}

export interface ServiceProcess {
  step: string
  title: string
  body: string
}

export const services: Record<string, Service> = {
  'landscape-design': {
    slug: 'landscape-design',
    title: 'Landscape Design',
    category: 'Design & Planning',
    img: '/images/services-design.jpg',
    summary:
      'Custom landscape design that responds to your site, your home’s architecture, and the way you actually use your yard.',
    intro:
      'A great garden starts with a great plan. We begin every landscape design project with a thorough site visit — we look at sun and shade patterns through the day, how water moves across your property during winter rains, the condition of your soil, and the views from inside your home. From there we develop a planting and layout plan that balances beauty with the practical realities of the Willamette Valley climate.',
    sections: [
      {
        heading: 'What the design includes',
        body:
          'Each design package includes a scaled site plan, a planting plan with species and spacing, a materials specification for paths and patios, and a phased installation schedule so you can build the garden over one season or several.',
      },
      {
        heading: 'Planting for every season',
        body:
          'We choose plants that perform in our region — evergreen structure for winter, flowering shrubs for spring, perennials for summer, and foliage color for fall. The result is a garden that looks intentional twelve months of the year, not just in June.',
      },
      {
        heading: 'Working with your site',
        body:
          'Sloping lots, shaded corners, wet spots, and tight urban yards are opportunities, not problems. We design with the land you already have rather than fighting it.',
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
    img: '/images/services-lawn.jpg',
    summary:
      'Weekly mowing, edging, fertilization, and seasonal care that keeps your lawn healthy and neat all year.',
    intro:
      'A well-kept lawn is the foundation of a great-looking property, but it takes consistency. Our lawn maintenance program handles the weekly work — mowing, edging, trimming, and cleanup — plus the seasonal treatments that keep grass thick and resilient through Portland’s wet winters and dry summers.',
    sections: [
      {
        heading: 'Weekly service',
        body:
          'Mowing with sharp blades at the right height, edging along walks and drives, and trimming around beds and fences. We blow off hard surfaces so your property looks finished, not just mowed.',
      },
      {
        heading: 'Fertilization & soil health',
        body:
          'We apply a seasonal fertilizer schedule built for our climate, plus lime when soil pH calls for it. Healthy soil means fewer weeds and less need for intervention.',
      },
      {
        heading: 'Seasonal cleanups',
        body:
          'Spring dethatching and aeration, fall leaf management, and a winter readiness visit keep your lawn in good shape through every season.',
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
    img: '/images/gallery-1.jpg',
    summary:
      'From new planting beds to complete garden builds, we install gardens that establish quickly and mature beautifully.',
    intro:
      'Planting is where design becomes real. We handle everything from soil preparation and amendments to sourcing quality nursery stock and placing each plant where it will thrive. Whether you want a native plant border, a cutting garden, or a full front-yard redo, we install it with care.',
    sections: [
      {
        heading: 'Soil first',
        body:
          'We amend and prepare the soil before anything goes in, because a garden is only as good as the ground it grows in.',
      },
      {
        heading: 'Quality stock',
        body:
          'We source from trusted regional nurseries and select plants with good structure and healthy root systems.',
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
    img: '/images/about.jpg',
    summary:
      'Efficient irrigation design and installation that keeps plants hydrated without wasting water.',
    intro:
      'Portland gets plenty of rain in winter, but summer dry spells can stress new plantings and established gardens alike. We design and install drip irrigation and smart-controller systems that deliver water exactly where it’s needed, on a schedule that adjusts to the weather.',
    sections: [
      {
        heading: 'Drip irrigation',
        body:
          'Drip lines deliver water slowly at the root zone, reducing evaporation and keeping foliage dry, which helps prevent disease.',
      },
      {
        heading: 'Smart controllers',
        body:
          'Weather-based controllers skip watering after rain and adjust run times through the season, so you’re never watering unnecessarily.',
      },
      {
        heading: 'Winterization',
        body:
          'We blow out and winterize your system each fall to protect lines from freezing, and start it back up each spring.',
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
    img: '/images/services-hardscape.jpg',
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
    img: '/images/gallery-1.jpg',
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
    img: '/images/about.jpg',
    summary:
      'Pruning, health assessments, and care for trees and shrubs of all sizes.',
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
    img: '/images/gallery-1.jpg',
    summary:
      'Year-round care that keeps your landscape looking its best through every season.',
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
}
