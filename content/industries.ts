import type { SceneId } from "@/components/scenes/signature"

// Eight industries (docs/PLAN.md §5.3). Each links to the solutions that fit it.

export type Industry = {
  slug: string
  name: string
  line: string
  scene: SceneId
  risks: string[]
  solutions: string[]
  how: string[]
  /** Search: page title (≤ 60 characters) and description (≤ 160). */
  search: { title: string; description: string }
  /** One paragraph under the hero (docs/PLAN.md §9). */
  about: string
  faq: { q: string; a: string }[]
}

export const INDUSTRIES: Industry[] = [
  {
    slug: "steel-and-metals",
    name: "Steel and metals",
    line: "Heat, heavy vehicles and big crews, across a site too large to walk.",
    search: {
      title: "Steel and metals: vision AI for plant safety | Hexaeye",
      description:
        "Drone and camera video analytics for steel plants: missing PPE, vehicles near people, hot spots on conveyors and crowding at shift change.",
    },
    about:
      "Steel plants mix heat, heavy vehicles and large crews across sites too big to walk. Hexaeye checks PPE near furnaces and casting bays, flags vehicles in pedestrian areas and crowds at shift change, and finds hot spots on conveyors. Patrol flights cover yards and bays; fixed cameras watch gates and furnaces. Every event has a clip, a time and a place, and the safety team confirms it before it reaches a report.",
    faq: [
      {
        q: "Can it work in hot, dusty areas?",
        a: "Yes. Models are tuned on footage from your plant, including dust and steam.",
      },
      {
        q: "Who sees the results?",
        a: "The safety team reviews events in the console; managers get reports with the evidence.",
      },
    ],
    scene: "fire",
    risks: [
      "Missing PPE near furnaces and casting bays",
      "Vehicles mixing with people",
      "Hot spots on conveyors",
      "Crowding at shift change",
    ],
    solutions: [
      "ppe-compliance",
      "restricted-zones",
      "fire-smoke-hot-spots",
      "vehicle-and-traffic",
      "person-down",
      "stockpile-volume",
    ],
    how: ["Patrol flights over yards and bays", "Fixed cameras at gates and furnaces", "Reports for the safety team"],
  },
  {
    slug: "power-and-utilities",
    name: "Power and utilities",
    line: "Plants, substations, lines and solar parks, spread over many kilometres.",
    search: {
      title: "Power and utilities: drone inspection and security | Hexaeye",
      description:
        "Drone and camera analytics for power plants, substations, lines and solar parks: inspection findings, night patrols and encroachment.",
    },
    about:
      "Power assets are spread over many kilometres: plants, substations, transmission lines and solar parks. Hexaeye turns inspection flights into findings on the map, such as hot cells on panels and faults on lines. It watches remote substations for intruders with thermal cameras and finds encroachment along corridors. Crews working at height can be checked for PPE on the same flights.",
    faq: [
      {
        q: "Can one platform cover many sites?",
        a: "Yes. Each site has its own map, zones and reports, and managers see them together.",
      },
      {
        q: "Do you work with drone service providers?",
        a: "Yes. Providers can fly the missions and offer Hexaeye under their own brand.",
      },
    ],
    scene: "inspection",
    risks: [
      "Faults on lines and panels",
      "Intruders at remote substations",
      "Unsafe work at height",
      "Encroachment on corridors",
    ],
    solutions: [
      "asset-inspection",
      "perimeter-and-night-patrol",
      "ppe-compliance",
      "intrusion-and-encroachment",
      "fire-smoke-hot-spots",
    ],
    how: ["Inspection flights along assets", "Night patrols with thermal", "Findings straight to maintenance"],
  },
  {
    slug: "oil-gas-and-refineries",
    name: "Oil, gas and refineries",
    line: "Hazardous areas where a small leak or a missing helmet matters.",
    search: {
      title: "Oil and gas: leak detection and site safety | Hexaeye",
      description:
        "Drone and camera analytics for refineries, terminals and pipelines: gas leaks, people in hazardous zones, hot work without PPE and pipeline patrols.",
    },
    about:
      "In a refinery, a small leak or a missing helmet matters. Hexaeye finds gas plumes with optical gas imaging and thermal cameras, flags people in hazardous zones and checks PPE during hot work. Thermal flights cover units and pipe racks, and long pipelines are patrolled in sections. Events reach the control room with a clip and a place on the map, for a person to act on.",
    faq: [
      {
        q: "Can drones fly in hazardous areas?",
        a: "Flights follow your site's permits and safety rules; fixed cameras cover areas where drones cannot fly.",
      },
      {
        q: "Does it work on long pipelines?",
        a: "Yes. Pipelines are flown in sections, and findings are placed on the route map.",
      },
    ],
    scene: "leaks",
    risks: [
      "Gas leaks at joints and valves",
      "People in hazardous zones",
      "Hot work without PPE",
      "Long, remote pipelines",
    ],
    solutions: [
      "leaks-spills-emissions",
      "restricted-zones",
      "ppe-compliance",
      "asset-inspection",
      "perimeter-and-night-patrol",
    ],
    how: ["Thermal flights over units and racks", "Fixed cameras in hazardous areas", "Alerts to the control room"],
  },
  {
    slug: "mining",
    name: "Mining",
    line: "Pits, haul roads and stockpiles, with machines much bigger than people.",
    search: {
      title: "Mining: drone analytics for safety and stockpiles | Hexaeye",
      description:
        "Drone video analytics for mines and quarries: people and vehicles in restricted zones, missing PPE, stockpile volumes and fires, with evidence.",
    },
    about:
      "In mining, drones see what fixed cameras can't reach. A patrol flight covers pits, haul roads and stockpiles in one pass, and Hexaeye flags people and vehicles inside restricted zones, missing PPE and crowds at shift change. Stockpile volumes and fires on belts and dumps are set up for your site. Every event has a clip, a time and a place on the mine map, and a supervisor confirms it before it reaches a report.",
    faq: [
      {
        q: "Can a drone cover a whole pit?",
        a: "Yes. A patrol flight covers the pit and haul roads in sections, and the video is analysed with the drone's position.",
      },
      { q: "Do we need new drones?", a: "No. Hexaeye works with the drones you already fly." },
    ],
    scene: "stockpile",
    risks: ["People near haul trucks", "Unmeasured stockpiles", "Remote boundaries", "Fires on belts and in dumps"],
    solutions: [
      "vehicle-and-traffic",
      "restricted-zones",
      "stockpile-volume",
      "fire-smoke-hot-spots",
      "perimeter-and-night-patrol",
    ],
    how: ["Routine flights over pits and roads", "Volume flights each week or month", "Reports for each site"],
  },
  {
    slug: "construction-and-infrastructure",
    name: "Construction and infrastructure",
    line: "Sites that change every week, with crews and machines in the same space.",
    search: {
      title: "Construction: drone progress and safety monitoring | Hexaeye",
      description:
        "Drone flights for construction sites: progress against plan, missing PPE, machines near workers and restricted zones, in one report.",
    },
    about:
      "Construction sites change every week, with crews and machines in the same space. One drone flight can give both progress and safety: Hexaeye outlines what changed since the last flight, checks PPE, and flags machines near workers and people in restricted zones. Cameras at gates and lifting areas add continuous checks. Owners, contractors and safety teams see the same evidence.",
    faq: [
      {
        q: "Is it for owners or contractors?",
        a: "Both. Owners follow progress and safety across contractors; contractors use it on their own sites.",
      },
      {
        q: "Can it compare progress with our plan?",
        a: "Yes. Drawings can be laid over the site to compare progress with plan.",
      },
    ],
    scene: "construction",
    risks: ["Missing PPE and fall risks", "Machines close to workers", "Progress behind plan", "Material losses"],
    solutions: ["construction-progress", "ppe-compliance", "vehicle-and-traffic", "person-down", "restricted-zones"],
    how: [
      "Weekly flights over the whole site",
      "Cameras at gates and lifting areas",
      "Progress and safety in one report",
    ],
  },
  {
    slug: "ports-and-logistics",
    name: "Ports and logistics",
    line: "Yards full of moving trucks, cranes and containers.",
    search: {
      title: "Ports and logistics: yard and vehicle analytics | Hexaeye",
      description:
        "Drone and camera analytics for ports, terminals and logistics yards: vehicle counts, people in vehicle lanes, gate congestion and stock checks.",
    },
    about:
      "Ports and logistics yards are full of moving trucks, cranes and containers, with people on foot among them. Hexaeye counts vehicles by type, flags people in vehicle lanes and restricted areas, and shows where gates and roads congest. A drone flight gives a view of the whole yard in minutes; stockpile and stock checks are set up for your site.",
    faq: [
      { q: "Can it count containers?", a: "Container counts are set up per site, from drone flights over the stacks." },
      {
        q: "Does it work at night?",
        a: "Well-lit yards work on colour video; thermal cameras are used where lighting is poor.",
      },
    ],
    scene: "vehicles",
    risks: [
      "People in vehicle lanes",
      "Congestion at gates",
      "Unauthorised access",
      "Stock that doesn't match records",
    ],
    solutions: ["vehicle-and-traffic", "restricted-zones", "crowd-and-occupancy", "stockpile-volume"],
    how: ["Yard cameras and patrol flights", "Live counts at gates", "Movement reports"],
  },
  {
    slug: "railways",
    name: "Railways",
    line: "Long corridors, yards and stations to keep safe and clear.",
    search: {
      title: "Railways: corridor and station monitoring | Hexaeye",
      description:
        "Drone and camera analytics for railways: encroachment on the right of way, people on tracks, platform crowding and work gangs near live lines.",
    },
    about:
      "Railways stretch over long corridors, yards and stations. Drone flights in sections find encroachment on railway land and changes along the right of way, while station and yard cameras watch for people on tracks and crowding on platforms. Work gangs can be checked for PPE and kept out of danger zones near live lines.",
    faq: [
      {
        q: "How is a long corridor covered?",
        a: "In sections. Each flight is compared with the last, and changes are reported per section.",
      },
      {
        q: "Can it count people on platforms?",
        a: "It counts people and flags crowding; it does not identify anyone.",
      },
    ],
    scene: "intrusion",
    risks: [
      "Encroachment on the right of way",
      "People on tracks",
      "Crowding on platforms",
      "Work gangs near live lines",
    ],
    solutions: [
      "intrusion-and-encroachment",
      "restricted-zones",
      "crowd-and-occupancy",
      "construction-progress",
      "asset-inspection",
    ],
    how: ["Corridor flights in sections", "Station and yard cameras", "Change reports per section"],
  },
  {
    slug: "cities-and-public-events",
    name: "Cities and public events",
    line: "Large gatherings and public spaces, watched without watching faces.",
    search: {
      title: "Public events and cities: crowd monitoring | Hexaeye",
      description:
        "Drone and camera analytics for public events and city spaces: crowd build-up, blocked exits, vehicles in pedestrian areas. No face recognition.",
    },
    about:
      "At large events and in public spaces, problems grow fast: a crowd builds at one gate, an exit is blocked, a vehicle enters a pedestrian area. Hexaeye gives the command post a live view from drones over the venue, with people counts and events where crowds form. Temporary and fixed cameras add views at the gates. It counts and locates people; it never identifies them.",
    faq: [
      { q: "Is there face recognition?", a: "No. Hexaeye looks for situations, not identities." },
      {
        q: "Can it be set up for a single event?",
        a: "Yes. Drones and temporary cameras can cover one event, with zones drawn for that venue.",
      },
    ],
    scene: "crowd",
    risks: [
      "Crowds building up too fast",
      "Blocked exits and routes",
      "Vehicles in pedestrian areas",
      "Incidents spotted late",
    ],
    solutions: ["crowd-and-occupancy", "restricted-zones", "vehicle-and-traffic", "person-down"],
    how: ["Drones over the venue on event days", "Temporary and fixed cameras", "A live view for the command post"],
  },
]

export function industryBySlug(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug)
}
