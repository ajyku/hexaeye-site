import type { SceneId } from "@/components/scenes/signature"

// The 12 use cases (docs/PLAN.md §5.2), in four groups. "ready": the platform does it today
// (checked against the platform's plans, Dec 12, 2026). "custom": "Built for your site": we
// train or configure it for the customer. Copy limits: one line ≤ 15 words, FAQ ≤ 3 sentences.

export type Readiness = "ready" | "custom"
export type Vantage = "air" | "ground" | "both"

export const VANTAGE_LABEL: Record<Vantage, string> = {
  air: "From the air",
  ground: "From fixed cameras",
  both: "From the air and fixed cameras",
}

export type Solution = {
  slug: string
  group: GroupId
  name: string
  line: string
  readiness: Readiness
  vantage: Vantage
  scene: SceneId
  flags: string[]
  needs: string
  industries: string[]
  faq: { q: string; a: string }[]
  /** Search: page title (≤ 60 characters) and description (≤ 160), built on the main term (§9.2). */
  search: { title: string; description: string }
  /** About section: a heading and two short paragraphs (docs/PLAN.md §9). */
  about: { heading: string; text: readonly [string, string] }
}

export type GroupId = "safety" | "operations" | "security" | "environment"

export const GROUPS: { id: GroupId; name: string; line: string }[] = [
  { id: "safety", name: "Safety", line: "People at work, kept out of harm's way." },
  { id: "operations", name: "Operations", line: "Vehicles, materials and progress, measured." },
  { id: "security", name: "Security", line: "Boundaries watched, day and night." },
  { id: "environment", name: "Environment", line: "Leaks and emissions, found early." },
]

const TRAINED_FAQ = {
  q: "Can it be trained for our site?",
  a: "Yes. We fine-tune the models on footage from your site, so they learn your equipment, uniforms and layout.",
}

