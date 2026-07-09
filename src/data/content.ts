export interface CompanyInfo {
  name: string;
  tagline: string;
  subTagline: string;
  founded: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  socials: { platform: string; url: string }[];
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  technicalLabel: string;
  specs: string[];
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  category: "Commercial" | "Residential" | "Infrastructure" | "Interior";
  description: string;
  location: string;
  image: string;
  stats: {
    area: string;
    cost: string;
    duration: string;
    concreteVolume?: string;
    steelGrade?: string;
  };
  details: string[];
  architect: string;
}

export interface JourneyStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  parameters: { label: string; value: string }[];
  status: "completed" | "active" | "planned";
  draftingLines: { x1: number; y1: number; x2: number; y2: number }[];
}

export interface Statistic {
  id: string;
  value: number;
  suffix: string;
  label: string;
  technicalLabel: string;
  scaleType: "ruler" | "caliper" | "angle" | "depth";
  unit: string;
}

export interface Material {
  id: string;
  name: string;
  grade: string;
  strength: string;
  description: string;
  highlights: string[];
  icon: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
  project: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  specialization: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "Engineering" | "Process" | "Finance" | "Quality";
}

export const companyInfo: CompanyInfo = {
  name: "#demositefromunistrix",
  tagline: "Engineering Tomorrow, Building Forever.",
  subTagline: "High-performance architectural engineering, industrial infrastructure, and ultra-premium residential legacy projects built for generations.",
  founded: "1994",
  description: "#demositefromunistrix is a leading global construction firm specializing in high-complexity infrastructure, commercial skyscrapers, and luxury estates. Rooted in engineering precision and modern technological craftsmanship, we turn visionary designs into structurally indestructible physical landmarks.",
  phone: "+1 (800) 555-0190",
  email: "contact@unistrix.com",
  address: "940 Steelworks Boulevard, Level 40, Metropolis, NY 10018",
  socials: [
    { platform: "LinkedIn", url: "#" },
    { platform: "Instagram", url: "#" },
    { platform: "YouTube", url: "#" }
  ]
};

export const navigation: NavigationItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Engineering", href: "#engineering" },
  { label: "Construction Journey", href: "#journey" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Materials", href: "#materials" },
  { label: "QA & Specs", href: "#qa" },
  { label: "Contact", href: "#contact" }
];

export const clientSegments = [
  {
    title: "Property Developers",
    desc: "Turnkey structural delivery and high-efficiency core structures engineered to scale.",
    metrics: "BIM Level 3 integration | Accelerated structural timelines"
  },
  {
    title: "Architects & Designers",
    desc: "Structural realization of complex geometry. We build what others declare physically impossible.",
    metrics: "Parametric structural optimization | Cantilever experts"
  },
  {
    title: "Luxury Home Buyers",
    desc: "Bespoke residential estates designed for legacy, featuring high-spec industrial materials and architectural concrete.",
    metrics: "Centennial lifespan guarantee | Custom concrete finishing"
  },
  {
    title: "Infrastructure & Government",
    desc: "Bridges, tunnels, transit hubs, and commercial centers built to withstand seismic and environmental forces.",
    metrics: "AASHTO & IBC compliance | Max resilience rating"
  }
];

