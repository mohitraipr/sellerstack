export interface Service {
  id: number;
  name: string;
  description: string;
  category: string;
  icon: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "onboarding",
    name: "Brand Setup & Onboarding",
    description: "Get your brand ready for marketplace success",
    icon: "Rocket",
    services: [
      { id: 1, name: "Brand Strategy & Positioning", description: "Define your brand's unique value proposition and market positioning for e-commerce success", category: "onboarding", icon: "Target" },
      { id: 2, name: "Business Registration Guidance", description: "Navigate the legal requirements for setting up your e-commerce business", category: "onboarding", icon: "FileCheck" },
      { id: 3, name: "Platform Account Setup", description: "Complete setup on Myntra, Flipkart, Amazon, Ajio, Shopify and more", category: "onboarding", icon: "Settings" },
      { id: 4, name: "GST/Tax Registration Support", description: "Get your GST registration and tax compliance sorted", category: "onboarding", icon: "Receipt" },
      { id: 5, name: "Seller Verification & Documentation", description: "Complete seller verification with all required documents", category: "onboarding", icon: "ShieldCheck" },
      { id: 6, name: "Bank Account & Payment Setup", description: "Configure payment gateways and bank account linking", category: "onboarding", icon: "CreditCard" },
      { id: 7, name: "Warehouse/Fulfillment Setup", description: "Set up your fulfillment centers and warehouse locations", category: "onboarding", icon: "Warehouse" },
      { id: 8, name: "Return Address Configuration", description: "Configure return addresses and reverse logistics", category: "onboarding", icon: "MapPin" },
      { id: 9, name: "Shipping Partner Onboarding", description: "Integrate with courier partners for seamless delivery", category: "onboarding", icon: "Truck" },
      { id: 10, name: "Brand Registry", description: "Register your brand on marketplaces for protection and enhanced features", category: "onboarding", icon: "Award" },
      { id: 11, name: "Storefront Design & Setup", description: "Design and set up your brand storefront on marketplaces", category: "onboarding", icon: "Store" },
      { id: 12, name: "Seller Agreement Review", description: "Review and understand marketplace seller agreements", category: "onboarding", icon: "FileText" },
      { id: 13, name: "Commission Structure Analysis", description: "Analyze and optimize marketplace commission structures", category: "onboarding", icon: "PieChart" },
      { id: 14, name: "Platform Policy Training", description: "Comprehensive training on marketplace policies and guidelines", category: "onboarding", icon: "GraduationCap" },
      { id: 15, name: "Initial Inventory Planning", description: "Plan your initial inventory and stock levels", category: "onboarding", icon: "Package" },
    ],
  },
  {
    id: "catalog",
    name: "Catalog & Product Management",
    description: "Create compelling product listings that convert",
    icon: "Package",
    services: [
      { id: 16, name: "Product Photography Direction", description: "Professional guidance for product photography that sells", category: "catalog", icon: "Camera" },
      { id: 17, name: "Image Editing & Background Removal", description: "Professional image editing and background removal services", category: "catalog", icon: "ImagePlus" },
      { id: 18, name: "Image Compliance & Optimization", description: "Ensure images meet marketplace requirements and are optimized", category: "catalog", icon: "CheckSquare" },
      { id: 19, name: "AI-Powered Title Generation", description: "Generate SEO-optimized titles using advanced AI", category: "catalog", icon: "Sparkles" },
      { id: 20, name: "AI-Powered Description Writing", description: "Create compelling product descriptions with AI assistance", category: "catalog", icon: "FileEdit" },
      { id: 21, name: "Keyword Research & SEO", description: "Research and implement keywords for better discoverability", category: "catalog", icon: "Search" },
      { id: 22, name: "Category & Subcategory Mapping", description: "Accurate categorization for maximum visibility", category: "catalog", icon: "FolderTree" },
      { id: 23, name: "Attribute & Specification Filling", description: "Complete product attributes and specifications", category: "catalog", icon: "ListChecks" },
      { id: 24, name: "Size Chart Creation", description: "Create standardized size charts for apparel and accessories", category: "catalog", icon: "Ruler" },
      { id: 25, name: "Variant Management", description: "Manage color, size, and other product variants", category: "catalog", icon: "Layers" },
      { id: 26, name: "Bulk Catalog Upload", description: "Mass upload products across multiple platforms", category: "catalog", icon: "Upload" },
      { id: 27, name: "Catalog Quality Audit", description: "Comprehensive audit of your product catalog quality", category: "catalog", icon: "ClipboardCheck" },
      { id: 28, name: "Content Localization", description: "Localize content for different regions and languages", category: "catalog", icon: "Globe" },
      { id: 29, name: "Brand Guidelines Compliance", description: "Ensure all content follows brand guidelines", category: "catalog", icon: "Bookmark" },
      { id: 30, name: "Product Tagging & Classification", description: "Accurate tagging for better searchability", category: "catalog", icon: "Tags" },
      { id: 31, name: "Catalog Enrichment", description: "Enrich existing catalogs with additional data", category: "catalog", icon: "Wand2" },
      { id: 32, name: "Image Resizing for Platforms", description: "Resize images to meet each platform's requirements", category: "catalog", icon: "Crop" },
      { id: 33, name: "360° View Setup", description: "Set up 360-degree product views for enhanced engagement", category: "catalog", icon: "RotateCw" },
      { id: 34, name: "Video Content Creation", description: "Create product videos for better conversion", category: "catalog", icon: "Video" },
      { id: 35, name: "A+ Content Creation", description: "Enhanced brand content for premium product pages", category: "catalog", icon: "Star" },
    ],
  },
  {
    id: "pricing",
    name: "Pricing & Inventory",
    description: "Optimize pricing and manage stock efficiently",
    icon: "DollarSign",
    services: [
      { id: 36, name: "Competitive Pricing Analysis", description: "Analyze competitor pricing to stay competitive", category: "pricing", icon: "TrendingUp" },
      { id: 37, name: "Dynamic Pricing Strategy", description: "Implement dynamic pricing based on market conditions", category: "pricing", icon: "Zap" },
      { id: 38, name: "Price Monitoring & Alerts", description: "Monitor competitor prices with automated alerts", category: "pricing", icon: "Bell" },
      { id: 39, name: "Margin Calculation & Optimization", description: "Calculate and optimize profit margins across channels", category: "pricing", icon: "Calculator" },
      { id: 40, name: "Bulk Price Update Automation", description: "Automate price updates across all platforms", category: "pricing", icon: "RefreshCw" },
      { id: 41, name: "Multi-Channel Inventory Sync", description: "Synchronize inventory across all sales channels", category: "pricing", icon: "GitMerge" },
      { id: 42, name: "Stock Level Monitoring", description: "Real-time monitoring of stock levels", category: "pricing", icon: "Eye" },
      { id: 43, name: "Low Stock Alerts", description: "Automated alerts for low stock situations", category: "pricing", icon: "AlertTriangle" },
      { id: 44, name: "Dead Stock Identification", description: "Identify and manage slow-moving inventory", category: "pricing", icon: "Archive" },
      { id: 45, name: "Inventory Forecasting", description: "Predict inventory needs using historical data", category: "pricing", icon: "BarChart3" },
      { id: 46, name: "Reorder Point Optimization", description: "Optimize when to reorder products", category: "pricing", icon: "Repeat" },
      { id: 47, name: "SKU Rationalization", description: "Optimize your SKU portfolio for better performance", category: "pricing", icon: "Filter" },
    ],
  },
  {
    id: "marketplace",
    name: "Marketplace Integration",
    description: "Connect and sell on multiple platforms",
    icon: "Store",
    services: [
      { id: 48, name: "Shopify Store Setup", description: "Complete Shopify store setup and customization", category: "marketplace", icon: "ShoppingBag" },
      { id: 49, name: "Myntra Seller Integration", description: "Full integration with Myntra seller portal", category: "marketplace", icon: "Building" },
      { id: 50, name: "Flipkart Seller Hub Setup", description: "Set up and optimize your Flipkart seller account", category: "marketplace", icon: "Building2" },
      { id: 51, name: "Amazon Seller Central", description: "Amazon seller account setup and optimization", category: "marketplace", icon: "Globe2" },
      { id: 52, name: "Ajio Partner Portal", description: "Complete Ajio partner portal integration", category: "marketplace", icon: "Briefcase" },
      { id: 53, name: "Other Marketplace Setup", description: "Nykaa, Meesho, and other platform integrations", category: "marketplace", icon: "Plus" },
      { id: 54, name: "Multi-Channel Listing Sync", description: "Synchronize listings across all channels", category: "marketplace", icon: "Share2" },
      { id: 55, name: "API Integrations", description: "Custom API integrations and middleware development", category: "marketplace", icon: "Code" },
      { id: 56, name: "ERP-Marketplace Connection", description: "Connect your ERP system with marketplaces", category: "marketplace", icon: "Link" },
      { id: 57, name: "Order Routing Configuration", description: "Set up intelligent order routing rules", category: "marketplace", icon: "Route" },
    ],
  },
  {
    id: "orders",
    name: "Order Management",
    description: "Streamline order processing and fulfillment",
    icon: "ClipboardList",
    services: [
      { id: 58, name: "Order Processing Automation", description: "Automate order processing workflows", category: "orders", icon: "Cog" },
      { id: 59, name: "Order Confirmation Workflows", description: "Set up automated order confirmation systems", category: "orders", icon: "CheckCircle" },
      { id: 60, name: "Invoice Generation", description: "GST-compliant automated invoice generation", category: "orders", icon: "FileSpreadsheet" },
      { id: 61, name: "Shipping Label Automation", description: "Automated shipping label generation", category: "orders", icon: "Printer" },
      { id: 62, name: "Packing Slip Generation", description: "Generate packing slips for orders", category: "orders", icon: "FileBox" },
      { id: 63, name: "Manifest Creation", description: "Create and upload shipping manifests", category: "orders", icon: "FileStack" },
      { id: 64, name: "Real-Time Tracking Integration", description: "Integrate real-time order tracking", category: "orders", icon: "Navigation" },
      { id: 65, name: "Delivery Confirmation", description: "Automated delivery confirmation handling", category: "orders", icon: "PackageCheck" },
      { id: 66, name: "COD Management", description: "Manage cash on delivery orders efficiently", category: "orders", icon: "Banknote" },
      { id: 67, name: "Order Cancellation Workflows", description: "Handle order cancellations smoothly", category: "orders", icon: "XCircle" },
      { id: 68, name: "Split Shipment Handling", description: "Manage orders with split shipments", category: "orders", icon: "GitBranch" },
      { id: 69, name: "Pre-Order Management", description: "Handle pre-orders and backorders", category: "orders", icon: "Clock" },
    ],
  },
  {
    id: "shipping",
    name: "Shipping & Logistics",
    description: "Optimize delivery and reduce shipping costs",
    icon: "Truck",
    services: [
      { id: 70, name: "Courier Partner Integration", description: "Integrate with multiple courier partners", category: "shipping", icon: "Boxes" },
      { id: 71, name: "Shipping Rate Negotiation", description: "Negotiate better shipping rates", category: "shipping", icon: "HandCoins" },
      { id: 72, name: "Pickup Scheduling Automation", description: "Automate pickup scheduling with couriers", category: "shipping", icon: "Calendar" },
      { id: 73, name: "Delivery Tracking Dashboard", description: "Centralized dashboard for tracking all deliveries", category: "shipping", icon: "MapPinned" },
      { id: 74, name: "RTO Management", description: "Manage Return to Origin shipments efficiently", category: "shipping", icon: "RotateCcw" },
      { id: 75, name: "Pickup Reattempt Automation", description: "Automate pickup reattempts for failed pickups", category: "shipping", icon: "RefreshCcw" },
      { id: 76, name: "NDR Handling", description: "Handle Non-Delivery Reports effectively", category: "shipping", icon: "AlertCircle" },
      { id: 77, name: "Delivery SLA Monitoring", description: "Monitor and maintain delivery SLAs", category: "shipping", icon: "Timer" },
      { id: 78, name: "Last-Mile Optimization", description: "Optimize last-mile delivery operations", category: "shipping", icon: "MapPin" },
      { id: 79, name: "Logistics Cost Analysis", description: "Analyze and reduce logistics costs", category: "shipping", icon: "LineChart" },
    ],
  },
  {
    id: "returns",
    name: "Returns & Reverse Logistics",
    description: "Handle returns professionally and efficiently",
    icon: "Package",
    services: [
      { id: 80, name: "Return Request Automation", description: "Automate return request handling", category: "returns", icon: "ArrowLeftRight" },
      { id: 81, name: "Return Pickup Coordination", description: "Coordinate return pickups with couriers", category: "returns", icon: "PackageMinus" },
      { id: 82, name: "Quality Check Processing", description: "GRN processing and quality verification", category: "returns", icon: "ScanSearch" },
      { id: 83, name: "Refund Processing Automation", description: "Automate refund processing workflows", category: "returns", icon: "BadgeDollarSign" },
      { id: 84, name: "Exchange Management", description: "Handle product exchanges efficiently", category: "returns", icon: "ArrowRightLeft" },
      { id: 85, name: "Return Reason Analysis", description: "Analyze return reasons for improvements", category: "returns", icon: "BarChart" },
      { id: 86, name: "CCTV Video Tracking", description: "Track and manage CCTV footage for disputes", category: "returns", icon: "Cctv" },
      { id: 87, name: "Reverse Logistics Optimization", description: "Optimize reverse logistics operations", category: "returns", icon: "Workflow" },
      { id: 88, name: "Return Fraud Detection", description: "Detect and prevent return fraud", category: "returns", icon: "ShieldAlert" },
      { id: 89, name: "Customer Return Portal", description: "Set up self-service return portals", category: "returns", icon: "LayoutDashboard" },
    ],
  },
  {
    id: "payments",
    name: "Payments & Finance",
    description: "Manage finances and maximize profitability",
    icon: "Wallet",
    services: [
      { id: 90, name: "Payment Gateway Integration", description: "Integrate multiple payment gateways", category: "payments", icon: "CreditCard" },
      { id: 91, name: "Settlement Tracking", description: "Track settlements from all marketplaces", category: "payments", icon: "FileCheck2" },
      { id: 92, name: "Commission Calculation", description: "Calculate marketplace commissions accurately", category: "payments", icon: "Percent" },
      { id: 93, name: "Payout Monitoring", description: "Monitor and track all payouts", category: "payments", icon: "CircleDollarSign" },
      { id: 94, name: "GST Filing Support", description: "Support for GST filing and compliance", category: "payments", icon: "FileDigit" },
      { id: 95, name: "TDS/TCS Management", description: "Manage TDS and TCS deductions", category: "payments", icon: "Receipt" },
      { id: 96, name: "Financial Dashboards", description: "Real-time financial reporting dashboards", category: "payments", icon: "Activity" },
      { id: 97, name: "Dispute Handling", description: "Handle payment disputes and chargebacks", category: "payments", icon: "MessageSquareWarning" },
      { id: 98, name: "Multi-Currency Support", description: "Support for international transactions", category: "payments", icon: "Coins" },
      { id: 99, name: "Invoice Reconciliation", description: "Reconcile invoices across platforms", category: "payments", icon: "BookCheck" },
    ],
  },
  {
    id: "customer",
    name: "Customer Service",
    description: "Deliver exceptional customer experiences",
    icon: "Headphones",
    services: [
      { id: 100, name: "Ticket Management System", description: "Set up and manage customer support tickets", category: "customer", icon: "Ticket" },
      { id: 101, name: "Customer Query Automation", description: "Automate common customer queries", category: "customer", icon: "Bot" },
      { id: 102, name: "Review Management", description: "Manage and respond to customer reviews", category: "customer", icon: "Star" },
      { id: 103, name: "Feedback Analysis", description: "Analyze customer feedback for insights", category: "customer", icon: "MessageSquare" },
      { id: 104, name: "Complaint Resolution", description: "Efficient complaint resolution workflows", category: "customer", icon: "HeartHandshake" },
      { id: 105, name: "Escalation Management", description: "Handle escalated customer issues", category: "customer", icon: "AlertOctagon" },
      { id: 106, name: "Communication Templates", description: "Create templates for customer communication", category: "customer", icon: "Mail" },
      { id: 107, name: "NPS Tracking", description: "Track Net Promoter Score and satisfaction", category: "customer", icon: "ThumbsUp" },
    ],
  },
  {
    id: "marketing",
    name: "Marketing & Promotions",
    description: "Drive sales with effective marketing",
    icon: "Megaphone",
    services: [
      { id: 108, name: "Sale Event Participation", description: "Participate in marketplace sale events", category: "marketing", icon: "CalendarCheck" },
      { id: 109, name: "Flash Sale Management", description: "Plan and execute flash sales", category: "marketing", icon: "Zap" },
      { id: 110, name: "Coupon & Discount Creation", description: "Create and manage promotional coupons", category: "marketing", icon: "BadgePercent" },
      { id: 111, name: "Banner & Creative Design", description: "Design promotional banners and creatives", category: "marketing", icon: "Palette" },
      { id: 112, name: "Social Media Marketing", description: "Social media strategy and execution", category: "marketing", icon: "Share2" },
      { id: 113, name: "Influencer Campaigns", description: "Plan and coordinate influencer campaigns", category: "marketing", icon: "Users" },
      { id: 114, name: "Email Marketing Automation", description: "Set up automated email campaigns", category: "marketing", icon: "Mail" },
      { id: 115, name: "SMS & Push Notifications", description: "Mobile marketing through SMS and push", category: "marketing", icon: "Smartphone" },
      { id: 116, name: "Sponsored Ads Management", description: "Manage marketplace sponsored ads", category: "marketing", icon: "Target" },
      { id: 117, name: "Cross-Sell & Upsell Setup", description: "Set up cross-selling and upselling", category: "marketing", icon: "ArrowUpRight" },
    ],
  },
  {
    id: "analytics",
    name: "Analytics & Reporting",
    description: "Make data-driven decisions",
    icon: "BarChart3",
    services: [
      { id: 118, name: "Sales Analytics Dashboard", description: "Comprehensive sales analytics", category: "analytics", icon: "LineChart" },
      { id: 119, name: "Performance KPI Tracking", description: "Track key performance indicators", category: "analytics", icon: "Gauge" },
      { id: 120, name: "Conversion Optimization", description: "Optimize for better conversion rates", category: "analytics", icon: "TrendingUp" },
      { id: 121, name: "Traffic Analysis", description: "Analyze traffic sources and patterns", category: "analytics", icon: "Network" },
      { id: 122, name: "Competitor Benchmarking", description: "Benchmark against competitors", category: "analytics", icon: "Scale" },
      { id: 123, name: "Market Trend Reports", description: "Stay updated with market trends", category: "analytics", icon: "Newspaper" },
      { id: 124, name: "SKU Performance Analysis", description: "Analyze performance at SKU level", category: "analytics", icon: "PackageSearch" },
      { id: 125, name: "Category Insights", description: "Deep insights into category performance", category: "analytics", icon: "FolderKanban" },
      { id: 126, name: "Revenue Forecasting", description: "Predict future revenue trends", category: "analytics", icon: "TrendingUp" },
      { id: 127, name: "Custom Report Generation", description: "Generate custom reports as needed", category: "analytics", icon: "FileBarChart" },
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Operations",
    description: "Streamline production and operations",
    icon: "Factory",
    services: [
      { id: 128, name: "Production Planning", description: "Plan and track production schedules", category: "manufacturing", icon: "Calendar" },
      { id: 129, name: "Fabric Management", description: "Track fabric and raw material inventory", category: "manufacturing", icon: "Scissors" },
      { id: 130, name: "Cutting Operations", description: "Manage cutting operations and tracking", category: "manufacturing", icon: "Layers" },
      { id: 131, name: "Stitching Workflow", description: "Track stitching operations and progress", category: "manufacturing", icon: "Needle" },
      { id: 132, name: "Finishing & QC", description: "Quality control and finishing processes", category: "manufacturing", icon: "CheckCircle2" },
      { id: 133, name: "Washing Management", description: "Manage washing operations for garments", category: "manufacturing", icon: "Droplets" },
      { id: 134, name: "Packaging Optimization", description: "Optimize packaging processes", category: "manufacturing", icon: "BoxSelect" },
      { id: 135, name: "Warehouse Management", description: "Complete warehouse management system", category: "manufacturing", icon: "Warehouse" },
      { id: 136, name: "Attendance & Payroll", description: "Employee attendance and payroll management", category: "manufacturing", icon: "Users2" },
      { id: 137, name: "Dispatch & Challan", description: "Dispatch management and challan generation", category: "manufacturing", icon: "Send" },
    ],
  },
  {
    id: "technology",
    name: "Technology & Automation",
    description: "Custom tech solutions for your business",
    icon: "Code",
    services: [
      { id: 138, name: "Custom Tool Development", description: "Build custom tools for your specific needs", category: "technology", icon: "Wrench" },
      { id: 139, name: "Browser Automation Scripts", description: "Automate repetitive browser tasks", category: "technology", icon: "Bot" },
      { id: 140, name: "Bulk Data Processing", description: "Process large datasets efficiently", category: "technology", icon: "Database" },
      { id: 141, name: "AI/ML Model Integration", description: "Integrate AI and machine learning solutions", category: "technology", icon: "Brain" },
      { id: 142, name: "Chatbot Development", description: "Build intelligent chatbots for support", category: "technology", icon: "MessageCircle" },
      { id: 143, name: "ERP Implementation", description: "Implement custom ERP solutions", category: "technology", icon: "Building2" },
      { id: 144, name: "Workflow Automation", description: "Automate business workflows end-to-end", category: "technology", icon: "Workflow" },
      { id: 145, name: "Legacy System Migration", description: "Migrate from legacy systems to modern platforms", category: "technology", icon: "ArrowRightFromLine" },
    ],
  },
];

export const getAllServices = (): Service[] => {
  return serviceCategories.flatMap((category) => category.services);
};

export const getServicesByCategory = (categoryId: string): Service[] => {
  const category = serviceCategories.find((c) => c.id === categoryId);
  return category ? category.services : [];
};

export const searchServices = (query: string): Service[] => {
  const lowerQuery = query.toLowerCase();
  return getAllServices().filter(
    (service) =>
      service.name.toLowerCase().includes(lowerQuery) ||
      service.description.toLowerCase().includes(lowerQuery)
  );
};

export const getTotalServiceCount = (): number => {
  return getAllServices().length;
};
