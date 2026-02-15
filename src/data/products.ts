export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  status: "coming-soon" | "beta" | "live";
  icon: string;
  gradient: string;
}

export const products: Product[] = [
  {
    id: "catalog-ai",
    name: "CatalogAI",
    tagline: "AI-Powered Catalog Enhancement",
    description:
      "Transform your product listings with AI-generated titles, descriptions, and optimized attributes. Boost discoverability and conversions across all marketplaces.",
    features: [
      "GPT-4 powered title optimization",
      "Compelling description generation",
      "Automatic attribute extraction",
      "Multi-platform formatting",
      "Bulk processing support",
      "SEO keyword integration",
    ],
    status: "coming-soon",
    icon: "Sparkles",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: "price-sync",
    name: "PriceSync",
    tagline: "Marketplace Pricing Automation",
    description:
      "Automatically sync and optimize prices across Myntra, Flipkart, Amazon, and more. Stay competitive with dynamic pricing and real-time monitoring.",
    features: [
      "Multi-platform price sync",
      "Competitor price monitoring",
      "Dynamic pricing rules",
      "Bulk price updates",
      "Margin protection",
      "Price history tracking",
    ],
    status: "coming-soon",
    icon: "RefreshCw",
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    id: "return-flow",
    name: "ReturnFlow",
    tagline: "Returns & GRN Management",
    description:
      "Streamline your entire returns process from request to refund. Track GRNs, manage reverse logistics, and reduce return-related losses.",
    features: [
      "Automated GRN processing",
      "Return tracking dashboard",
      "Quality check workflows",
      "Refund automation",
      "Return fraud detection",
      "CCTV footage linking",
    ],
    status: "coming-soon",
    icon: "Package",
    gradient: "from-orange-500 to-red-600",
  },
  {
    id: "production-erp",
    name: "ProductionERP",
    tagline: "Manufacturing Tracking System",
    description:
      "Complete production management from cutting to dispatch. Track lots, manage stages, and monitor employee productivity in real-time.",
    features: [
      "Multi-stage production tracking",
      "Lot and receipt management",
      "Employee attendance & payroll",
      "Fabric inventory tracking",
      "Quality control integration",
      "Dispatch & challan generation",
    ],
    status: "coming-soon",
    icon: "Factory",
    gradient: "from-green-500 to-emerald-600",
  },
];
