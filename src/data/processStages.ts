export type StageIconKey =
  | "consultation"
  | "sketching"
  | "planning"
  | "visualization"
  | "materials"
  | "construction"
  | "interiors"
  | "handover";

export interface ProcessStageItem {
  code: string;
  phaseLabel: string;
  shortTitle: string;
  title: string;
  outputLabel: string;
  description: string;
  image: string;
  alt: string;
  iconKey: StageIconKey;
}

/** Shared 8-stage design-to-handover sequence for both /how-it-works and the homepage flowchart. */
export const PROCESS_STAGES: readonly ProcessStageItem[] = [
  {
    code: "01",
    phaseLabel: "Discovery",
    shortTitle: "Consultation",
    title: "Stage 01 — Consultation & Discovery",
    outputLabel: "Scope & Budget Locked",
    description:
      "Understanding your vision, lifestyle, requirements, and budget to establish a strong foundation for your project.",
    image: "/media/how-it-works/stage-01-real.jpg",
    alt: "Architect reviewing floor plans with homeowners in a natural-light design studio",
    iconKey: "consultation",
  },
  {
    code: "02",
    phaseLabel: "Ideation",
    shortTitle: "Concept & Sketching",
    title: "Stage 02 — Concept & Sketching",
    outputLabel: "Hand-Drawn Concepts",
    description:
      "Transforming your ideas into creative sketches and architectural concepts that reflect your aspirations.",
    image: "/media/how-it-works/stage-02-real.jpg",
    alt: "Architect hand-sketching residential facade perspective in ink over tracing paper",
    iconKey: "sketching",
  },
  {
    code: "03",
    phaseLabel: "Engineering",
    shortTitle: "Planning & Layouts",
    title: "Stage 03 — Planning & Engineering",
    outputLabel: "CAD & Structural Drawings",
    description:
      "Developing detailed architectural layouts, structural designs, and intelligent space planning to ensure functionality, stability, and efficiency.",
    image: "/media/how-it-works/stage-03-real.jpg",
    alt: "Two civil engineers inspecting structural CAD blueprints and section drawings",
    iconKey: "planning",
  },
  {
    code: "04",
    phaseLabel: "Preview",
    shortTitle: "3D Visualization",
    title: "Stage 04 — 3D Design & Visualization",
    outputLabel: "Walkthrough Sign-Off",
    description:
      "Bringing your vision to life through realistic 3D visualizations, allowing you to experience your future space before construction begins.",
    image: "/media/how-it-works/stage-04-real.jpg",
    alt: "Designer walking homeowners through a 3D living space visualization on a studio monitor",
    iconKey: "visualization",
  },
  {
    code: "05",
    phaseLabel: "Specification",
    shortTitle: "Material Approval",
    title: "Stage 05 — Material Selection & Approval",
    outputLabel: "Finishes & Estimates Final",
    description:
      "Carefully selecting materials, textures, colours, finishes, and specifications while finalizing project estimates.",
    image: "/media/how-it-works/stage-05-real.jpg",
    alt: "Architect and couple inspecting real marble slabs, fluted wood laminates, and linen swatches",
    iconKey: "materials",
  },
  {
    code: "06",
    phaseLabel: "Build",
    shortTitle: "Site Construction",
    title: "Stage 06 — Construction & Execution",
    outputLabel: "RCC Structure Completed",
    description:
      "Transforming approved designs into reality through coordinated construction, skilled craftsmanship, and attention to quality.",
    image: "/media/how-it-works/stage-06-real.jpg",
    alt: "Civil engineers inspecting South Indian RCC concrete and brickwork residential construction",
    iconKey: "construction",
  },
  {
    code: "07",
    phaseLabel: "Crafting",
    shortTitle: "Interiors & Furnishing",
    title: "Stage 07 — Interiors & Finishing",
    outputLabel: "Millwork & Lighting Ready",
    description:
      "Enhancing every space with thoughtfully designed interiors, custom furniture, lighting, curtains, and premium furnishings.",
    image: "/media/gallery/gallery-01.webp",
    alt: "Real Mrida Infra completed apartment interior featuring custom arched teak partition, backlit marble wall, and ceiling lighting",
    iconKey: "interiors",
  },
  {
    code: "08",
    phaseLabel: "Home Delivered",
    shortTitle: "Family Handover",
    title: "Stage 08 — Final Inspection & Handover",
    outputLabel: "Keys Delivered to Family",
    description:
      "Reviewing every detail to ensure quality and functionality before handing over the keys to your family.",
    image: "/media/how-it-works/stage-08-family.jpg",
    alt: "Happy Indian family receiving keys during final home handover inside their sunlit finished living room",
    iconKey: "handover",
  },
] as const;