export const SOLUTIONS: Solution[] = [
  {
    slug: "ppe-compliance",
    group: "safety",
    name: "PPE compliance",
    line: "Helmets first, then vests and other gear, checked on every person in view.",
    search: {
      title: "PPE detection from drones and cameras | Hexaeye",
      description:
        "Hexaeye checks hard hats and hi-vis vests on every person in view, from drone and camera video. Each event goes to a person to confirm.",
    },
    about: {
      heading: "PPE detection, checked by a person.",
      text: [
        "Hexaeye checks personal protective equipment on every person a drone or camera sees. It looks for hard hats first, then hi-vis vests, and raises an event with a close-up, the time and the place on the site map. A safety officer confirms or dismisses each one, so reports count only what a person has checked.",
        "From the air, it works live during a patrol flight or on a recording uploaded after landing; the drone needs to pass low or zoom in. On fixed CCTV and IP cameras it is set up on request. Models are tuned on footage from your site, so they learn your uniforms, colours and equipment.",
      ],
    },
    readiness: "ready",
    vantage: "both",
    scene: "ppe",
    flags: ["Missing helmet", "Missing hi-vis vest", "Other gear you choose"],
    needs: "From the air: a low pass or zoom. Fixed cameras: a clear view of the zone.",
    industries: [
      "steel-and-metals",
      "power-and-utilities",
      "oil-gas-and-refineries",
      "construction-and-infrastructure",
    ],
    faq: [
      {
        q: "Which items can it check?",
        a: "Helmets and hi-vis vests first. Gloves, shoes, goggles and harnesses need closer views and are set up per site.",
      },
      {
        q: "Does it work on our existing CCTV?",
        a: "Fixed cameras are set up on request. A camera needs a clear view of where people work.",
      },
      {
        q: "What does a PPE report show?",
        a: "Each event with its evidence, and whether a person confirmed it. Reports open in the browser and export as CSV or PDF.",
      },
      TRAINED_FAQ,
    ],
  },
  {
    slug: "restricted-zones",
    group: "safety",
    name: "Restricted and danger zones",
    line: "Draw a zone once. Know when someone steps inside.",
    search: {
      title: "Restricted area and danger zone alerts | Hexaeye",
      description:
        "Draw restricted and danger zones on the site map. Hexaeye flags people and vehicles inside them, from drone and camera video, with evidence.",
    },
    about: {
      heading: "Restricted area monitoring, drawn on your map.",
      text: [
        "Zones are drawn once on the site map in the console: a no-go area, a pedestrian walkway, the reach of a crane. Each zone has its own rules for who or what may be inside. When a person or vehicle breaks a rule, Hexaeye raises an event with a clip, the time and the place.",
        "From the air, the drone's position puts each detection on the map, so a zone drawn once works on every flight. Fixed cameras use the same zones on request. It works like geofencing for people and vehicles, with a person confirming each alert before it counts.",
      ],
    },
    readiness: "ready",
    vantage: "both",
    scene: "zones",
    flags: [
      "Entry into a no-go zone",
      "Vehicles in pedestrian areas",
      "People near moving machinery",
      "Rules per zone and shift",
    ],
    needs: "Zones are drawn on the site map; any height or camera that sees the area.",
    industries: ["steel-and-metals", "mining", "ports-and-logistics", "railways"],
    faq: [
      { q: "How are zones set up?", a: "Draw them on the site map in the console. Each zone has its own rules." },
      {
        q: "Can a zone allow some vehicles and not others?",
        a: "Yes. Rules choose which kinds of people or vehicles may be inside, and when.",
      },
      {
        q: "Do zones move with the drone?",
        a: "No. Zones are fixed to the site map, so they stay in place whatever the drone's height or heading.",
      },
      {
        q: "What counts as inside?",
        a: "A person or vehicle whose place on the map falls within the zone. Borderline cases go to review like any other event.",
      },
      TRAINED_FAQ,
    ],
  },
  {
    slug: "person-down",
    group: "safety",
    name: "Person down",
    line: "Someone lying still is flagged, so help gets there sooner.",
    search: {
      title: "Man down detection from drones and cameras | Hexaeye",
      description:
        "A person lying still for too long is flagged for someone to check. Man down detection from drone and camera video, set up for your site.",
    },
    about: {
      heading: "Man down detection, for a person to check.",
      text: [
        "A worker who collapses in a large yard or a remote corner of a plant may not be seen for a long time. Hexaeye looks for a person lying down and not moving, and raises an event that grows in priority the longer it lasts.",
        "It supports lone worker safety; it is not a medical device. Resting and collapse can look alike, so every event goes to a person to check. It is set up for your site, with the areas it covers and the time before an alert chosen with you.",
      ],
    },
    readiness: "custom",
    vantage: "both",
    scene: "person-down",
    flags: ["A person lying down", "Not moving for a set time", "Raised in priority the longer it lasts"],
    needs: "The person in view for about 30 seconds: hover, orbit or a fixed camera.",
    industries: ["steel-and-metals", "mining", "oil-gas-and-refineries", "construction-and-infrastructure"],
    faq: [
      {
        q: "Is this a medical alert?",
        a: "No. It tells a person to check. Someone resting and someone who has collapsed can look alike.",
      },
      { q: "How long before it alerts?", a: "You choose how long." },
      {
        q: "Does it need a drone overhead all the time?",
        a: "No. Fixed cameras can watch set areas continuously; drones cover larger areas on patrol.",
      },
      {
        q: "Will it alert for people resting in break areas?",
        a: "Break areas can be left out with zones, so only the places that matter are watched.",
      },
      TRAINED_FAQ,
    ],
  },
  {
    slug: "fire-smoke-hot-spots",
    group: "safety",
    name: "Fire, smoke and hot spots",
    line: "Heat where it shouldn't be, found before it becomes a fire.",
    search: {
      title: "Fire and smoke detection with thermal drones | Hexaeye",
      description:
        "Smoke and flame on colour video, hot spots on thermal. Hexaeye finds heat where it shouldn't be, from drones and cameras, before it becomes a fire.",
    },
    about: {
      heading: "Fire and smoke detection, before the fire.",
      text: [
        "Many industrial fires start as heat: a jammed conveyor roller, an overloaded cable, a smouldering stockpile. A thermal camera sees the heat before there is smoke. Hexaeye flags hot spots above the temperature you set, and smoke or flame on colour video.",
        "From the air, a patrol flight checks conveyors, cable runs and stockpiles across the whole site. Fixed thermal cameras can watch the highest-risk areas around the clock. It is set up for your site, with thresholds chosen per area.",
      ],
    },
    readiness: "custom",
    vantage: "both",
    scene: "fire",
    flags: ["Hot spots on conveyors and equipment", "Smoke and flame", "Temperature above your threshold"],
    needs: "A thermal camera for heat; colour video for smoke and flame.",
    industries: ["steel-and-metals", "power-and-utilities", "oil-gas-and-refineries", "mining"],
    faq: [
      { q: "Does it need a thermal camera?", a: "For hot spots, yes. Smoke and flame can be seen on colour video." },
      { q: "Can it read temperatures?", a: "With a radiometric thermal camera, yes; thresholds are set per area." },
      {
        q: "Does it replace our fire alarm system?",
        a: "No. It adds early warning where alarms don't reach, such as conveyors, yards and stockpiles.",
      },
      {
        q: "Where is it used most?",
        a: "Conveyors and belt drives, electrical rooms and cable trays, coal and biomass stockpiles, and waste areas.",
      },
      TRAINED_FAQ,
    ],
  },
  {
    slug: "crowd-and-occupancy",
    group: "safety",
    name: "Crowd and occupancy",
    line: "How many people, where they gather, and for how long.",
    search: {
      title: "Crowd monitoring and people counting | Hexaeye",
      description:
        "How many people, where they gather and for how long. Crowd monitoring and people counting from drone and camera video, without face recognition.",
    },
    about: {
      heading: "Crowd monitoring without watching faces.",
      text: [
        "Hexaeye counts the people in view and flags groups that pass a size you set and stay longer than you allow. It shows where crowds form and how long they last: at gates, platforms, canteens or event grounds.",
        "From the air, one flight covers an area too large for fixed cameras, and each count is placed on the map. Fixed cameras give continuous counts on request. It counts and locates people; it does not identify them.",
      ],
    },
    readiness: "ready",
    vantage: "both",
    scene: "crowd",
    flags: ["Groups above a set size", "Gathering that lasts", "People counts over time", "Assembly points excluded"],
    needs: "Normal patrol height from the air; a wide view from fixed cameras.",
    industries: ["cities-and-public-events", "steel-and-metals", "ports-and-logistics", "railways"],
    faq: [
      { q: "What counts as a crowd?", a: "You set it: how many people, how close together, for how long." },
      { q: "Does it identify people?", a: "No. It counts and locates people; there is no face recognition." },
      {
        q: "Can assembly points be left out?",
        a: "Yes. Zones such as assembly points or canteens can be left out or given their own limits.",
      },
      {
        q: "Can it be used at public events?",
        a: "Yes. Drones give organisers a live view of the whole venue, with counts and crowd events for the command post.",
      },
      TRAINED_FAQ,
    ],
  },
  {
    slug: "vehicle-and-traffic",
    group: "operations",
    name: "Vehicle and traffic movement",
    line: "Every truck, car and two-wheeler: where it went and when.",
    search: {
      title: "Vehicle detection and counting on site | Hexaeye",
      description:
        "Trucks, cars, buses and two-wheelers counted and tracked across your site, from drone and camera video, with events where vehicles shouldn't be.",
    },
    about: {
      heading: "Vehicle detection across the whole site.",
      text: [
        "Hexaeye detects cars, trucks, buses and two-wheelers and follows each one through the view. It counts them by type and flags vehicles where they shouldn't be, such as a two-wheeler inside the plant or a truck in a pedestrian area.",
        "From the air, one patrol shows traffic on every road and yard. On gate and road cameras, counts and events are set up on request. Site machinery such as dumpers, loaders and forklifts is trained for your site.",
      ],
    },
    readiness: "ready",
    vantage: "both",
    scene: "vehicles",
    flags: [
      "Counts by vehicle type",
      "Vehicles where they shouldn't be",
      "Wrong-way and parking events",
      "Movement trails",
    ],
    needs: "Normal patrol height from the air; road or gate cameras on the ground.",
    industries: ["steel-and-metals", "mining", "ports-and-logistics", "construction-and-infrastructure"],
    faq: [
      {
        q: "Which vehicles does it know?",
        a: "Cars, trucks, buses and two-wheelers today. Site machinery such as dumpers and loaders is trained per site.",
      },
      { q: "Does it read number plates?", a: "Not today. It can be added for gate cameras where it is allowed." },
      {
        q: "Can it tell parked from moving vehicles?",
        a: "Yes. Each event shows whether the vehicle was moving or parked, and zones can allow parking in set places.",
      },
      { q: "Can vehicle rules differ by zone?", a: "Yes. Each zone sets which kinds of vehicle may be inside." },
      TRAINED_FAQ,
    ],
  },
  {
    slug: "stockpile-volume",
    group: "operations",
    name: "Stockpile and material volume",
    line: "Measure piles from the air instead of estimating them.",
    search: {
      title: "Stockpile volume measurement with drones | Hexaeye",
      description:
        "Measure stockpile volumes from a drone flight instead of estimating them: volume per pile, change since the last flight and inventory reports.",
    },
    about: {
      heading: "Stockpile volume measurement from the air.",
      text: [
        "Coal, ore, aggregate and other bulk materials are often estimated by eye or measured by slow ground surveys. A drone survey flight captures the whole yard in minutes. Its images are turned into a 3D model, and each pile's volume is measured against a base surface.",
        "Every flight gives the volume of each pile, the change since the last flight and a report your stores and finance teams can use. Pile boundaries and material densities are set up for your site.",
      ],
    },
    readiness: "custom",
    vantage: "air",
    scene: "stockpile",
    flags: ["Volume per stockpile", "Change since the last flight", "Inventory reports"],
    needs: "A mapping flight over the yard.",
    industries: ["mining", "steel-and-metals", "ports-and-logistics", "power-and-utilities"],
    faq: [
      {
        q: "How is volume measured?",
        a: "From a 3D model built from the flight's images, compared with a base surface.",
      },
      { q: "How often?", a: "As often as you fly: weekly or monthly is common." },
      {
        q: "Can it give tonnes?",
        a: "Yes, when you give a density for each material; volumes are converted to tonnes in the report.",
      },
      {
        q: "Do we need a special drone?",
        a: "A standard mapping drone with a good camera is enough; flights are planned with you.",
      },
      TRAINED_FAQ,
    ],
  },
  {
    slug: "construction-progress",
    group: "operations",
    name: "Construction progress",
    line: "What changed on site since the last flight, outlined for you.",
    search: {
      title: "Construction progress monitoring with drones | Hexaeye",
      description:
        "Regular drone flights over your construction site, aligned and compared: what changed since the last flight, outlined, with a record of every flight.",
    },
    about: {
      heading: "Construction progress monitoring, flight by flight.",
      text: [
        "On a large site it is hard to see everything that changed in a week. Hexaeye aligns each flight with the one before and outlines what is new: earthworks, foundations, structures and material moved.",
        "Each flight becomes a dated record of the whole site, useful for progress meetings, contractor payments and disputes. Drawings can be laid over the site to compare progress with plan. It is set up for your project and flight schedule.",
      ],
    },
    readiness: "custom",
    vantage: "air",
    scene: "construction",
    flags: ["New work since the last flight", "Progress against plan", "A record for every flight"],
    needs: "Regular flights over the same area.",
    industries: ["construction-and-infrastructure", "power-and-utilities", "railways"],
    faq: [
      { q: "How does it compare flights?", a: "Each flight is aligned to the last, and changes are outlined." },
      { q: "Can it use our plans?", a: "Yes. Drawings can be laid over the site to compare progress with plan." },
      { q: "How often should we fly?", a: "Weekly is common; busy phases may need more." },
      {
        q: "Can the same flights check safety?",
        a: "Yes. The same flights can check PPE, zones and vehicles, so progress and safety come in one report.",
      },
      TRAINED_FAQ,
    ],
  },
  {
    slug: "asset-inspection",
    group: "operations",
    name: "Asset inspection",
    line: "Solar panels, power lines, pipelines and structures, checked faster.",
    search: {
      title: "Drone inspection with AI analytics | Hexaeye",
      description:
        "Solar panels, power lines, pipelines and structures inspected by drone, with faults found by AI and placed on the map for maintenance.",
    },
    about: {
      heading: "Drone inspection, with the findings sorted.",
      text: [
        "Inspection flights collect thousands of images; the slow part is going through them. Hexaeye finds the faults: hot cells on solar panels, damaged insulators and hot joints on power lines, corrosion and damage on pipelines and structures.",
        "Each finding comes with its image, its place on the map and a severity, so maintenance teams get a list instead of a hard drive. Thermal and zoom cameras are used, and each asset type is set up for your site.",
      ],
    },
    readiness: "custom",
    vantage: "air",
    scene: "inspection",
    flags: [
      "Hot cells on solar panels",
      "Faults on lines and towers",
      "Corrosion and damage",
      "Findings located on the map",
    ],
    needs: "Thermal and zoom cameras; flights planned along the asset.",
    industries: ["power-and-utilities", "oil-gas-and-refineries", "railways", "construction-and-infrastructure"],
    faq: [
      {
        q: "Which assets?",
        a: "Solar plants, transmission lines, pipelines, bridges and structures. Each is set up for your asset.",
      },
      { q: "What do we receive?", a: "A list of findings with images, location and severity, ready for maintenance." },
      { q: "Who flies the inspections?", a: "Your team or your drone service provider, or we arrange it." },
      {
        q: "Can findings go to our maintenance system?",
        a: "Findings export as CSV; a direct link to your system can be set up.",
      },
      TRAINED_FAQ,
    ],
  },
  {
    slug: "perimeter-and-night-patrol",
    group: "security",
    name: "Perimeter and night patrol",
    line: "People and vehicles at the boundary, seen in the dark.",
    search: {
      title: "Perimeter security with drones and thermal | Hexaeye",
      description:
        "People and vehicles at the boundary, found by day and at night with thermal cameras. Drone patrols and fixed cameras, with evidence for each event.",
    },
    about: {
      heading: "Perimeter security, after dark too.",
      text: [
        "Long fences and remote boundaries are hard to watch, most of all at night. Hexaeye detects people and vehicles near or across the perimeter, using thermal cameras that see them by their heat.",
        "A drone can patrol the fence line on a set route, with a pilot or from a dock, while fixed cameras cover gates and weak points. Guards on their rounds are told apart by zone and route. It is set up for your site.",
      ],
    },
    readiness: "custom",
    vantage: "both",
    scene: "perimeter",
    flags: ["People near or across the fence", "Vehicles after hours", "Guards told apart by zone and route"],
    needs: "A thermal camera for night; patrol routes or fixed cameras on the fence.",
    industries: ["power-and-utilities", "oil-gas-and-refineries", "mining", "railways"],
    faq: [
      { q: "Does it work at night?", a: "Yes, with thermal cameras, which see people and vehicles by their heat." },
      { q: "Can a drone patrol on a schedule?", a: "Yes, with docked drones or a pilot on a set route." },
      {
        q: "Can it tell animals from people?",
        a: "It is trained to tell them apart, and this is checked on footage from your site.",
      },
      {
        q: "What happens when someone is found?",
        a: "An event with a clip and a place on the map goes to the control room for a person to act on.",
      },
      TRAINED_FAQ,
    ],
  },
  {
    slug: "intrusion-and-encroachment",
    group: "security",
    name: "Intrusion and encroachment",
    line: "New structures and changes on your land, caught early.",
    search: {
      title: "Encroachment detection with drone change detection | Hexaeye",
      description:
        "New structures, dumping and other changes on your land or right of way, found by comparing drone flights, with before-and-after evidence.",
    },
    about: {
      heading: "Encroachment detection, flight against flight.",
      text: [
        "Encroachment on railway land, power line corridors and pipeline routes often grows slowly: a shed, a wall, a new track. Hexaeye compares each flight with the last and outlines what changed inside your boundary.",
        "Each change comes with before-and-after images and its place on the map, ready for the team that acts on it. Long corridors are flown in sections. It is set up for your land and boundaries.",
      ],
    },
    readiness: "custom",
    vantage: "air",
    scene: "intrusion",
    flags: ["New structures inside the boundary", "Changes along the right of way", "Before-and-after evidence"],
    needs: "Regular flights over the boundary or corridor.",
    industries: ["railways", "power-and-utilities", "oil-gas-and-refineries", "cities-and-public-events"],
    faq: [
      { q: "How is a change found?", a: "Each flight is compared with the last; new objects are outlined." },
      { q: "Does it cover long corridors?", a: "Yes: lines, pipelines and railways are flown in sections." },
      {
        q: "Can it use our land records?",
        a: "Yes. Boundaries can be drawn from your maps, so only changes on your land are flagged.",
      },
      { q: "Does it find dumping?", a: "Yes. New material on the ground is outlined like any other change." },
      TRAINED_FAQ,
    ],
  },
  {
    slug: "leaks-spills-emissions",
    group: "environment",
    name: "Leaks, spills and emissions",
    line: "Gas plumes, liquid spills and smoke, flagged where they start.",
    search: {
      title: "Gas leak and spill detection from drones | Hexaeye",
      description:
        "Gas plumes on thermal and optical gas imaging cameras, spills on colour video, smoke from stacks: flagged where they start, from drones and cameras.",
    },
    about: {
      heading: "Gas leak detection, where it starts.",
      text: [
        "Small leaks at joints, valves and flanges cost product and raise risk long before anyone smells them. With optical gas imaging or thermal cameras, Hexaeye flags plumes where they start. On colour video it finds spills on the ground and smoke from stacks.",
        "Drones cover tank farms, pipe racks and long pipelines on each flight; fixed cameras can watch critical units continuously. Each finding comes with its image, time and place. It is set up for your site and cameras.",
      ],
    },
    readiness: "custom",
    vantage: "both",
    scene: "leaks",
    flags: ["Thermal plumes at joints and valves", "Spills on the ground", "Smoke from stacks"],
    needs: "Thermal or gas-imaging cameras for plumes; colour video for spills.",
    industries: ["oil-gas-and-refineries", "steel-and-metals", "power-and-utilities"],
    faq: [
      { q: "Which gases?", a: "That depends on the camera. Optical gas imaging cameras see many hydrocarbons." },
      { q: "Is it continuous?", a: "With fixed cameras, yes. From the air, on every flight." },
      {
        q: "Does it measure how much gas leaks?",
        a: "No. It finds and locates leaks; measuring them needs dedicated instruments.",
      },
      {
        q: "Can it support our leak detection and repair programme?",
        a: "Yes. Findings with images and locations can feed your LDAR records.",
      },
      TRAINED_FAQ,
    ],
  },
]

export function solutionBySlug(slug: string) {
  return SOLUTIONS.find((s) => s.slug === slug)
}