export const services: Service[] = [
  {
    id: "structural-engineering",
    title: "Structural Engineering",
    description: "Utilizing advanced finite element analysis (FEA) and parametric structural modeling to engineer earthquake-resilient structures and complex cantilevers.",
    technicalLabel: "FEA.RESILIENCE_01",
    specs: ["Seismic dampers integration", "High-stress cantilever physics", "Wind tunnel load simulation"],
    icon: "Ruler"
  },
  {
    id: "architectural-concrete",
    title: "Bespoke Architecture & Concrete",
    description: "Specialized in exposed structural architectural concrete. Smooth surfaces, sharp edges, and textured finishes that stand as raw architectural art.",
    technicalLabel: "CONCRETE.FINISH_C50",
    specs: ["Exposed aggregate finish", "Formwork joint planning", "Self-consolidating high-flow concrete"],
    icon: "Layers"
  },
  {
    id: "bim-management",
    title: "Digital BIM & Digital Twins",
    description: "Every building starts as an extremely detailed 4D BIM digital model. We map piping, ventilation, electrical, and structural forces to 1mm precision before ground break.",
    technicalLabel: "BIM.DIGITAL_TWIN_4D",
    specs: ["Clash detection automation", "4D schedule sequencing", "As-built digital handovers"],
    icon: "Cpu"
  },
  {
    id: "infrastructure-delivery",
    title: "Heavy Infrastructure",
    description: "Engineering massive scale works like cable-stayed bridges, heavy industrial facilities, and tunnels with structural integrity built to cross centuries.",
    technicalLabel: "INFRA.SCALE_HEAVY",
    specs: ["High-tensile steel cabling", "Post-tensioned concrete decks", "Dynamic loading diagnostics"],
    icon: "Bridge"
  }
];

export const projects: Project[] = [
  {
    id: "unistrix-tower",
    title: "The Unistrix Tower",
    category: "Commercial",
    description: "An iconic 72-story skyscraper characterized by its external diagrid structural steel skeleton and aerodynamic profile designed to mitigate high-altitude wind shear.",
    location: "Metropolis City Centre",
    image: "/images/skyscraper.png",
    stats: {
      area: "145,000 sq m",
      cost: "$650M USD",
      duration: "42 Months",
      concreteVolume: "85,000 cu m",
      steelGrade: "A992 Dual-grade Structural Steel"
    },
    details: [
      "Diagrid structural frame reduces steel requirements by 20% while maximizing interior space.",
      "Dual-tuned liquid column dampers installed on Level 70 to mitigate seismic oscillations.",
      "Awarded Platinum LEED standard for energy capture and sustainable material optimization."
    ],
    architect: "Vanguard Studio Associates"
  },
  {
    id: "concrete-estate",
    title: "Vantage Point Residence",
    category: "Residential",
    description: "A luxury estate built on a sheer cliffside overlooking the ocean, featuring massive cantilevered rooms suspended in mid-air over a structural concrete core.",
    location: "Pacific Coast Highlands",
    image: "/images/residence.png",
    stats: {
      area: "1,200 sq m",
      cost: "$18.5M USD",
      duration: "18 Months",
      concreteVolume: "3,400 cu m",
      steelGrade: "Galvanized High-Tensile Rebar"
    },
    details: [
      "Cantilevered pool structure projects 9 meters outward over the cliff face without external support pillars.",
      "Custom carbon fiber reinforced polymer (CFRP) structural joints tie residential modules directly into bedrock.",
      "Exposed architectural concrete treated with hydrophobic nano-sealants to resist marine salt erosion."
    ],
    architect: "Studio Aethelgard"
  },
  {
    id: "strata-bridge",
    title: "The Strata Crossing",
    category: "Infrastructure",
    description: "A 1.8-kilometer cable-stayed bridge spanning a deep mountain gorge. The design features a single massive central pylon and high-tensile steel cables.",
    location: "Gorge Highway Sector 4",
    image: "/images/bridge.png",
    stats: {
      area: "1.8 km Span",
      cost: "$380M USD",
      duration: "36 Months",
      concreteVolume: "120,000 cu m",
      steelGrade: "Grade 270 High-Tensile Steel Cables"
    },
    details: [
      "Central pylon stands 240 meters high, built using custom climbing formwork and C60 concrete.",
      "Designed to withstand Richter Scale 8.5 earthquakes and wind speeds up to 250 km/h.",
      "Fitted with real-time fiber-optic strain gauges to monitor tension deviations across every single cable."
    ],
    architect: "Metropolitan Transit Works"
  },
  {
    id: "apex-office",
    title: "Nexus Innovation Center",
    category: "Interior",
    description: "The interior overhaul of a major technology headquarters, highlighting structural steel trusses, polished concrete floors, and raw timber acoustics.",
    location: "Silicon Yards District",
    image: "/images/interior.png",
    stats: {
      area: "8,500 sq m",
      cost: "$28M USD",
      duration: "9 Months",
      concreteVolume: "800 cu m (screed)",
      steelGrade: "Recycled Hot-Rolled Steel Elements"
    },
    details: [
      "Open three-story atrium features suspended structural steel spiral staircase hanging from roof joists.",
      "Floor plates engineered with specialized acoustic decoupling rubber layers to absorb structural sound.",
      "Integrated smart lighting system that automatically shifts spectrum based on diurnal rhythm."
    ],
    architect: "Morphosis Space Consultants"
  }
];

