export const TOTAL_FRAMES = 300;
export const TOTAL_STAGES = 10;

export function getStageImageUrl(stageIndex: number): string {
  const clamped = Math.max(1, Math.min(TOTAL_STAGES, Math.round(stageIndex)));
  const padded = String(clamped).padStart(2, "0");
  return `/stages/stage-${padded}.jpg`;
}

export function getFrameUrl(frameNumber: number): string {
  const clamped = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(frameNumber)));
  const padded = String(clamped).padStart(3, "0");
  return `/media/sequence/ezgif-frame-${padded}.webp`;
}

export function getMobileFrameUrl(frameNumber: number): string {
  const clamped = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(frameNumber)));
  const padded = String(clamped).padStart(3, "0");
  return `/sequence-mobile/ezgif-frame-${padded}.jpg`;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Forward chronological architectural story (UNCHANGED):
 * Starts at Frame 001 (Exploded Disassembly) and assembles smoothly all the way
 * to Frame 300 (Completed Luxury Living Room).
 */
export function mapProgressToFrame(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));

  if (p <= 0.18) {
    return lerp(1, 45, smoothstep(p / 0.18));
  }
  if (p <= 0.45) {
    return lerp(45, 135, smoothstep((p - 0.18) / 0.27));
  }
  if (p <= 0.72) {
    return lerp(135, 195, smoothstep((p - 0.45) / 0.27));
  }
  if (p <= 0.9) {
    return lerp(195, 230, smoothstep((p - 0.72) / 0.18));
  }
  return lerp(230, 300, smoothstep((p - 0.9) / 0.1));
}

export interface CameraTransform {
  scale: number;
}

export function mapProgressToCamera(_progress?: number): CameraTransform {
  // Keep scale at 1.0 to avoid magnifying 1080p frame compression while filling full landscape
  return { scale: 1.0 };
}

export interface StoryAct {
  id: string;
  index: string;
  label: string;
  range: [number, number];
  scrollTarget: number;
  headline: string;
  copy: string;
  alignment: "left" | "right" | "center";
}

export const STORY_ACTS: StoryAct[] = [
  {
    id: "slide-01",
    index: "01",
    label: "Structural Anatomy",
    range: [0, 0.1],
    scrollTarget: 0.02,
    headline: "Where vision meets reality.",
    copy: "Built on four decades of civil mastery—every steel beam, wall core, and acoustic layer suspended in precision.",
    alignment: "left",
  },
  {
    id: "slide-02",
    index: "02",
    label: "Foundation & Grid",
    range: [0.1, 0.2],
    scrollTarget: 0.15,
    headline: "Engineered from the ground up.",
    copy: "Cantilevered steel joists and precast concrete slabs align cleanly for lasting structural strength.",
    alignment: "left",
  },
  {
    id: "slide-03",
    index: "03",
    label: "Five-Layer Envelope",
    range: [0.2, 0.3],
    scrollTarget: 0.25,
    headline: "Built beyond the surface.",
    copy: "Structural framing, thermal mineral wool, and natural wood cladding lock together into complete harmony.",
    alignment: "left",
  },
  {
    id: "slide-04",
    index: "04",
    label: "Panoramic Glazing",
    range: [0.3, 0.4],
    scrollTarget: 0.35,
    headline: "Light, air, and unbroken views.",
    copy: "Floor-to-ceiling low-iron glass frames invite crisp natural daylight across the entire living volume.",
    alignment: "left",
  },
  {
    id: "slide-05",
    index: "05",
    label: "Timber & Ceiling Craft",
    range: [0.4, 0.5],
    scrollTarget: 0.45,
    headline: "Warmth milled to millimeter tolerance.",
    copy: "Quarter-sawn ceiling planks and vertical wood flutes meet over concealed structural channels.",
    alignment: "left",
  },
  {
    id: "slide-06",
    index: "06",
    label: "Concealed Illumination",
    range: [0.5, 0.6],
    scrollTarget: 0.55,
    headline: "Architecture sculpted by warm light.",
    copy: "Recessed 2700K perimeter cove lighting washes fluted surfaces without a single visible fixture.",
    alignment: "left",
  },
  {
    id: "slide-07",
    index: "07",
    label: "45-Day Interior Execution",
    range: [0.6, 0.7],
    scrollTarget: 0.65,
    headline: "The finished room",
    copy: "Built-in cabinetry, durable finishes, and modular millwork delivered within our typical 45-day timeline.",
    alignment: "left",
  },
  {
    id: "slide-08",
    index: "08",
    label: "Tactile Living Comfort",
    range: [0.7, 0.8],
    scrollTarget: 0.75,
    headline: "Where style meets comfort.",
    copy: "Hand-loomed wool, cream bouclé seating, and seating arranged for conversation.",
    alignment: "left",
  },
  {
    id: "slide-09",
    index: "09",
    label: "Sculptural Centerpiece",
    range: [0.8, 0.9],
    scrollTarget: 0.85,
    headline: "Every detail has a purpose.",
    copy: "Turned solid walnut and handcrafted accents settle cleanly into place around the horizon.",
    alignment: "left",
  },
  {
    id: "slide-10",
    index: "10",
    label: "Complete Furnished Space",
    range: [0.9, 1.0],
    scrollTarget: 0.98,
    headline: "Spaces that inspire everyday living.",
    copy: "End-to-end architecture, construction, and interior design across Andhra Pradesh & Telangana—backed by a 5-year warranty.",
    alignment: "left",
  },
];

