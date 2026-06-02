export interface Service {
  slug: string;
  name: string;
  shortDesc: string;
  description: string;
  includes: string[];
  tags: string[];
}

export const services: Service[] = [
  {
    slug: "3pl-third-party-logistics",
    name: "3PL – Third-Party Logistics",
    shortDesc: "End-to-end supply chain management — warehousing, fulfillment, transport, and returns.",
    description: "At Prime Logistics, our 3PL services are designed to be the intelligent backbone of your supply chain. We handle the entire logistics process—warehousing, inventory management, order fulfillment, transportation, and returns—so you can focus on growing your business. Our integrated systems ensure real-time tracking, optimized routing, and seamless coordination from origin to delivery. By acting as a strategic logistics partner, we help companies reduce costs, eliminate inefficiencies, and scale their operations with confidence.",
    includes: ["Warehousing & Storage", "Inventory Management", "Order Fulfillment", "Freight Forwarding", "Transportation & Distribution", "Reverse Logistics & Returns Management"],
    tags: ["Supply Chain", "Fulfillment", "Transport"]
  },
  {
    slug: "2pl-second-party-logistics",
    name: "2PL – Second-Party Logistics",
    shortDesc: "Direct carrier partnerships with dedicated transport lanes across Saudi Arabia.",
    description: "Our 2PL services provide direct carrier partnerships offering dedicated transport lanes, flexible scheduling, and cost-efficient delivery solutions across Saudi Arabia. We manage driver compliance, route optimization, and real-time tracking so you get full control without fleet ownership.",
    includes: ["Dedicated Transport Lanes", "Fleet Management", "Route Optimization", "Scheduled Pickups", "GPS Tracking", "Driver Compliance"],
    tags: ["Transport", "Carrier", "Fleet"]
  },
  {
    slug: "temperature-control-storage",
    name: "Temperature Control Storage",
    shortDesc: "Cold chain solutions for pharmaceuticals, food, and temperature-sensitive cargo.",
    description: "Prime Logistics operates state-of-the-art climate-controlled storage facilities for pharmaceuticals, food products, cosmetics, and other temperature-sensitive cargo. Our cold chain solutions ensure uninterrupted temperature maintenance from inbound receiving to final delivery — with continuous monitoring, compliance documentation, and rapid response protocols.",
    includes: ["Pharmaceutical-Grade Cold Rooms", "Food Grade Refrigeration", "Continuous Monitoring", "Compliance Documentation", "Cold Chain Transportation", "Emergency Response"],
    tags: ["Cold Chain", "Pharma", "Food Safety"]
  },
  {
    slug: "transportation",
    name: "Transportation",
    shortDesc: "GPS-tracked fleet covering every corner of Saudi Arabia — FTL, LTL, express.",
    description: "Our transportation network covers every corner of Saudi Arabia with a modern GPS-tracked fleet. We offer FTL, LTL, express, and scheduled delivery options. Every shipment is tracked in real-time with proof of delivery and full documentation.",
    includes: ["Full-Truckload (FTL)", "Less-Than-Truckload (LTL)", "Cross-Kingdom Freight", "Same-Day Express", "GPS Tracking", "Proof of Delivery"],
    tags: ["FTL", "LTL", "Express", "Nationwide"]
  },
  {
    slug: "packaging",
    name: "Packaging",
    shortDesc: "Custom packaging solutions for FMCG, industrial, pharma, and e-commerce.",
    description: "Our packaging team designs and executes custom solutions that protect your goods in transit while reinforcing your brand identity. We serve FMCG, industrial, pharmaceutical, and e-commerce sectors with retail-ready and heavy-duty options.",
    includes: ["Custom Box Design & Printing", "Retail-Ready Packaging", "E-commerce Packaging", "Industrial Wrapping", "Void Fill & Cushioning", "Kitting & Assembly"],
    tags: ["FMCG", "E-commerce", "Custom"]
  },
  {
    slug: "warehousing",
    name: "Warehousing",
    shortDesc: "Strategically located facilities with 24/7 security and WMS integration.",
    description: "Our warehousing services are engineered to provide maximum control, efficiency, and security for your inventory. Prime Logistics operates strategically located storage facilities equipped with modern infrastructure, inventory management systems, and 24/7 surveillance. With flexible storage options—racked, bulk, temperature-controlled, or specialized zones—we accommodate a variety of product types and sizes while ensuring quick accessibility and accurate inventory counts.",
    includes: ["Racked & Bulk Storage", "Temperature Zones", "WMS Integration", "24/7 Security & CCTV", "Cross-Docking", "Returns Management"],
    tags: ["Storage", "WMS", "Security"]
  },
  {
    slug: "pick-and-pack-services",
    name: "Pick and Pack Services",
    shortDesc: "Precision pick-and-pack for e-commerce and B2B — zero-error fulfillment.",
    description: "Our pick and pack operations are built for precision and speed. Whether you're an e-commerce brand shipping hundreds of daily orders or a B2B supplier managing large accounts, we handle every order with care — integrated with your inventory system for zero-error fulfillment.",
    includes: ["Single & Multi-Item Picking", "Custom Pack Configurations", "Barcode Scanning", "Kitting & Bundling", "Label Printing", "Same-Day Dispatch"],
    tags: ["E-commerce", "B2B", "Fulfillment"]
  }
];