export const journeySteps: JourneyStep[] = [
  {
    stepNumber: "01",
    title: "Land Survey & Subsoil Diagnostics",
    subtitle: "PHASE: GEOTECHNICAL ANALYSIS",
    description: "Precision starts below the surface. We conduct deep-bore subsoil core sampling, seismic refraction mapping, and drone-guided 3D LIDAR scans to create a perfect digital mesh of the terrain.",
    parameters: [
      { label: "Borehole Depth", value: "45m - 90m" },
      { label: "LIDAR Resolution", value: "±1.5mm" },
      { label: "Soil Bearing Capacity", value: "450 kPa" }
    ],
    status: "completed",
    draftingLines: [
      { x1: 10, y1: 90, x2: 90, y2: 90 },
      { x1: 20, y1: 90, x2: 20, y2: 70 },
      { x1: 50, y1: 90, x2: 50, y2: 80 },
      { x1: 80, y1: 90, x2: 80, y2: 60 }
    ]
  },
  {
    stepNumber: "02",
    title: "Parametric Design & BIM Blueprinting",
    subtitle: "PHASE: STRUCTURAL MODELING",
    description: "We develop a complete 3D digital blueprint using parametric design algorithms. Every structural element is simulated, optimizing force vectors and eliminating clashes in real time.",
    parameters: [
      { label: "BIM Level", value: "Level 3 (Cloud)" },
      { label: "Clash Conflicts", value: "0 Detected" },
      { label: "Parameter Variables", value: "14,200 Nodes" }
    ],
    status: "completed",
    draftingLines: [
      { x1: 10, y1: 80, x2: 90, y2: 80 },
      { x1: 10, y1: 20, x2: 90, y2: 20 },
      { x1: 10, y1: 80, x2: 10, y2: 20 },
      { x1: 90, y1: 80, x2: 90, y2: 20 },
      { x1: 10, y1: 20, x2: 50, y2: 50 },
      { x1: 90, y1: 20, x2: 50, y2: 50 },
      { x1: 50, y1: 50, x2: 50, y2: 80 }
    ]
  },
  {
    stepNumber: "03",
    title: "Seismic & Wind Load Simulation",
    subtitle: "PHASE: PHYSICS STRESS VALIDATION",
    description: "Using computational fluid dynamics (CFD) and simulated earthquake stress testing, we validate the building's physical response to wind shear, temperature extremes, and seismic loading.",
    parameters: [
      { label: "Max Wind Velocity", value: "280 km/h" },
      { label: "Seismic Absorption", value: "Richter Scale 9.0" },
      { label: "Structural Safety Margin", value: "1.8x" }
    ],
    status: "completed",
    draftingLines: [
      { x1: 50, y1: 10, x2: 50, y2: 90 },
      { x1: 50, y1: 30, x2: 20, y2: 45 },
      { x1: 50, y1: 30, x2: 80, y2: 45 },
      { x1: 50, y1: 60, x2: 20, y2: 75 },
      { x1: 50, y1: 60, x2: 80, y2: 75 }
    ]
  },
  {
    stepNumber: "04",
    title: "Excavation & Deep Piling Foundation",
    subtitle: "PHASE: GEOTECHNICAL ANCHORING",
    description: "Anchoring the structure to the earth. We execute high-depth excavation, drill cast-in-place concrete piles down to solid bedrock, and weave dense high-strength steel rebar reinforcing grids.",
    parameters: [
      { label: "Piling Depth", value: "32m - 50m" },
      { label: "Rebar Steel Class", value: "Grade 60 (420 MPa)" },
      { label: "Concrete Pour Rate", value: "140 cu m/hr" }
    ],
    status: "completed",
    draftingLines: [
      { x1: 10, y1: 50, x2: 90, y2: 50 },
      { x1: 15, y1: 50, x2: 15, y2: 95 },
      { x1: 25, y1: 50, x2: 25, y2: 95 },
      { x1: 75, y1: 50, x2: 75, y2: 95 },
      { x1: 85, y1: 50, x2: 85, y2: 95 }
    ]
  },
  {
    stepNumber: "05",
    title: "Concrete Pouring & Framework Cure",
    subtitle: "PHASE: CORE ASSEMBLY",
    description: "Building the skeletal spine. Our custom self-climbing hydraulic formwork system crawls upwards as we pour ultra-dense concrete mix, monitoring curing temperatures via embedded IoT sensors.",
    parameters: [
      { label: "Concrete Strength", value: "C60/75 Mix" },
      { label: "Curing Duration", value: "28-Day Standard" },
      { label: "Core Placement Precision", value: "±3mm Tolerance" }
    ],
    status: "active",
    draftingLines: [
      { x1: 30, y1: 90, x2: 30, y2: 10 },
      { x1: 70, y1: 90, x2: 70, y2: 10 },
      { x1: 30, y1: 15, x2: 70, y2: 15 },
      { x1: 30, y1: 40, x2: 70, y2: 40 },
      { x1: 30, y1: 65, x2: 70, y2: 65 }
    ]
  },
  {
    stepNumber: "06",
    title: "Structural Steel & Facade Cladding",
    subtitle: "PHASE: ENVELOPE ASSEMBLY",
    description: "Precision installation of structural steel trusses and unitized high-performance double-glazed glass facades. The building skin takes shape, engineered for optimal thermal insulation.",
    parameters: [
      { label: "Glass U-Factor", value: "0.22 W/m²K" },
      { label: "Steel Joint Torque", value: "850 Nm" },
      { label: "Acoustic Attenuation", value: "48 dB STC" }
    ],
    status: "planned",
    draftingLines: [
      { x1: 30, y1: 90, x2: 30, y2: 10 },
      { x1: 70, y1: 90, x2: 70, y2: 10 },
      { x1: 20, y1: 90, x2: 20, y2: 10 },
      { x1: 80, y1: 90, x2: 80, y2: 10 },
      { x1: 20, y1: 20, x2: 80, y2: 20 },
      { x1: 20, y1: 50, x2: 80, y2: 50 }
    ]
  },
  {
    stepNumber: "07",
    title: "Interior Spatial Craftsmanship",
    subtitle: "PHASE: FIT-OUT & SYSTEM COMMISSIONING",
    description: "Crafting internal environments. We install high-efficiency HVAC systems, mechanical engineering routing, acoustic wall paneling, and micro-refined skeuomorphic material finishes.",
    parameters: [
      { label: "Air Filtration", value: "HEPA MERV-16" },
      { label: "Acoustic RT60", value: "0.45 Seconds" },
      { label: "Smart Node Density", value: "1.2 per sq m" }
    ],
    status: "planned",
    draftingLines: [
      { x1: 15, y1: 15, x2: 85, y2: 15 },
      { x1: 15, y1: 85, x2: 85, y2: 85 },
      { x1: 50, y1: 15, x2: 50, y2: 85 },
      { x1: 15, y1: 50, x2: 85, y2: 50 }
    ]
  },
  {
    stepNumber: "08",
    title: "Luxury Handover & Commissioning",
    subtitle: "PHASE: LEGACY OPERATIONS",
    description: "The official transition of a completed, high-efficiency structure. We execute rigorous lifecycle system calibrations, environmental audits, and deliver the live Digital Twin model.",
    parameters: [
      { label: "LEED Rating", value: "Platinum Certified" },
      { label: "Lifespan Rating", value: "100+ Years" },
      { label: "Asset Documentation", value: "2.4 Terabytes" }
    ],
    status: "planned",
    draftingLines: [
      { x1: 50, y1: 50, x2: 50, y2: 10 },
      { x1: 50, y1: 50, x2: 85, y2: 50 },
      { x1: 50, y1: 50, x2: 20, y2: 80 }
    ]
  }
];