export interface AssemblyStageNote {
  range: [number, number];
  title: string;
  detail: string;
}

export const ASSEMBLY_NOTES: AssemblyStageNote[] = [
  {
    range: [0.18, 0.27],
    title: "01 / Foundation & Structural Grid",
    detail: "Site preparation, structural steel framework erection & subfloor alignment",
  },
  {
    range: [0.27, 0.36],
    title: "02 / Envelope & Glazing Integration",
    detail: "Wall structures, acoustic insulation & panoramic framing align",
  },
  {
    range: [0.36, 0.45],
    title: "03 / Electrical, HVAC & Timber Ceiling",
    detail: "Concealed MEP routing, perimeter LED lighting & ceiling finishes engage",
  },
];

export interface ArchitecturalHotspot {
  id: string;
  code: string;
  title: string;
  layer: string;
  spec: string;
  description: string;
  x: number;
  y: number;
}

export const ARCHITECTURAL_HOTSPOTS: ArchitecturalHotspot[] = [
  {
    id: "ceiling-timber",
    code: "CLG-01",
    title: "Architectural Timber Ceiling",
    layer: "Finish Layer, Ceiling Soffit",
    spec: "Custom Wood Panelling, Concealed Joints",
    description:
      "Warm timber ceiling planks installed over concealed framework with clean shadow-gap tolerances.",
    x: 44,
    y: 13.5,
  },
  {
    id: "perimeter-led",
    code: "LGT-02",
    title: "Concealed Perimeter Lighting",
    layer: "Electrical & Illumination",
    spec: "Warm Ambient Cove, Recessed Channels",
    description:
      "Integrated lighting routes planned during MEP execution to wash vertical wall textures without visible fixtures.",
    x: 71,
    y: 16,
  },
  {
    id: "roof-truss",
    code: "STR-03",
    title: "Structural Framework & Insulation",
    layer: "Civil & Roof Grid",
    spec: "Precision Framework, Acoustic Core",
    description:
      "Engineered ceiling support grid paired with thermal and acoustic insulation supervised through every construction phase.",
    x: 34,
    y: 21,
  },
  {
    id: "wall-assembly",
    code: "WLL-04",
    title: "Integrated Wall & Cladding System",
    layer: "Interior & Structural Integration",
    spec: "Structural Framing, Sheathing, Wood Cladding",
    description:
      "Multi-layer wall build-up uniting structural stability with bespoke wood panelling and built-in storage recesses.",
    x: 11,
    y: 47,
  },
  {
    id: "curtain-glazing",
    code: "GLZ-05",
    title: "Panoramic Glazing & Framing",
    layer: "Exterior Aperture",
    spec: "Floor-to-Ceiling Glass, Natural Light",
    description:
      "Full-height glazing units designed to optimize daylight, ventilation, and views of the outdoors.",
    x: 89,
    y: 48,
  },
  {
    id: "oak-flooring",
    code: "FLR-06",
    title: "Precision Timber Flooring",
    layer: "Interior Finish Layer",
    spec: "Durable Plank Finish, Acoustic Underlay",
    description:
      "Smooth, durable wood flooring engineered for daily comfort, acoustic warmth, and visual continuity.",
    x: 50,
    y: 79,
  },
  {
    id: "subfloor-ibeam",
    code: "FND-07",
    title: "Foundation & Structural Beams",
    layer: "Primary Civil Structure",
    spec: "Excavation, Steel Joists, Concrete Slab",
    description:
      "Built-for-excellence foundation and steel beam base overseen by experienced site engineers for lasting stability.",
    x: 50,
    y: 91,
  },
];

