export const SERVICES = [
  { title: "Truck & Van Upfitting", path: "/services/truck-van-upfitting", short: "Upfitting" },
  { title: "Fleet Vehicle Customization", path: "/services/fleet-customization", short: "Fleet Customization" },
  { title: "Commercial Vehicle Accessories", path: "/services/commercial-accessories", short: "Accessories" },
  { title: "Manufacturer Representation", path: "/services/manufacturer-representation", short: "Manufacturer Rep" },
  { title: "Consulting & Advisory", path: "/services/consulting-advisory", short: "Consulting" },
  { title: "Industrial Marketing", path: "/services/industrial-marketing", short: "Marketing" },
  { title: "Industrial Photography", path: "/services/industrial-photography", short: "Photography" },
  { title: "Commercial Videography", path: "/services/commercial-videography", short: "Videography" },
  { title: "Commercial Media Production", path: "/services/media-production", short: "Media Production" },
] as const;

export type NavItem = { label: string; path: string; isServices?: boolean };
export const PRIMARY_NAV: NavItem[] = [
  { label: "Work", path: "/portfolio" },
  { label: "Services", path: "/services/truck-van-upfitting", isServices: true },
  { label: "Industries", path: "/industries" },
  { label: "Process", path: "/process" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export const INDUSTRIES = [
  { name: "Construction", desc: "Reinforced beds, tool storage, and rugged upfits built for the jobsite grind." },
  { name: "Utilities", desc: "Bucket, service, and line trucks configured for daily field operations." },
  { name: "Government", desc: "Compliance-first builds for federal, state, and agency procurement." },
  { name: "Municipal", desc: "Public works vehicles tuned for maintenance, parks, and sanitation." },
  { name: "Emergency Services", desc: "Command, rescue, and rapid-response builds engineered under pressure." },
  { name: "Telecommunications", desc: "Fiber, cellular, and tower service platforms with power and storage integration." },
  { name: "Energy", desc: "Oil, gas, and renewables field vehicles built for remote reliability." },
  { name: "Transportation", desc: "Custom cargo, hot-shot, and specialty transport configurations." },
  { name: "Agriculture", desc: "Ranch, farm, and ag-service builds ready for terrain and load." },
  { name: "Manufacturing", desc: "In-plant service and delivery upfits for OEMs and Tier suppliers." },
  { name: "Commercial Fleets", desc: "Standardized fleet programs that scale from ten units to a thousand." },
] as const;