export const statistics: Statistic[] = [
  {
    id: "safety-hours",
    value: 4.8,
    suffix: "M+",
    label: "Safe Man-Hours Logged",
    technicalLabel: "HSE.STAT_01",
    scaleType: "ruler",
    unit: "Hours"
  },
  {
    id: "structural-durability",
    value: 100,
    suffix: "Yr+",
    label: "Guaranteed Lifespan Design",
    technicalLabel: "INTEG.LIFE_CENTURY",
    scaleType: "depth",
    unit: "Years"
  },
  {
    id: "completed-structures",
    value: 260,
    suffix: "+",
    label: "Complex Projects Delivered",
    technicalLabel: "PROJ.INDEX_GLOBAL",
    scaleType: "caliper",
    unit: "Projects"
  },
  {
    id: "earthquake-resilience",
    value: 9.0,
    suffix: "Mw",
    label: "Seismic Safety Capacity",
    technicalLabel: "PHYSICS.SEISMIC_MAX",
    scaleType: "angle",
    unit: "Magnitude"
  }
];

export const materials: Material[] = [
  {
    id: "arch-concrete",
    name: "C50/60 Architectural Concrete",
    grade: "C50/60 Formwork Grade",
    strength: "60 MPa Compressive Strength",
    description: "Self-compacting concrete formulated with ultra-fine silica fume and custom plasticizers, producing mirror-smooth exposed surfaces that resist freeze-thaw degradation.",
    highlights: ["Hydrophobic nano-coating pre-applied", "Zero form-void formulation", "Carbon-cured for 30% reduced CO2"],
    icon: "ShieldAlert"
  },
  {
    id: "diagrid-steel",
    name: "A992 Structural Steel",
    grade: "Dual-Grade ASTM A992",
    strength: "345 MPa Yield Strength",
    description: "Engineered specifically for sky-high diagrids. Features custom alloy trace compositions to maximize weldability and ductility under seismic distortion stresses.",
    highlights: ["Rust-inhibitive epoxy barrier", "100% ultrasonic weld inspected", "Made from 93% recycled content"],
    icon: "Grid"
  },
  {
    id: "tensile-cables",
    name: "Galvanized 270k Tensile Wire",
    grade: "ASTM A416 Grade 270",
    strength: "1860 MPa Tensile Strength",
    description: "Seven-wire low-relaxation steel strands used in post-tensioned foundations and cable-stayed structures to support immense architectural spans.",
    highlights: ["Triple HDPE sheath protection", "Pre-greased and corrosion blocked", "Continuous fiber-optic tension reporting"],
    icon: "Workflow"
  },
  {
    id: "dynamic-glazing",
    name: "Insulated Smart Glass Skin",
    grade: "Triple-Glazed Low-E",
    strength: "U-Value: 0.18 W/m²K",
    description: "Argon-filled glass modules featuring electrochromic coatings that automatically adjust light transparency to optimize climate control loads.",
    highlights: ["Shatterproof acoustic laminates", "UV blockage rating 99.8%", "Self-cleaning titanium dioxide layer"],
    icon: "Tv"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "test-01",
    author: "Elena Rostova",
    role: "Lead Partner",
    company: "Rostova & Partners Architecture",
    quote: "#demositefromunistrix makes complex geometry possible. For the Cliffside Residence, other contractors insisted we needed bulky steel columns that ruined the visual line. #demositefromunistrix engineered a carbon-bonded cantilever that seems to defy gravity. They are true partners in structural innovation.",
    project: "Vantage Point Residence",
    rating: 5
  },
  {
    id: "test-02",
    author: "Marcus Vance",
    role: "VP of Development",
    company: "Vanguard Property Trust",
    quote: "Building a 72-story skyscraper in a dense metropolitan center requires absolute operational coordination. #demositefromunistrix delivered the main diagrid core 3 weeks ahead of schedule. Their 4D BIM modeling was so precise, we had zero on-site modifications. A masterclass in modern construction.",
    project: "The Unistrix Tower",
    rating: 5
  },
  {
    id: "test-03",
    author: "Director General Robert Chen",
    role: "Chief Planning Officer",
    company: "State Infrastructure Commission",
    quote: "The Strata Crossing Bridge was a critical public infrastructure project with intense environmental scrutiny and physical challenges. #demositefromunistrix executed the post-tensioned concrete deck design to perfection, monitoring structural strain in real-time. Truly, a project engineered to last generations.",
    project: "The Strata Crossing",
    rating: 5
  }
];