export interface MaterialFocusStage {
  range: [number, number];
  code: string;
  title: string;
  origin: string;
  specBadge: string;
  detail: string;
  imageUrl: string;
}

export const MATERIAL_STAGES: MaterialFocusStage[] = [
  {
    range: [0.45, 0.52],
    code: "01. WARRANTY",
    title: "Five-year interior warranty",
    origin: "Mrida Infra Quality Assurance",
    specBadge: "Durable Materials, Precision Workmanship",
    detail:
      "We inspect the materials and fittings used in your interiors.",
    imageUrl: "/media/why-mrida/warranty.webp",
  },
  {
    range: [0.52, 0.59],
    code: "02. TIMELINE",
    title: "45-Day Interior Delivery",
    origin: "Structured Planning & Execution",
    specBadge: "On-Time Project Delivery, Zero Delays",
    detail:
      "Effective project planning, dedicated site supervisors, and streamlined workflows ensure timely handover within agreed budgets.",
    imageUrl: "/media/why-mrida/timeline.webp",
  },
  {
    range: [0.59, 0.66],
    code: "03. TRANSPARENCY",
    title: "Upfront pricing",
    origin: "Honest Cost Estimation & Budgeting",
    specBadge: "No Hidden Costs, Custom Budgets",
    detail:
      "Clear upfront pricing with budget-friendly customization options, smart space planning, and honest communication at every stage.",
    imageUrl: "/media/why-mrida/transparency.webp",
  },
  {
    range: [0.66, 0.72],
    code: "04. EXPERIENCE",
    title: "Layouts for your home",
    origin: "Planning around daily routines",
    specBadge: "Living, Kitchen, Bedroom, Divine",
    detail:
      "We plan each room around the way you cook, work, relax and spend time with family.",
    imageUrl: "/media/why-mrida/experience.webp",
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    id: "exploded",
    name: "01. Structural Anatomy",
    frame: 1,
    elevation: "Concept & Civil Integration",
    summary:
      "Aligns architectural drawings, civil engineering, MEP planning, and interior millwork before execution begins.",
    specs: [
      "Scope: End-to-End Execution",
      "Engineering: Architectural & Civil Planning",
      "Quality: Multi-Phase Supervisor Inspections",
    ],
  },
  {
    id: "shell-mid",
    name: "02. Construction & Envelope",
    frame: 75,
    elevation: "Structural Framework Stage",
    summary:
      "Covers excavation, foundation, structural framework erection, wall assembly, and electrical, plumbing, and HVAC routing.",
    specs: [
      "Builds: Residential, Commercial & Institutional",
      "Envelope: Durable Structural & Wall Integration",
      "Budget: Transparent Upfront Cost Estimation",
    ],
  },
  {
    id: "shell-closed",
    name: "03. Interior Work Plan",
    frame: 135,
    elevation: "45-Day Interior Execution",
    summary:
      "Space planning, custom finishes, wood panelling, modular carpentry, and warm concealed lighting executed on schedule.",
    specs: [
      "Delivery: Typical 45-Day Interior Timeline",
      "Finishes: Sustainable & Durable Materials",
      "Coverage: Across Andhra Pradesh & Telangana",
    ],
  },
  {
    id: "completed",
    name: "04. Final Furnished Handover",
    frame: 300,
    elevation: "Where Vision Meets Reality",
    summary:
      "Complete styling, furniture placement, lighting calibration, and handover backed by Mrida Infra's 5-year warranty.",
    specs: [
      "Warranty: 5 Years Interior Assurance",
      "Approach: Client-Centric Customizations",
      "Team: Vinay Margani & Expert Supervisors",
    ],
  },
];