export const team: TeamMember[] = [
  {
    id: "member-01",
    name: "Dr. Arthur Pendelton",
    role: "Chief Structural Engineer",
    experience: "28 Years Experience",
    bio: "PhD in Structural Dynamics from MIT. Pioneer in high-altitude skyscraper wind load mitigation and seismic damper integration.",
    specialization: "Diagrid Systems & Seismic Engineering"
  },
  {
    id: "member-02",
    name: "Sarah Jenkins, LEED AP",
    role: "Director of Construction Operations",
    experience: "19 Years Experience",
    bio: "Specializes in BIM coordination and green building design. Managed over 14 LEED Platinum certified commercial constructions.",
    specialization: "BIM Level 3 Management & Operations"
  },
  {
    id: "member-03",
    name: "Vikram Malhotra",
    role: "Master Formwork Specialist",
    experience: "22 Years Experience",
    bio: "The authority on architectural concrete formwork. Has poured some of the most complex exposed concrete walls in North America.",
    specialization: "Exposed Structural Concrete & Curing"
  }
];

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "How does #demositefromunistrix guarantee a 100-year structural lifespan?",
    answer: "We achieve centennial durability through a combination of high-grade raw materials (such as carbon-cured C60 concrete and epoxy-coated A992 steel), hydrophobic nanomaterial sealants, and active sensor monitoring. Additionally, our foundation designs account for extreme climate cycles and soil shifting over a 100-year forecast.",
    category: "Quality"
  },
  {
    id: "faq-2",
    question: "What is BIM Level 3, and how does it save costs?",
    answer: "BIM (Building Information Modeling) Level 3 represents a fully integrated, cloud-shared 3D/4D digital model where structural, mechanical, electrical, and plumbing blueprints are merged. This allows us to run automated clash detection, identifying design conflicts and resolve them digitally prior to site execution, reducing change orders to virtually zero.",
    category: "Engineering"
  },
  {
    id: "faq-3",
    question: "Do you build custom private residential properties?",
    answer: "Yes, we build luxury private residential estates through our Bespoke Residential Division. These are typically high-budget projects ($5M+) that require advanced engineering, such as cliffside anchoring, complex cantilevers, exposed architectural concrete, and premium industrial materials.",
    category: "Process"
  },
  {
    id: "faq-4",
    question: "How do you manage environmental compliance on large infrastructure projects?",
    answer: "All projects undergo a thorough pre-construction environmental impact analysis. We utilize carbon-capture concrete mixes, prioritize recycled structural steel, and deploy advanced silt fencing, sound barriers, and run-off filtration systems to keep the construction footprint minimal. We are committed to achieving LEED Gold or Platinum certification on all commercial structures.",
    category: "Quality"
  }
];