export const CONSTRUCTION_STAGES_SCHEDULE = [
  {
    code: "STG-01",
    phase: "Feasibility & Site Selection",
    deliverable: "Site evaluation, spatial layout assessment & project roadmap",
    oversight: "Architects & Planners",
    status: "Concept Phase",
  },
  {
    code: "STG-02",
    phase: "Architectural & Engineering Design",
    deliverable: "3D design layout planning, structural drawings & MEP schematics",
    oversight: "Civil & Design Team",
    status: "Design Lock",
  },
  {
    code: "STG-03",
    phase: "Cost Estimation & Approvals",
    deliverable: "Transparent upfront pricing, budgeting & statutory permits",
    oversight: "Project Management",
    status: "Zero Hidden Cost",
  },
  {
    code: "STG-04",
    phase: "Site Prep & Structural Framework",
    deliverable: "Excavation, foundation work & primary structural erection",
    oversight: "Site Supervisors",
    status: "Quality Inspected",
  },
  {
    code: "STG-05",
    phase: "MEP & Interior Work Plan",
    deliverable: "Electrical, plumbing, HVAC, wood cladding, modular units & lighting",
    oversight: "Execution Specialists",
    status: "45-Day Interior",
  },
  {
    code: "STG-06",
    phase: "Finishing & Warranty Handover",
    deliverable: "Final styling, walkthrough inspection & 5-year warranty coverage",
    oversight: "Mrida Infra Leadership",
    status: "On-Time Delivery",
  },
];

export interface PortfolioGalleryImage {
  src: string;
  caption: string;
  alt: string;
}

export interface PortfolioSpace {
  name: string;
  category: string;
  highlight: string;
  timeline: string;
  description: string;
  images: PortfolioGalleryImage[];
}

export const PORTFOLIO_SPACES: PortfolioSpace[] = [
  {
    name: "Living Room Design",
    category: "WHERE STYLE MEETS COMFORT",
    highlight: "Wall Textures, Lighting, Ergonomic Layouts",
    timeline: "Ready to Move",
    description:
      "We plan seating around windows, screens and walkways, then use wall finishes and lighting to bring the room together.",
    images: [
      {
        src: "/media/portfolio/living-01.webp",
        caption: "Fluted Teak & Travertine Lounge",
        alt: "Modern Indian luxury living room with fluted teak wall, travertine TV panel, and curved ivory sofa",
      },
      {
        src: "/media/portfolio/living-02.webp",
        caption: "Double-Height Brass Ring Living Hall",
        alt: "Double-height contemporary villa living lounge with minimalist brass ring chandelier and full-height curtains",
      },
      {
        src: "/media/portfolio/living-03.webp",
        caption: "Minimal Oak Slat & Backlit Console",
        alt: "Minimalist apartment living room with warm oak wall slats, backlit floating console, and boucle armchairs",
      },
      {
        src: "/media/portfolio/living-04.webp",
        caption: "Dark Walnut & Statuario Media Wall",
        alt: "Walnut and Statuario marble media wall living room with smoked glass display cabinet and cognac accent chair",
      },
      {
        src: "/media/portfolio/living-05.webp",
        caption: "Sunlit Arched Timber Family Living",
        alt: "Sunlit open-concept family living room with arched timber partition doorway and terrazzo-inlaid marble floor",
      },
    ],
  },
  {
    name: "Modular Kitchens",
    category: "SMART, STYLISH & EFFICIENT",
    highlight: "Custom Cabinets, Ergonomic Storage, Premium Fittings",
    timeline: "Custom Modular",
    description:
      "We place storage, worktops and appliances around the way you cook, keeping everyday utensils within reach.",
    images: [
      {
        src: "/media/portfolio/kitchen-01.webp",
        caption: "Charcoal Matte & Teak L-Kitchen",
        alt: "L-shaped charcoal matte and warm teak wood modular kitchen with fluted glass backlit cabinets",
      },
      {
        src: "/media/portfolio/kitchen-02.webp",
        caption: "Champagne Handleless Island Kitchen",
        alt: "Luxury island modular kitchen with champagne matte handleless cabinetry and Calacatta quartz waterfall counter",
      },
      {
        src: "/media/portfolio/kitchen-03.webp",
        caption: "Minimalist White & Oak Parallel Kitchen",
        alt: "Minimalist white and natural oak modular parallel kitchen with built-in tall pantry oven tower",
      },
      {
        src: "/media/portfolio/kitchen-04.webp",
        caption: "Sage & Walnut Peninsula Kitchen",
        alt: "Sage green and walnut modular kitchen with brushed brass handles and terrazzo backsplash",
      },
      {
        src: "/media/portfolio/kitchen-05.webp",
        caption: "Walnut & Bronze Glass Villa Kitchen",
        alt: "Walnut and smoked bronze glass villa kitchen with marble island and wine showcase",
      },
    ],
  },
  {
    name: "Bedroom Design",
    category: "YOUR PERSONAL SANCTUARY",
    highlight: "Custom Wardrobes, Cozy Lighting, Calm Palettes",
    timeline: "Bespoke Comfort",
    description:
      "We fit wardrobes around the bed and windows, leaving room to move and adding soft light for reading.",
    images: [
      {
        src: "/media/portfolio/bedroom-01.webp",
        caption: "Fluted Teak Headboard Master Suite",
        alt: "Luxury master bedroom with upholstered headboard framed by vertical fluted teak paneling and cove lighting",
      },
      {
        src: "/media/portfolio/bedroom-02.webp",
        caption: "Tinted Bronze Glass Wardrobe Suite",
        alt: "Contemporary bedroom suite featuring floor-to-ceiling tinted bronze glass wardrobes with internal LED lighting",
      },
      {
        src: "/media/portfolio/bedroom-03.webp",
        caption: "Powder Blue Arch & Bay Window Suite",
        alt: "Modern bedroom with powder blue arched wardrobe doors and cushioned bay window seat",
      },
      {
        src: "/media/portfolio/bedroom-04.webp",
        caption: "Warm Taupe & Glass Bookcase Suite",
        alt: "Mrida Infra custom master bedroom with taupe paneling, backlit ceiling cove, and built-in bookcase",
      },
      {
        src: "/media/portfolio/bedroom-05.webp",
        caption: "Teal Glass & Statuario Bed Wall",
        alt: "Mrida Infra contemporary bedroom featuring Statuario marble headboard wall and teal lacquered glass wardrobes",
      },
    ],
  },
  {
    name: "Dining Spaces",
    category: "WHERE STYLE MEETS TOGETHERNESS",
    highlight: "Open Layouts, Stylish Lighting, Refined Finishes",
    timeline: "Residential & Villa",
    description:
      "We size the table and plan the lighting so there’s space to pull out chairs, serve a meal and welcome guests.",
    images: [
      {
        src: "/media/portfolio/dining-01.webp",
        caption: "Wood-Arch Breakfast Bar & Dining Suite",
        alt: "Mrida Infra open dining space with marble-top four-seater dining table and glowing timber breakfast counter",
      },
      {
        src: "/media/portfolio/dining-02.webp",
        caption: "Teak Jali Partition Dining Alcove",
        alt: "Mrida Infra dining alcove framed by brass-toned jali partition, marble dining table, and gallery wall",
      },
    ],
  },
  {
    name: "Divine Rooms",
    category: "SANCTUARY OF PEACE & SPIRITUALITY",
    highlight: "Wooden Finishes, Intricate Carvings, Soft Glow",
    timeline: "Traditional & Modern",
    description:
      "Carved doors, backlit screens and built-in storage give daily prayer a quiet place in the home.",
    images: [
      {
        src: "/media/portfolio/divine-01.webp",
        caption: "Ashtalakshmi Brass & Fluted Glass Mandir",
        alt: "Mrida Infra custom Ashtalakshmi carved brass door and fluted glass illuminated pooja room",
      },
      {
        src: "/media/portfolio/divine-02.webp",
        caption: "Backlit Jali & Teak Sacred Altar",
        alt: "Mrida Infra sacred pooja room with backlit CNC jali panels, hanging brass bells, and teak storage console",
      },
    ],
  },
  {
    name: "Custom Designs",
    category: "RESIDENTIAL & COMMERCIAL SPACES",
    highlight: "Custom Furniture, Office Interiors, Renovations",
    timeline: "End-to-End",
    description:
      "We design study desks, office interiors and terrace seating to fit the dimensions of your space.",
    images: [
      {
        src: "/media/portfolio/custom-01.webp",
        caption: "Dual Workstations & Glass Library Study",
        alt: "Mrida Infra custom two-seat study desk with backlit upper frosted showcase and bronze glass bookshelves",
      },
      {
        src: "/media/portfolio/custom-02.webp",
        caption: "Terrace Courtyard & Buddha CNC Wall",
        alt: "Mrida Infra custom terrace lounge featuring CNC botanical artwork, vertical planters, and warm timber soffits",
      },
      {
        src: "/media/portfolio/custom-03.webp",
        caption: "Vertical Garden Balcony Retreat",
        alt: "Mrida Infra custom stone-clad balcony with hanging planter shelves and recessed ceiling cove",
      },
      {
        src: "/media/portfolio/custom-04.webp",
        caption: "Arched Teak Foyer & Niche Partition",
        alt: "Mrida Infra completed arched solid teak foyer partition and illuminated display niches",
      },
      {
        src: "/media/portfolio/custom-05.webp",
        caption: "Backlit Floating Study & Showcase",
        alt: "Mrida Infra completed floating study unit with backlit art panel and smoked glass cabinet",
      },
    ],
  },
];

export const BALCONY_SPACE: PortfolioSpace = {
  name: "Balcony",
  category: "OUTDOOR LIVING",
  highlight: "Vertical Gardens, Seating, Terrace Lighting",
  timeline: "Custom Design",
  description:
    "Explore a compact balcony with wall-mounted planters and an open terrace with built-in seating and decorative screens.",
  images: [
    {
      src: "/media/portfolio/custom-03.webp",
      caption: "Vertical Garden Balcony",
      alt: "Balcony with a woven chair, timber flooring and hanging planters on a stone wall",
    },
    {
      src: "/media/portfolio/custom-02.webp",
      caption: "Open Terrace with Decorative Screens",
      alt: "Tiled terrace with planted borders, tree-pattern screens and a timber seating area",
    },
  ],
};

export interface CompleteServiceItem {
  code: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

export const COMPLETE_SERVICES: CompleteServiceItem[] = [
  {
    code: "01",
    title: "Sketching",
    subtitle: "Hand-drawn conceptual perspectives and spatial massing studies.",
    imageUrl: "/media/services/sketching.webp",
  },
  {
    code: "02",
    title: "Architectural Design",
    subtitle: "Timeless residential, villa, and commercial facades built for context.",
    imageUrl: "/media/services/architectural-design.webp",
  },
  {
    code: "03",
    title: "Structural Design",
    subtitle: "Seismic-ready engineering grids, foundations, and multi-level framing.",
    imageUrl: "/media/services/structural-design.webp",
  },
  {
    code: "04",
    title: "Space Planning",
    subtitle: "Ergonomic floor layouts maximizing natural daylight and circulation.",
    imageUrl: "/media/services/space-planning.webp",
  },
  {
    code: "05",
    title: "Construction",
    subtitle: "Supervised civil execution with tested materials and site engineers.",
    imageUrl: "/media/services/construction.webp",
  },
  {
    code: "06",
    title: "Interior Design",
    subtitle: "Bespoke palettes blending honed stone, timber millwork, and cove lighting.",
    imageUrl: "/media/services/interior-design.webp",
  },
  {
    code: "07",
    title: "Furniture",
    subtitle: "Built-in wardrobes, media walls, dining units, and loose seating.",
    imageUrl: "/media/services/furniture.webp",
  },
  {
    code: "08",
    title: "Curtains & Furnishings",
    subtitle: "Made-to-measure curtains, sheers and rugs for rooms of different heights.",
    imageUrl: "/media/services/curtains-furnishings.webp",
  },
];

export const CORE_SERVICES = [
  {
    code: "01",
    title: "End-to-End Solutions",
    tag: "Concept to Completion",
    highlight: "Planning, Integration, Budget Control",
    description:
      "Hassle-free end-to-end execution combining architectural planning, civil engineering, and interior styling under single-point accountability.",
  },
  {
    code: "02",
    title: "Interior Work Plan",
    tag: "Typically 45-Day Delivery",
    highlight: "3D Layout, Materials, Carpentry, Lighting",
    description:
      "Complete assessment, space planning, concept creation, material selection, and supervised execution for homes and offices.",
  },
  {
    code: "03",
    title: "Comprehensive Construction",
    tag: "Residential, Commercial, Institutional",
    highlight: "Land Dev, New Builds, Renovations",
    description:
      "Precision engineering and durable craftsmanship built on 40+ years of construction heritage—from excavation and framing to final handover.",
  },
];

export const MRIDA_COMPANY_METRICS = [
  { label: "Warranty Coverage", value: "5 Years", sub: "Premium interior durability" },
  { label: "Interior Timeline", value: "45 Days", sub: "Typical project delivery" },
  { label: "Construction Legacy", value: "40+ Years", sub: "Founded on Suresh Margani's craft" },
  { label: "Pricing Policy", value: "100% Clear", sub: "Transparent upfront estimates" },
  { label: "Service Footprint", value: "Andhra Pradesh & Telangana", sub: "2 States Covered" },
  { label: "Portfolio Scope", value: "6 Spaces", sub: "Living, Kitchen, Bed, Dining, Divine, Custom" },
  { label: "Core Pillars", value: "End-to-End", sub: "Design, Build & Interiors" },
  { label: "Visualization", value: "300 Frames", sub: "Structural-to-interior reveal" },
];

export const MRIDA_CONTACT = {
  company: "Mrida Infra",
  tagline: "Where Vision Meets Reality!",
  email: "mrida.interiordesigns@gmail.com",
  phones: ["+91 91215 15169", "+91 96529 34569"],
  whatsappNumber: "919121515169",
  address: "VL Puram, Rehmath Nagar Colony, Rajamahendravaram",
  region: "Serving across Andhra Pradesh & Telangana",
  website: "https://mridainfra.com",
  instagram: "https://www.instagram.com/mrida_infra",
  youtube: "https://youtube.com/@mridainfra?si=Vp7u91pvcoTeHiFg",
  facebook: "https://www.facebook.com/MridaInfra",
};

export const WHY_CHOOSE_MRIDA = [
  {
    code: "01",
    title: "5 Years Warranty",
    description:
      "Get premium interior designs built to last—stylish, durable, and customized to perfection for your dream space.",
  },
  {
    code: "02",
    title: "Client-Centric Approach",
    description:
      "We ask how you use each room before we plan its layout, storage and lighting.",
  },
  {
    code: "03",
    title: "High-Quality Designs",
    description:
      "We choose surfaces and fittings for daily use, from kitchen worktops to wardrobe hinges.",
  },
  {
    code: "04",
    title: "Transparent Pricing",
    description:
      "We explain the cost of materials and finishes so you can compare options against your budget.",
  },
  {
    code: "05",
    title: "Across Andhra Pradesh & Telangana",
    description:
      "Reliable architecture, construction, and end-to-end interior execution across Andhra Pradesh and Telangana.",
  },
  {
    code: "06",
    title: "On-Time Project Delivery",
    description:
      "Streamlined planning, clear communication, and dedicated supervision to ensure timely completion—including typical 45-day interiors.",
  },
];

export const OUR_MISSION = [
  {
    code: "01",
    title: "Planning for daily use",
    detail:
      "We plan homes and offices around how people move, work and gather.",
  },
  {
    code: "02",
    title: "Commitment to Quality",
    detail:
      "Our projects uphold the highest standards of craftsmanship, ensuring durability, efficiency, and superior aesthetics.",
  },
  {
    code: "03",
    title: "Client-Centered Approach",
    detail:
      "We focus on exceeding client expectations by tailoring solutions to their unique needs and preferences.",
  },
  {
    code: "04",
    title: "Timely & Budget-Friendly Delivery",
    detail:
      "We ensure that every project is completed within the agreed timeframe and budget without compromising quality.",
  },
  {
    code: "05",
    title: "Precision & Excellence",
    detail:
      "Attention to detail and impeccable execution define our work, guaranteeing outstanding results in every project.",
  },
];

export const OUR_VALUES = [
  {
    code: "01",
    title: "Quality & Excellence",
    detail:
      "We are committed to delivering top-notch construction and interior solutions that stand the test of time.",
  },
  {
    code: "02",
    title: "Timely Execution",
    detail:
      "Our ability to complete projects efficiently within promised timelines sets us apart.",
  },
  {
    code: "03",
    title: "Customer-Centric Approach",
    detail:
      "We use your priorities to guide decisions about layout, materials and cost.",
  },
  {
    code: "04",
    title: "Innovation & Sustainability",
    detail:
      "We incorporate modern design principles and sustainable materials to create environmentally friendly spaces.",
  },
  {
    code: "05",
    title: "Integrity & Transparency",
    detail:
      "Honesty and clear communication form the foundation of our business relationships.",
  },
];

export const CORE_VALUES = OUR_VALUES;

export const SERVICE_FAQS = [
  {
    q: "How long does an interior design project take?",
    a: "The timeline depends on scale and complexity. At Mrida Infra, we typically deliver interior projects within a 45-day timeline, while full-scale commercial or custom builds follow an agreed milestone schedule.",
  },
  {
    q: "What is included in your End-to-End Solutions?",
    a: "We handle everything from concept to completion—feasibility assessment, 3D layout planning, architectural & civil engineering integration, budgeting, material procurement, carpentry, MEP, and final handover.",
  },
  {
    q: "What types of construction projects do you handle?",
    a: "We handle residential, commercial, and institutional construction projects—including land development, new builds, and complete renovations across Andhra Pradesh and Telangana.",
  },
  {
    q: "How do you ensure quality control during execution?",
    a: "We conduct regular on-site inspections, use high-quality tested materials, and assign experienced supervisors to oversee every phase from foundation to interior finishing.",
  },
];

export interface AnalyticsSlice {
  id: string;
  label: string;
  count: number | null;
  color: string;
}

export interface YearAnalyticsSnapshot {
  year: string;
  label: string;
  totalProjects: number | null;
  ongoingProjects: number | null;
  avgTimeline: string;
  slices: AnalyticsSlice[];
}

// Verified Mrida Infra project pipeline & delivery analytics.
export const PROJECT_ANALYTICS_BY_YEAR: YearAnalyticsSnapshot[] = [
  {
    year: "All Projects",
    label: "Project Pipeline",
    totalProjects: 110,
    ongoingProjects: 12,
    avgTimeline: "45 Days",
    slices: [
      {
        id: "completed",
        label: "Completed",
        count: 81,
        color: "hsl(142.1 76.2% 36.3%)",
      },
      {
        id: "ongoing",
        label: "Ongoing",
        count: 12,
        color: "hsl(262.1 83.3% 57.8%)",
      },
      {
        id: "site-visits",
        label: "Site Visits",
        count: 10,
        color: "hsl(47.9 95.8% 53.1%)",
      },
      {
        id: "ready-to-start",
        label: "Ready to Start",
        count: 7,
        color: "hsl(0 0% 45%)",
      },
    ],
  },
];
