export interface ServicePricing {
  startingPrice: number;
  unit: string;
  bulkPrice?: number;
  bulkUnit?: string;
  enterpriseAvailable: boolean;
}

export interface EnhancedService {
  id: number;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: string;
  categorySlug: string;
  icon: string;
  pricing: ServicePricing;
  problems: string[];
  solutions: string[];
  process: { step: number; title: string; description: string }[];
  deliverables: string[];
  timeline: string;
  relatedServices: number[];
}

export interface EnhancedCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  tagline: string;
  icon: string;
  color: string;
  services: EnhancedService[];
}

export const enhancedCategories: EnhancedCategory[] = [
  {
    id: "onboarding",
    slug: "onboarding",
    name: "Brand Setup & Onboarding",
    description: "Get your brand marketplace-ready in days, not weeks",
    tagline: "From zero to selling on every major platform",
    icon: "Rocket",
    color: "from-emerald-500 to-teal-600",
    services: [
      {
        id: 1,
        name: "Brand Strategy & Positioning",
        slug: "brand-strategy",
        tagline: "Define your brand's winning position in the marketplace",
        description: "Stand out from thousands of sellers with a clear brand identity that attracts your ideal customers and commands premium pricing.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "Target",
        pricing: { startingPrice: 15000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Your products look like every other seller's listings",
          "Customers don't remember your brand after purchase",
          "You're competing only on price, hurting your margins",
          "No clear differentiation from competitors"
        ],
        solutions: [
          "Define your unique value proposition that resonates with buyers",
          "Create brand guidelines for consistent marketplace presence",
          "Identify your target customer segments and their needs",
          "Develop pricing strategy that protects your margins"
        ],
        process: [
          { step: 1, title: "Discovery Call", description: "Understand your products, competition, and goals" },
          { step: 2, title: "Market Analysis", description: "Research competitors and identify opportunities" },
          { step: 3, title: "Strategy Development", description: "Create your brand positioning and guidelines" },
          { step: 4, title: "Implementation Plan", description: "Actionable roadmap for marketplace success" }
        ],
        deliverables: ["Brand positioning document", "Competitor analysis report", "Target customer profiles", "Pricing strategy", "90-day action plan"],
        timeline: "5-7 business days",
        relatedServices: [11, 2, 14]
      },
      {
        id: 2,
        name: "Business Registration Guidance",
        slug: "business-registration",
        tagline: "Get legally ready to sell on any marketplace",
        description: "Navigate the paperwork maze and get your business registered correctly the first time, avoiding costly mistakes and delays.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "FileCheck",
        pricing: { startingPrice: 5000, unit: "one-time", enterpriseAvailable: false },
        problems: [
          "Confused about which business structure to choose",
          "Stuck in paperwork and government processes",
          "Worried about compliance and legal issues",
          "Delayed marketplace onboarding due to missing documents"
        ],
        solutions: [
          "Clear guidance on business structure (Proprietorship, LLP, Pvt Ltd)",
          "Complete checklist of required documents",
          "Step-by-step registration assistance",
          "Ensure compliance from day one"
        ],
        process: [
          { step: 1, title: "Consultation", description: "Assess your business needs and recommend structure" },
          { step: 2, title: "Documentation", description: "Prepare all required documents and applications" },
          { step: 3, title: "Filing", description: "Guide through government portal submissions" },
          { step: 4, title: "Verification", description: "Ensure all registrations are complete and valid" }
        ],
        deliverables: ["Business structure recommendation", "Document checklist", "Registration guidance", "Compliance checklist"],
        timeline: "3-5 business days",
        relatedServices: [4, 5, 6]
      },
      {
        id: 3,
        name: "Platform Account Setup",
        slug: "platform-account-setup",
        tagline: "Go live on Myntra, Flipkart, Amazon & more",
        description: "Skip the trial and error. We've set up hundreds of seller accounts and know exactly what each platform needs for quick approval.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "Settings",
        pricing: { startingPrice: 3000, unit: "per platform", enterpriseAvailable: true },
        problems: [
          "Application rejected multiple times without clear reason",
          "Spending weeks waiting for approval",
          "Confused by different requirements for each platform",
          "Missing documents causing delays"
        ],
        solutions: [
          "Pre-verified document preparation for each platform",
          "Application submission with correct information",
          "Follow-up with platform support if needed",
          "Account configuration for optimal performance"
        ],
        process: [
          { step: 1, title: "Document Review", description: "Check and prepare all platform-specific documents" },
          { step: 2, title: "Application Filing", description: "Submit complete application with correct details" },
          { step: 3, title: "Approval Follow-up", description: "Track status and resolve any queries" },
          { step: 4, title: "Account Setup", description: "Configure settings, policies, and preferences" }
        ],
        deliverables: ["Platform-ready documents", "Submitted applications", "Approved seller accounts", "Account configuration"],
        timeline: "7-14 business days per platform",
        relatedServices: [48, 49, 50, 51, 52]
      },
      {
        id: 4,
        name: "GST/Tax Registration Support",
        slug: "gst-registration",
        tagline: "Get GST compliant without the headache",
        description: "Marketplace selling requires GST registration. We handle the paperwork so you can focus on your products.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "Receipt",
        pricing: { startingPrice: 2500, unit: "one-time", enterpriseAvailable: false },
        problems: [
          "Can't sell on marketplaces without GST",
          "Confused about GSTIN requirements",
          "Worried about making filing mistakes",
          "Don't know which returns to file"
        ],
        solutions: [
          "Complete GST registration assistance",
          "Correct HSN code mapping for your products",
          "Guidance on monthly/quarterly filing",
          "Compliance setup from day one"
        ],
        process: [
          { step: 1, title: "Document Collection", description: "Gather all required KYC and business documents" },
          { step: 2, title: "Application", description: "File GST application on government portal" },
          { step: 3, title: "Verification", description: "Handle ARN tracking and any queries" },
          { step: 4, title: "Setup", description: "Configure GST details on all marketplaces" }
        ],
        deliverables: ["GST registration certificate", "HSN code mapping", "Filing calendar", "Platform GST configuration"],
        timeline: "7-15 business days",
        relatedServices: [94, 95, 99]
      },
      {
        id: 5,
        name: "Seller Verification & Documentation",
        slug: "seller-verification",
        tagline: "Pass platform verification on the first attempt",
        description: "Each marketplace has different verification requirements. We ensure your documents pass scrutiny without back-and-forth.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "ShieldCheck",
        pricing: { startingPrice: 2000, unit: "per platform", enterpriseAvailable: true },
        problems: [
          "Documents rejected for unclear reasons",
          "Multiple re-submissions wasting time",
          "Different formats required by each platform",
          "Address proof or identity verification failing"
        ],
        solutions: [
          "Document audit before submission",
          "Platform-specific formatting and requirements",
          "Pre-verification checklist completion",
          "Resubmission support if needed"
        ],
        process: [
          { step: 1, title: "Audit", description: "Review all your existing documents" },
          { step: 2, title: "Preparation", description: "Format and organize for each platform" },
          { step: 3, title: "Submission", description: "Upload to verification portals" },
          { step: 4, title: "Follow-up", description: "Handle any verification queries" }
        ],
        deliverables: ["Verified document set", "Platform submissions", "Verification status tracking", "Issue resolution"],
        timeline: "3-7 business days",
        relatedServices: [3, 6, 10]
      },
      {
        id: 6,
        name: "Bank Account & Payment Setup",
        slug: "payment-setup",
        tagline: "Get paid faster with correct payment configuration",
        description: "Avoid payment delays and failed settlements with properly configured bank accounts and payment gateway integration.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "CreditCard",
        pricing: { startingPrice: 1500, unit: "one-time", enterpriseAvailable: false },
        problems: [
          "Settlements failing due to incorrect bank details",
          "Payment gateway rejecting your account",
          "Confused about which documents banks need",
          "Delays in receiving your first payout"
        ],
        solutions: [
          "Bank account verification for marketplace selling",
          "Correct IFSC and account configuration",
          "Payment gateway application support",
          "Settlement cycle optimization"
        ],
        process: [
          { step: 1, title: "Bank Verification", description: "Verify your account is marketplace-compatible" },
          { step: 2, title: "Configuration", description: "Set up correct details on all platforms" },
          { step: 3, title: "Gateway Setup", description: "Configure payment gateways if needed" },
          { step: 4, title: "Test Settlement", description: "Verify payments are flowing correctly" }
        ],
        deliverables: ["Verified bank configuration", "Payment gateway setup", "Settlement verification", "Payout calendar"],
        timeline: "1-3 business days",
        relatedServices: [90, 91, 93]
      },
      {
        id: 7,
        name: "Warehouse/Fulfillment Setup",
        slug: "warehouse-setup",
        tagline: "Set up fulfillment that scales with your growth",
        description: "Whether it's your garage or a 3PL warehouse, we configure your fulfillment locations for seamless order processing.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "Warehouse",
        pricing: { startingPrice: 10000, unit: "per location", enterpriseAvailable: true },
        problems: [
          "Orders assigned to wrong pickup location",
          "Courier not picking up from your area",
          "Inventory scattered across locations without tracking",
          "High shipping costs due to poor location setup"
        ],
        solutions: [
          "Pincode serviceability analysis",
          "Optimal warehouse location strategy",
          "Multi-location inventory configuration",
          "Courier partner mapping per location"
        ],
        process: [
          { step: 1, title: "Location Analysis", description: "Assess your fulfillment locations and serviceability" },
          { step: 2, title: "Platform Setup", description: "Configure locations on all marketplaces" },
          { step: 3, title: "Courier Mapping", description: "Assign best courier partners per location" },
          { step: 4, title: "Inventory Sync", description: "Set up location-wise inventory tracking" }
        ],
        deliverables: ["Location configuration", "Serviceability report", "Courier mapping", "Inventory setup"],
        timeline: "3-5 business days",
        relatedServices: [70, 72, 135]
      },
      {
        id: 8,
        name: "Return Address Configuration",
        slug: "return-address-setup",
        tagline: "Handle returns without the chaos",
        description: "Properly configured return addresses prevent lost packages, failed pickups, and angry customers.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "MapPin",
        pricing: { startingPrice: 1000, unit: "per platform", enterpriseAvailable: false },
        problems: [
          "Returns going to wrong address",
          "Courier unable to deliver returns",
          "RTO (Return to Origin) pile-up",
          "Different address formats causing confusion"
        ],
        solutions: [
          "Standardized return address across platforms",
          "Pincode verification for return serviceability",
          "Address format optimization",
          "Return pickup coordination setup"
        ],
        process: [
          { step: 1, title: "Address Audit", description: "Review current return address configuration" },
          { step: 2, title: "Serviceability Check", description: "Verify courier pickup at return locations" },
          { step: 3, title: "Configuration", description: "Set up consistent addresses across platforms" },
          { step: 4, title: "Testing", description: "Verify return flow works correctly" }
        ],
        deliverables: ["Configured return addresses", "Serviceability confirmation", "Return process documentation"],
        timeline: "1-2 business days",
        relatedServices: [80, 81, 74]
      },
      {
        id: 9,
        name: "Shipping Partner Onboarding",
        slug: "shipping-partner-onboarding",
        tagline: "Ship with the best couriers at the best rates",
        description: "Connect with reliable courier partners and negotiate better rates based on your projected volume.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "Truck",
        pricing: { startingPrice: 5000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "High shipping costs eating into margins",
          "Courier partners not reliable in your areas",
          "Don't know which courier to use for which zone",
          "No negotiating power as a new seller"
        ],
        solutions: [
          "Multi-courier partner evaluation and onboarding",
          "Rate negotiation based on volume projections",
          "Zone-wise courier assignment for best performance",
          "API integration with your systems"
        ],
        process: [
          { step: 1, title: "Requirement Analysis", description: "Understand your shipping needs and volumes" },
          { step: 2, title: "Partner Selection", description: "Identify best courier partners for your profile" },
          { step: 3, title: "Onboarding", description: "Complete partner registration and agreements" },
          { step: 4, title: "Integration", description: "Connect partners with your marketplace accounts" }
        ],
        deliverables: ["Courier partner accounts", "Negotiated rate cards", "Zone mapping", "Integration setup"],
        timeline: "5-10 business days",
        relatedServices: [70, 71, 72]
      },
      {
        id: 10,
        name: "Brand Registry on Marketplaces",
        slug: "brand-registry",
        tagline: "Protect your brand and unlock premium features",
        description: "Register your brand on marketplaces to prevent counterfeits, get enhanced listings, and access brand analytics.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "Award",
        pricing: { startingPrice: 8000, unit: "per platform", enterpriseAvailable: true },
        problems: [
          "Other sellers listing under your brand name",
          "No access to A+ content or brand analytics",
          "Can't report counterfeit products",
          "Missing out on brand protection features"
        ],
        solutions: [
          "Trademark application guidance (if needed)",
          "Brand registry application on each platform",
          "Brand store setup and optimization",
          "Access to brand protection tools"
        ],
        process: [
          { step: 1, title: "Eligibility Check", description: "Verify trademark status and requirements" },
          { step: 2, title: "Application", description: "Submit brand registry applications" },
          { step: 3, title: "Approval", description: "Follow up and handle any queries" },
          { step: 4, title: "Setup", description: "Configure brand store and features" }
        ],
        deliverables: ["Brand registry approval", "Brand store setup", "Protection tools access", "Brand analytics"],
        timeline: "14-30 business days",
        relatedServices: [11, 35, 1]
      },
      {
        id: 11,
        name: "Storefront Design & Setup",
        slug: "storefront-design",
        tagline: "Your brand's home on every marketplace",
        description: "Create a professional brand storefront that builds trust and showcases your complete catalog effectively.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "Store",
        pricing: { startingPrice: 15000, unit: "per platform", enterpriseAvailable: true },
        problems: [
          "Generic seller page that doesn't build trust",
          "Products scattered without organization",
          "No brand story or visual identity",
          "Missing cross-selling opportunities"
        ],
        solutions: [
          "Custom brand store design and layout",
          "Category and collection organization",
          "Banner and visual asset creation",
          "Cross-selling and upselling setup"
        ],
        process: [
          { step: 1, title: "Brand Review", description: "Understand your brand identity and goals" },
          { step: 2, title: "Design", description: "Create storefront layout and visuals" },
          { step: 3, title: "Setup", description: "Build and publish the brand store" },
          { step: 4, title: "Optimization", description: "Test and refine for conversions" }
        ],
        deliverables: ["Brand store design", "Banner assets", "Category structure", "Published storefront"],
        timeline: "5-7 business days",
        relatedServices: [1, 10, 111]
      },
      {
        id: 12,
        name: "Seller Agreement Review",
        slug: "agreement-review",
        tagline: "Know your rights and obligations before signing",
        description: "Understand the fine print of marketplace seller agreements to avoid surprises with fees, policies, and restrictions.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "FileText",
        pricing: { startingPrice: 3000, unit: "per agreement", enterpriseAvailable: false },
        problems: [
          "Hidden fees you didn't know about",
          "Restrictive policies affecting your business",
          "Unclear terms about returns and penalties",
          "Don't understand the legal jargon"
        ],
        solutions: [
          "Plain-language explanation of key terms",
          "Fee structure breakdown",
          "Policy summary for your category",
          "Risk assessment and recommendations"
        ],
        process: [
          { step: 1, title: "Document Collection", description: "Get seller agreement documents" },
          { step: 2, title: "Analysis", description: "Review all terms and conditions" },
          { step: 3, title: "Summary", description: "Create plain-language explanation" },
          { step: 4, title: "Consultation", description: "Discuss key points and recommendations" }
        ],
        deliverables: ["Agreement summary", "Fee breakdown", "Policy highlights", "Risk assessment"],
        timeline: "2-3 business days",
        relatedServices: [13, 14, 92]
      },
      {
        id: 13,
        name: "Commission Structure Analysis",
        slug: "commission-analysis",
        tagline: "Know exactly how much you'll make per sale",
        description: "Calculate your true profit margins after all marketplace fees, commissions, and charges across different platforms.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "PieChart",
        pricing: { startingPrice: 5000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Surprised by low payouts after fees",
          "Don't know actual margin per product",
          "Different fees on different platforms",
          "Can't compare profitability across channels"
        ],
        solutions: [
          "Platform-wise fee structure mapping",
          "Category-specific commission calculation",
          "True margin calculator per SKU",
          "Multi-platform profitability comparison"
        ],
        process: [
          { step: 1, title: "Data Collection", description: "Gather your product costs and prices" },
          { step: 2, title: "Fee Mapping", description: "Document all platform fees and charges" },
          { step: 3, title: "Calculation", description: "Build SKU-level margin calculator" },
          { step: 4, title: "Analysis", description: "Identify optimization opportunities" }
        ],
        deliverables: ["Fee structure document", "Margin calculator", "Platform comparison", "Optimization recommendations"],
        timeline: "3-5 business days",
        relatedServices: [39, 92, 36]
      },
      {
        id: 14,
        name: "Platform Policy Training",
        slug: "policy-training",
        tagline: "Avoid account suspensions and penalties",
        description: "Learn the dos and don'ts of marketplace selling to protect your account and maximize your seller score.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "GraduationCap",
        pricing: { startingPrice: 7500, unit: "2-hour session", enterpriseAvailable: true },
        problems: [
          "Account suspended without warning",
          "Penalties for policy violations you didn't know about",
          "Low seller score affecting visibility",
          "Confused by frequent policy changes"
        ],
        solutions: [
          "Comprehensive policy overview per platform",
          "Common violation prevention",
          "Seller score optimization tactics",
          "Ongoing policy update alerts"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Understand your current knowledge gaps" },
          { step: 2, title: "Training", description: "2-hour interactive session on key policies" },
          { step: 3, title: "Materials", description: "Provide reference guides and checklists" },
          { step: 4, title: "Q&A", description: "Address specific questions and scenarios" }
        ],
        deliverables: ["Training session", "Policy guide", "Compliance checklist", "Update subscription"],
        timeline: "1 day",
        relatedServices: [12, 102, 105]
      },
      {
        id: 15,
        name: "Initial Inventory Planning",
        slug: "inventory-planning",
        tagline: "Stock smart from day one",
        description: "Plan your initial inventory investment wisely to maximize sales while minimizing dead stock and cash flow issues.",
        category: "Brand Setup & Onboarding",
        categorySlug: "onboarding",
        icon: "Package",
        pricing: { startingPrice: 10000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Don't know how much to stock for each SKU",
          "Cash stuck in slow-moving inventory",
          "Running out of bestsellers too quickly",
          "Overstocking items that don't sell"
        ],
        solutions: [
          "Demand forecasting based on category trends",
          "SKU-level stocking recommendations",
          "Cash flow optimization",
          "Reorder point calculation"
        ],
        process: [
          { step: 1, title: "Catalog Review", description: "Analyze your product range and costs" },
          { step: 2, title: "Market Research", description: "Study demand patterns in your categories" },
          { step: 3, title: "Planning", description: "Create SKU-level stocking plan" },
          { step: 4, title: "Budget", description: "Calculate investment and ROI projections" }
        ],
        deliverables: ["Stocking plan", "Demand forecast", "Budget projection", "Reorder guidelines"],
        timeline: "5-7 business days",
        relatedServices: [45, 46, 44]
      }
    ]
  },
  {
    id: "catalog",
    slug: "catalog",
    name: "Catalog & Product Management",
    description: "AI-powered catalog creation that converts browsers to buyers",
    tagline: "From raw products to marketplace-ready listings in minutes",
    icon: "Package",
    color: "from-violet-500 to-purple-600",
    services: [
      {
        id: 16,
        name: "Product Photography Direction",
        slug: "photography-direction",
        tagline: "Get photos that sell, not just show",
        description: "Professional guidance for product photography that meets marketplace requirements and converts browsers to buyers.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Camera",
        pricing: { startingPrice: 5000, unit: "per shoot direction", enterpriseAvailable: true },
        problems: [
          "Photos rejected by marketplaces for quality issues",
          "Products look worse than competitors",
          "Spending too much on photographers who don't understand e-commerce",
          "Inconsistent image quality across catalog"
        ],
        solutions: [
          "Marketplace-specific photography guidelines",
          "Shot list and angle requirements",
          "Lighting and background specifications",
          "Quality control checklist"
        ],
        process: [
          { step: 1, title: "Requirement Analysis", description: "Understand your products and target platforms" },
          { step: 2, title: "Guidelines Creation", description: "Create detailed photography brief" },
          { step: 3, title: "Shoot Supervision", description: "Optional on-site direction" },
          { step: 4, title: "Quality Review", description: "Review and approve final images" }
        ],
        deliverables: ["Photography brief", "Shot list", "Technical specifications", "Quality checklist"],
        timeline: "2-3 business days",
        relatedServices: [17, 18, 34]
      },
      {
        id: 17,
        name: "Image Editing & Background Removal",
        slug: "image-editing",
        tagline: "Clean, professional images at scale",
        description: "Transform raw product photos into marketplace-ready images with professional editing, background removal, and optimization.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "ImagePlus",
        pricing: { startingPrice: 25, unit: "per image", bulkPrice: 15, bulkUnit: "per image (100+)", enterpriseAvailable: true },
        problems: [
          "Spending hours editing each image manually",
          "Inconsistent backgrounds across products",
          "Images rejected for white background requirement",
          "No time to edit thousands of product photos"
        ],
        solutions: [
          "Professional background removal",
          "Color correction and enhancement",
          "Shadow and reflection addition",
          "Consistent styling across catalog"
        ],
        process: [
          { step: 1, title: "Upload", description: "Send your raw product images" },
          { step: 2, title: "Editing", description: "Professional editing within 24-48 hours" },
          { step: 3, title: "Review", description: "Check and request any revisions" },
          { step: 4, title: "Delivery", description: "Download marketplace-ready images" }
        ],
        deliverables: ["Edited images", "Multiple format exports", "Marketplace-optimized versions"],
        timeline: "24-48 hours",
        relatedServices: [18, 32, 16]
      },
      {
        id: 18,
        name: "Image Compliance & Optimization",
        slug: "image-compliance",
        tagline: "Zero rejections, guaranteed",
        description: "Ensure every product image meets marketplace specifications for size, format, background, and quality.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "CheckSquare",
        pricing: { startingPrice: 15, unit: "per image", bulkPrice: 8, bulkUnit: "per image (500+)", enterpriseAvailable: true },
        problems: [
          "Images rejected after upload for technical issues",
          "Different size requirements for each platform",
          "Wasting time reformatting the same images",
          "Quality degradation during compression"
        ],
        solutions: [
          "Platform-specific sizing and formatting",
          "Quality optimization without degradation",
          "Automatic compliance checking",
          "Multi-platform export in one go"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Check images against platform requirements" },
          { step: 2, title: "Optimization", description: "Resize and format for each marketplace" },
          { step: 3, title: "Validation", description: "Verify compliance before delivery" },
          { step: 4, title: "Delivery", description: "Platform-specific image packages" }
        ],
        deliverables: ["Compliant images per platform", "Validation report", "Original quality maintained"],
        timeline: "Same day for up to 100 images",
        relatedServices: [17, 32, 26]
      },
      {
        id: 19,
        name: "AI-Powered Title Generation",
        slug: "ai-title-generation",
        tagline: "SEO-optimized titles in seconds, not hours",
        description: "Our GPT-powered engine creates compelling, keyword-rich product titles that rank higher and convert better.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Sparkles",
        pricing: { startingPrice: 10, unit: "per SKU", bulkPrice: 5, bulkUnit: "per SKU (500+)", enterpriseAvailable: true },
        problems: [
          "34% of listings rejected due to title issues",
          "Manual title writing takes 5+ minutes per product",
          "Generic titles buried in search results",
          "Missing keywords costing you customers"
        ],
        solutions: [
          "SEO-optimized titles under 80 characters",
          "Platform-specific keyword integration",
          "Consistent brand voice across catalog",
          "1,000 SKUs processed in under 20 minutes"
        ],
        process: [
          { step: 1, title: "Upload", description: "Send your product data (Excel/CSV)" },
          { step: 2, title: "AI Processing", description: "GPT analyzes and generates titles" },
          { step: 3, title: "Review", description: "Optional human review of outputs" },
          { step: 4, title: "Download", description: "Get marketplace-ready titles" }
        ],
        deliverables: ["AI-generated titles", "Keyword mapping", "Platform-formatted exports"],
        timeline: "1,000 SKUs in 20 minutes",
        relatedServices: [20, 21, 31]
      },
      {
        id: 20,
        name: "AI-Powered Description Writing",
        slug: "ai-description-writing",
        tagline: "Compelling descriptions that sell",
        description: "Transform basic product info into persuasive descriptions that highlight benefits and drive conversions.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "FileEdit",
        pricing: { startingPrice: 20, unit: "per SKU", bulkPrice: 12, bulkUnit: "per SKU (500+)", enterpriseAvailable: true },
        problems: [
          "Generic descriptions copied from manufacturer",
          "No time to write unique content for thousands of SKUs",
          "Descriptions don't highlight key selling points",
          "Missing information causing customer queries"
        ],
        solutions: [
          "Compelling 2-4 sentence descriptions",
          "Feature-benefit focused content",
          "SEO keyword integration",
          "Consistent brand voice"
        ],
        process: [
          { step: 1, title: "Data Input", description: "Provide product attributes and images" },
          { step: 2, title: "AI Generation", description: "Create persuasive descriptions" },
          { step: 3, title: "Quality Check", description: "Review for accuracy and tone" },
          { step: 4, title: "Export", description: "Platform-ready content delivery" }
        ],
        deliverables: ["AI-generated descriptions", "HTML-formatted content", "Platform-specific versions"],
        timeline: "1,000 SKUs in 30 minutes",
        relatedServices: [19, 35, 31]
      },
      {
        id: 21,
        name: "Keyword Research & SEO",
        slug: "keyword-research",
        tagline: "Get found by the right customers",
        description: "Discover high-converting keywords your competitors are missing and optimize your listings for marketplace search.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Search",
        pricing: { startingPrice: 5000, unit: "per category", enterpriseAvailable: true },
        problems: [
          "Products not appearing in search results",
          "Using wrong keywords that don't convert",
          "Competitors ranking higher for your products",
          "Missing long-tail keyword opportunities"
        ],
        solutions: [
          "Platform-specific keyword research",
          "Competitor keyword analysis",
          "Search volume and conversion data",
          "Keyword integration strategy"
        ],
        process: [
          { step: 1, title: "Category Analysis", description: "Understand your product category landscape" },
          { step: 2, title: "Research", description: "Extract top-performing keywords" },
          { step: 3, title: "Prioritization", description: "Rank keywords by potential impact" },
          { step: 4, title: "Implementation", description: "Guide keyword integration in listings" }
        ],
        deliverables: ["Keyword database", "Search volume data", "Competition analysis", "Implementation guide"],
        timeline: "3-5 business days",
        relatedServices: [19, 22, 120]
      },
      {
        id: 22,
        name: "Category & Subcategory Mapping",
        slug: "category-mapping",
        tagline: "Right category = more visibility",
        description: "Correct categorization is crucial for discoverability. We ensure your products are in the right place on every platform.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "FolderTree",
        pricing: { startingPrice: 5, unit: "per SKU", bulkPrice: 2, bulkUnit: "per SKU (1000+)", enterpriseAvailable: true },
        problems: [
          "Products placed in wrong categories",
          "Missing category-specific attributes",
          "Different category structures per platform",
          "Reduced visibility due to miscategorization"
        ],
        solutions: [
          "Accurate category assignment per platform",
          "Category-specific attribute requirements",
          "Browse node optimization",
          "Category change recommendations"
        ],
        process: [
          { step: 1, title: "Product Analysis", description: "Review your product catalog" },
          { step: 2, title: "Category Research", description: "Find optimal categories per platform" },
          { step: 3, title: "Mapping", description: "Create category mapping document" },
          { step: 4, title: "Implementation", description: "Apply mappings to your catalog" }
        ],
        deliverables: ["Category mapping file", "Platform-specific browse nodes", "Attribute requirements"],
        timeline: "2-3 business days for 500 SKUs",
        relatedServices: [23, 30, 21]
      },
      {
        id: 23,
        name: "Attribute & Specification Filling",
        slug: "attribute-filling",
        tagline: "Complete listings that convert",
        description: "Fill all required and recommended attributes to maximize your listing quality and search visibility.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "ListChecks",
        pricing: { startingPrice: 8, unit: "per SKU", bulkPrice: 4, bulkUnit: "per SKU (500+)", enterpriseAvailable: true },
        problems: [
          "Incomplete listings hurting visibility",
          "Don't know which attributes are important",
          "Spending hours filling forms manually",
          "Missing filterable attributes losing sales"
        ],
        solutions: [
          "Complete attribute filling per platform",
          "AI-extracted attributes from images",
          "Specification standardization",
          "Filterable attribute optimization"
        ],
        process: [
          { step: 1, title: "Template Setup", description: "Get platform attribute requirements" },
          { step: 2, title: "Extraction", description: "Extract attributes from product data" },
          { step: 3, title: "Filling", description: "Complete all required fields" },
          { step: 4, title: "Validation", description: "Verify completeness and accuracy" }
        ],
        deliverables: ["Complete attribute data", "Platform-ready files", "Validation report"],
        timeline: "500 SKUs in 2-3 days",
        relatedServices: [19, 22, 31]
      },
      {
        id: 24,
        name: "Size Chart Creation",
        slug: "size-chart-creation",
        tagline: "Reduce returns with accurate sizing",
        description: "Create standardized, accurate size charts that reduce size-related returns and improve customer satisfaction.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Ruler",
        pricing: { startingPrice: 1500, unit: "per chart", enterpriseAvailable: true },
        problems: [
          "High returns due to size mismatch",
          "Inconsistent sizing across products",
          "Customers confused by size descriptions",
          "No size chart or poorly formatted ones"
        ],
        solutions: [
          "Standardized size chart creation",
          "Platform-compliant formatting",
          "Visual size guides",
          "Size recommendation integration"
        ],
        process: [
          { step: 1, title: "Measurement Collection", description: "Gather actual product measurements" },
          { step: 2, title: "Chart Design", description: "Create clear, visual size charts" },
          { step: 3, title: "Formatting", description: "Format for each platform's requirements" },
          { step: 4, title: "Integration", description: "Upload to all product listings" }
        ],
        deliverables: ["Size chart images", "Measurement table", "Platform-specific formats"],
        timeline: "1-2 business days",
        relatedServices: [25, 85, 27]
      },
      {
        id: 25,
        name: "Variant Management",
        slug: "variant-management",
        tagline: "Colors, sizes, styles - all organized",
        description: "Properly set up product variants for better inventory tracking, customer experience, and reduced duplicate listings.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Layers",
        pricing: { startingPrice: 10, unit: "per parent SKU", bulkPrice: 5, bulkUnit: "per parent SKU (100+)", enterpriseAvailable: true },
        problems: [
          "Same product listed multiple times as different products",
          "Inventory not syncing across variants",
          "Customers can't see all color/size options together",
          "Complex variant structures confusing the system"
        ],
        solutions: [
          "Parent-child SKU structure setup",
          "Variant attribute configuration",
          "Inventory linking across variants",
          "Option combination management"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Understand your variant structure" },
          { step: 2, title: "Mapping", description: "Create parent-child relationships" },
          { step: 3, title: "Setup", description: "Configure variants on platforms" },
          { step: 4, title: "Verification", description: "Test variant display and inventory" }
        ],
        deliverables: ["Variant mapping", "Parent-child structure", "Platform configuration"],
        timeline: "2-3 business days",
        relatedServices: [41, 26, 24]
      },
      {
        id: 26,
        name: "Bulk Catalog Upload",
        slug: "bulk-catalog-upload",
        tagline: "Thousands of products live in hours",
        description: "Upload your entire catalog to multiple marketplaces efficiently with proper formatting and validation.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Upload",
        pricing: { startingPrice: 500, unit: "per 100 SKUs", bulkPrice: 300, bulkUnit: "per 100 SKUs (1000+)", enterpriseAvailable: true },
        problems: [
          "Manual upload taking weeks for large catalogs",
          "Errors causing rejections and re-work",
          "Different templates for each platform",
          "Losing track of what's uploaded where"
        ],
        solutions: [
          "Multi-platform bulk upload",
          "Error validation before submission",
          "Progress tracking and reporting",
          "Failed item resolution"
        ],
        process: [
          { step: 1, title: "Data Preparation", description: "Format your catalog data" },
          { step: 2, title: "Validation", description: "Check for errors before upload" },
          { step: 3, title: "Upload", description: "Bulk submit to all platforms" },
          { step: 4, title: "Verification", description: "Confirm successful listings" }
        ],
        deliverables: ["Uploaded listings", "Status report", "Error resolution"],
        timeline: "1,000 SKUs in 1-2 days",
        relatedServices: [54, 23, 27]
      },
      {
        id: 27,
        name: "Catalog Quality Audit",
        slug: "catalog-audit",
        tagline: "Find and fix what's hurting your sales",
        description: "Comprehensive review of your existing catalog to identify issues affecting visibility, conversions, and compliance.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "ClipboardCheck",
        pricing: { startingPrice: 10000, unit: "up to 500 SKUs", enterpriseAvailable: true },
        problems: [
          "Sales dropping but don't know why",
          "Listing quality score declining",
          "Hidden issues affecting visibility",
          "No systematic way to find problems"
        ],
        solutions: [
          "Complete listing quality analysis",
          "SEO and keyword audit",
          "Image and content review",
          "Prioritized fix recommendations"
        ],
        process: [
          { step: 1, title: "Data Pull", description: "Extract your current catalog data" },
          { step: 2, title: "Analysis", description: "Check against 50+ quality parameters" },
          { step: 3, title: "Report", description: "Create detailed findings report" },
          { step: 4, title: "Action Plan", description: "Prioritize fixes by impact" }
        ],
        deliverables: ["Quality score report", "Issue breakdown", "Fix prioritization", "Action plan"],
        timeline: "5-7 business days",
        relatedServices: [19, 23, 21]
      },
      {
        id: 28,
        name: "Content Localization",
        slug: "content-localization",
        tagline: "Speak your customer's language",
        description: "Translate and localize your product content for different regions and languages while maintaining SEO effectiveness.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Globe",
        pricing: { startingPrice: 30, unit: "per SKU", bulkPrice: 18, bulkUnit: "per SKU (500+)", enterpriseAvailable: true },
        problems: [
          "Missing out on regional customers",
          "Machine translations that don't make sense",
          "Local keywords not integrated",
          "Cultural nuances lost in translation"
        ],
        solutions: [
          "Professional translation and localization",
          "Regional keyword integration",
          "Cultural adaptation",
          "Multi-language SEO optimization"
        ],
        process: [
          { step: 1, title: "Source Review", description: "Analyze your English content" },
          { step: 2, title: "Translation", description: "Professional localization" },
          { step: 3, title: "SEO Integration", description: "Add regional keywords" },
          { step: 4, title: "Quality Check", description: "Native speaker review" }
        ],
        deliverables: ["Localized content", "Regional keywords", "Multi-language files"],
        timeline: "3-5 business days per language",
        relatedServices: [19, 20, 21]
      },
      {
        id: 29,
        name: "Brand Guidelines Compliance",
        slug: "brand-compliance",
        tagline: "Consistent brand presence everywhere",
        description: "Ensure all your listings follow brand guidelines for tone, imagery, and messaging across all platforms.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Bookmark",
        pricing: { startingPrice: 5000, unit: "audit + guidelines", enterpriseAvailable: true },
        problems: [
          "Inconsistent brand presentation across channels",
          "Team members creating off-brand content",
          "No clear guidelines for marketplace listings",
          "Brand dilution affecting premium positioning"
        ],
        solutions: [
          "Marketplace-specific brand guidelines",
          "Content tone and voice standards",
          "Image and visual requirements",
          "Compliance audit and training"
        ],
        process: [
          { step: 1, title: "Brand Review", description: "Understand your brand identity" },
          { step: 2, title: "Audit", description: "Check current listings against brand" },
          { step: 3, title: "Guidelines", description: "Create marketplace brand guide" },
          { step: 4, title: "Implementation", description: "Fix non-compliant listings" }
        ],
        deliverables: ["Brand compliance guide", "Audit report", "Templates", "Training"],
        timeline: "5-7 business days",
        relatedServices: [1, 27, 11]
      },
      {
        id: 30,
        name: "Product Tagging & Classification",
        slug: "product-tagging",
        tagline: "Be found in every relevant search",
        description: "Add comprehensive search tags and product classification to maximize discoverability across all search scenarios.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Tags",
        pricing: { startingPrice: 5, unit: "per SKU", bulkPrice: 2, bulkUnit: "per SKU (1000+)", enterpriseAvailable: true },
        problems: [
          "Products not appearing in filtered searches",
          "Missing out on trending tag opportunities",
          "Inconsistent tagging across catalog",
          "Manual tagging is time-consuming"
        ],
        solutions: [
          "Comprehensive tag generation",
          "Trending tag integration",
          "Filter attribute optimization",
          "Automated tagging at scale"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Review your products and category" },
          { step: 2, title: "Tag Research", description: "Identify relevant tags and filters" },
          { step: 3, title: "Application", description: "Apply tags to all products" },
          { step: 4, title: "Optimization", description: "Refine based on performance" }
        ],
        deliverables: ["Tag mapping", "Filter attributes", "Updated catalog"],
        timeline: "500 SKUs in 2-3 days",
        relatedServices: [21, 22, 23]
      },
      {
        id: 31,
        name: "Catalog Enrichment",
        slug: "catalog-enrichment",
        tagline: "Turn basic listings into bestsellers",
        description: "Enhance existing product data with additional attributes, better content, and optimized structure.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Wand2",
        pricing: { startingPrice: 15, unit: "per SKU", bulkPrice: 8, bulkUnit: "per SKU (500+)", enterpriseAvailable: true },
        problems: [
          "Basic listings with missing information",
          "Competitor listings look more complete",
          "Low quality scores affecting visibility",
          "Customers leaving for more detailed listings"
        ],
        solutions: [
          "Complete attribute enrichment",
          "Enhanced descriptions and features",
          "Additional product details",
          "Quality score improvement"
        ],
        process: [
          { step: 1, title: "Audit", description: "Assess current listing quality" },
          { step: 2, title: "Enrichment", description: "Add missing data and content" },
          { step: 3, title: "Enhancement", description: "Improve existing content" },
          { step: 4, title: "Upload", description: "Update enriched listings" }
        ],
        deliverables: ["Enriched catalog", "Quality improvement report", "Updated listings"],
        timeline: "500 SKUs in 3-5 days",
        relatedServices: [19, 20, 23]
      },
      {
        id: 32,
        name: "Image Resizing for Platforms",
        slug: "image-resizing",
        tagline: "Perfect fit for every marketplace",
        description: "Automatically resize and format your product images to meet each marketplace's specific requirements.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Crop",
        pricing: { startingPrice: 5, unit: "per image", bulkPrice: 2, bulkUnit: "per image (500+)", enterpriseAvailable: true },
        problems: [
          "Same image rejected on different platforms",
          "Manually resizing for each marketplace",
          "Quality loss during resizing",
          "Inconsistent image dimensions"
        ],
        solutions: [
          "Platform-specific auto-resizing",
          "Quality preservation",
          "Batch processing",
          "Multi-format export"
        ],
        process: [
          { step: 1, title: "Upload", description: "Send your master images" },
          { step: 2, title: "Processing", description: "Resize for all platforms" },
          { step: 3, title: "Optimization", description: "Maintain quality and compress" },
          { step: 4, title: "Delivery", description: "Platform-organized downloads" }
        ],
        deliverables: ["Resized images per platform", "Original quality maintained", "Organized file delivery"],
        timeline: "Same day for up to 500 images",
        relatedServices: [17, 18, 26]
      },
      {
        id: 33,
        name: "360° View Setup",
        slug: "360-view-setup",
        tagline: "Let customers spin your products",
        description: "Create interactive 360-degree product views that increase engagement and reduce returns.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "RotateCw",
        pricing: { startingPrice: 500, unit: "per product", bulkPrice: 300, bulkUnit: "per product (50+)", enterpriseAvailable: true },
        problems: [
          "Customers can't see products from all angles",
          "High returns due to product appearance mismatch",
          "Competitors offering better visualization",
          "Static images not engaging enough"
        ],
        solutions: [
          "360° image capture guidance",
          "Interactive viewer setup",
          "Platform integration",
          "Mobile-optimized experience"
        ],
        process: [
          { step: 1, title: "Capture", description: "Guide 360° image capture" },
          { step: 2, title: "Processing", description: "Stitch and optimize images" },
          { step: 3, title: "Integration", description: "Set up interactive viewer" },
          { step: 4, title: "Upload", description: "Add to product listings" }
        ],
        deliverables: ["360° image set", "Interactive viewer", "Platform integration"],
        timeline: "2-3 business days",
        relatedServices: [16, 34, 17]
      },
      {
        id: 34,
        name: "Video Content Creation",
        slug: "video-content",
        tagline: "Show your products in action",
        description: "Create engaging product videos that showcase features, demonstrate use, and increase conversions.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Video",
        pricing: { startingPrice: 2500, unit: "per video", bulkPrice: 1500, bulkUnit: "per video (20+)", enterpriseAvailable: true },
        problems: [
          "Products don't stand out in crowded marketplace",
          "Can't show how product works or fits",
          "Video production seems expensive and complex",
          "Competitors have videos, you don't"
        ],
        solutions: [
          "Product showcase videos",
          "Feature demonstration clips",
          "Platform-optimized formats",
          "Professional editing"
        ],
        process: [
          { step: 1, title: "Planning", description: "Define video concept and script" },
          { step: 2, title: "Capture", description: "Record or use existing footage" },
          { step: 3, title: "Editing", description: "Professional post-production" },
          { step: 4, title: "Delivery", description: "Platform-ready video files" }
        ],
        deliverables: ["Product videos", "Multiple format exports", "Thumbnail images"],
        timeline: "5-7 business days",
        relatedServices: [16, 33, 35]
      },
      {
        id: 35,
        name: "A+ Content Creation",
        slug: "a-plus-content",
        tagline: "Premium listings that convert",
        description: "Create enhanced brand content (A+ / EBC) that tells your brand story and showcases products beautifully.",
        category: "Catalog & Product Management",
        categorySlug: "catalog",
        icon: "Star",
        pricing: { startingPrice: 3000, unit: "per product", bulkPrice: 2000, bulkUnit: "per product (20+)", enterpriseAvailable: true },
        problems: [
          "Basic listings not converting despite good products",
          "Can't tell your brand story effectively",
          "Missing out on enhanced listing features",
          "Competitors' A+ content outperforming yours"
        ],
        solutions: [
          "A+ content design and copywriting",
          "Brand story integration",
          "Comparison charts and infographics",
          "Mobile-optimized layouts"
        ],
        process: [
          { step: 1, title: "Brand Review", description: "Understand your brand and products" },
          { step: 2, title: "Content Design", description: "Create A+ layout and copy" },
          { step: 3, title: "Graphics", description: "Design supporting visuals" },
          { step: 4, title: "Upload", description: "Submit for platform approval" }
        ],
        deliverables: ["A+ content package", "Design files", "Platform submission"],
        timeline: "5-7 business days",
        relatedServices: [10, 11, 20]
      }
    ]
  },
  {
    id: "pricing",
    slug: "pricing",
    name: "Pricing & Inventory",
    description: "Smart pricing and inventory management that maximizes profits",
    tagline: "Never lose a sale to stockouts or wrong pricing",
    icon: "DollarSign",
    color: "from-green-500 to-emerald-600",
    services: [
      {
        id: 36,
        name: "Competitive Price Monitoring",
        slug: "price-monitoring",
        tagline: "Know what competitors charge in real-time",
        description: "Track competitor prices automatically and get alerts when you need to adjust your pricing strategy.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "TrendingUp",
        pricing: { startingPrice: 5000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Competitors undercut you without your knowledge",
          "Manual price checking wastes hours daily",
          "Losing sales to lower-priced alternatives",
          "No visibility into market pricing trends"
        ],
        solutions: [
          "Automated competitor price tracking",
          "Real-time price change alerts",
          "Historical pricing trends",
          "Market positioning analysis"
        ],
        process: [
          { step: 1, title: "Setup", description: "Identify competitors and products to track" },
          { step: 2, title: "Integration", description: "Connect monitoring systems" },
          { step: 3, title: "Monitoring", description: "Continuous price tracking" },
          { step: 4, title: "Alerts", description: "Notifications on price changes" }
        ],
        deliverables: ["Price monitoring dashboard", "Daily/weekly reports", "Alert system", "Trend analysis"],
        timeline: "Setup in 2-3 days",
        relatedServices: [37, 38, 39]
      },
      {
        id: 37,
        name: "Dynamic Pricing Strategy",
        slug: "dynamic-pricing",
        tagline: "Maximize profits with smart pricing",
        description: "Implement AI-driven pricing that automatically adjusts based on demand, competition, and inventory levels.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "Zap",
        pricing: { startingPrice: 15000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "Static prices leaving money on the table",
          "Can't react fast enough to market changes",
          "Over/under-pricing affecting margins",
          "No data-driven pricing decisions"
        ],
        solutions: [
          "AI-powered price optimization",
          "Demand-based pricing rules",
          "Competition-aware adjustments",
          "Margin protection guardrails"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Understand your pricing goals and constraints" },
          { step: 2, title: "Strategy", description: "Design pricing rules and algorithms" },
          { step: 3, title: "Implementation", description: "Set up automated pricing system" },
          { step: 4, title: "Optimization", description: "Continuous learning and improvement" }
        ],
        deliverables: ["Pricing strategy document", "Automated pricing system", "Performance reports"],
        timeline: "2-3 weeks implementation",
        relatedServices: [36, 38, 39]
      },
      {
        id: 38,
        name: "Price Alert System",
        slug: "price-alerts",
        tagline: "Never miss a pricing opportunity",
        description: "Get instant notifications when competitors change prices, when you're losing the buy box, or when action is needed.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "Bell",
        pricing: { startingPrice: 3000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Finding out too late about competitor price drops",
          "Missing buy box due to pricing issues",
          "No visibility into urgent pricing situations",
          "Reacting instead of proacting"
        ],
        solutions: [
          "Real-time price change alerts",
          "Buy box loss notifications",
          "Margin threshold warnings",
          "Custom alert rules"
        ],
        process: [
          { step: 1, title: "Configuration", description: "Set up alert rules and thresholds" },
          { step: 2, title: "Integration", description: "Connect to your systems" },
          { step: 3, title: "Testing", description: "Verify alert delivery" },
          { step: 4, title: "Activation", description: "Go live with monitoring" }
        ],
        deliverables: ["Alert system setup", "Custom rules", "Multi-channel notifications"],
        timeline: "1-2 days setup",
        relatedServices: [36, 37, 44]
      },
      {
        id: 39,
        name: "Margin Calculator & Analysis",
        slug: "margin-analysis",
        tagline: "Know your true profit on every sale",
        description: "Calculate actual margins after all fees, shipping, returns, and hidden costs across all platforms.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "Calculator",
        pricing: { startingPrice: 8000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Surprised by low payouts after fees",
          "Don't know actual profit per SKU",
          "Hidden costs eating into margins",
          "Can't compare profitability across platforms"
        ],
        solutions: [
          "Complete cost breakdown per SKU",
          "Platform fee calculation",
          "True margin visibility",
          "Break-even analysis"
        ],
        process: [
          { step: 1, title: "Data Collection", description: "Gather all cost components" },
          { step: 2, title: "Fee Mapping", description: "Document all platform charges" },
          { step: 3, title: "Calculator Build", description: "Create SKU-level margin tool" },
          { step: 4, title: "Analysis", description: "Identify optimization opportunities" }
        ],
        deliverables: ["Margin calculator", "Cost breakdown", "Profitability report", "Recommendations"],
        timeline: "3-5 business days",
        relatedServices: [13, 37, 92]
      },
      {
        id: 40,
        name: "MRP & Price Sync",
        slug: "price-sync",
        tagline: "Consistent pricing across all channels",
        description: "Keep prices synchronized across all marketplaces, preventing pricing errors and policy violations.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "RefreshCw",
        pricing: { startingPrice: 5000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Different prices on different platforms",
          "Manual price updates causing errors",
          "Violating MAP policies accidentally",
          "Price changes not reflecting everywhere"
        ],
        solutions: [
          "Centralized price management",
          "Automatic multi-platform sync",
          "Price validation rules",
          "Change tracking and audit"
        ],
        process: [
          { step: 1, title: "Setup", description: "Connect all sales channels" },
          { step: 2, title: "Configuration", description: "Define pricing rules per platform" },
          { step: 3, title: "Sync", description: "Enable automatic synchronization" },
          { step: 4, title: "Monitoring", description: "Track sync status and errors" }
        ],
        deliverables: ["Price sync system", "Central dashboard", "Error alerts", "Audit logs"],
        timeline: "3-5 days setup",
        relatedServices: [41, 54, 37]
      },
      {
        id: 41,
        name: "Inventory Sync Across Platforms",
        slug: "inventory-sync",
        tagline: "Real-time stock across all channels",
        description: "Prevent overselling and stockouts with automatic inventory synchronization across all your sales channels.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "GitMerge",
        pricing: { startingPrice: 7500, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Overselling due to delayed updates",
          "Manual inventory updates causing errors",
          "Stockouts on one platform while stock exists",
          "No single view of inventory"
        ],
        solutions: [
          "Real-time inventory sync",
          "Multi-channel stock management",
          "Buffer stock configuration",
          "Automatic stockout prevention"
        ],
        process: [
          { step: 1, title: "Integration", description: "Connect all sales channels" },
          { step: 2, title: "Mapping", description: "Map SKUs across platforms" },
          { step: 3, title: "Configuration", description: "Set sync rules and buffers" },
          { step: 4, title: "Activation", description: "Enable real-time sync" }
        ],
        deliverables: ["Inventory sync system", "Central inventory view", "Sync reports", "Alert system"],
        timeline: "1-2 weeks setup",
        relatedServices: [40, 42, 54]
      },
      {
        id: 42,
        name: "Stock Level Monitoring",
        slug: "stock-monitoring",
        tagline: "Never run out of bestsellers",
        description: "Track stock levels in real-time and get alerts before you run out of your top-selling products.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "Eye",
        pricing: { startingPrice: 3000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Running out of stock unexpectedly",
          "Bestsellers going OOS during peak times",
          "No visibility into stock velocity",
          "Reactive instead of proactive restocking"
        ],
        solutions: [
          "Real-time stock dashboards",
          "Low stock alerts",
          "Stock velocity tracking",
          "Reorder point recommendations"
        ],
        process: [
          { step: 1, title: "Integration", description: "Connect inventory sources" },
          { step: 2, title: "Dashboard", description: "Set up monitoring views" },
          { step: 3, title: "Alerts", description: "Configure alert thresholds" },
          { step: 4, title: "Analysis", description: "Provide velocity insights" }
        ],
        deliverables: ["Stock dashboard", "Alert system", "Velocity reports", "Reorder recommendations"],
        timeline: "2-3 days setup",
        relatedServices: [41, 43, 44]
      },
      {
        id: 43,
        name: "Low Stock Alerts",
        slug: "low-stock-alerts",
        tagline: "Restock before you run out",
        description: "Automated alerts when inventory falls below threshold, with smart reorder recommendations.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "AlertTriangle",
        pricing: { startingPrice: 2000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Stockouts causing lost sales",
          "No early warning system",
          "Finding out about low stock too late",
          "Inconsistent manual checking"
        ],
        solutions: [
          "Configurable stock thresholds",
          "Multi-channel alerts (email, SMS, Slack)",
          "Lead time consideration",
          "Priority-based alerting"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Determine optimal thresholds per SKU" },
          { step: 2, title: "Setup", description: "Configure alert rules" },
          { step: 3, title: "Integration", description: "Connect notification channels" },
          { step: 4, title: "Testing", description: "Verify alert delivery" }
        ],
        deliverables: ["Alert system", "Threshold configuration", "Multi-channel notifications"],
        timeline: "1-2 days setup",
        relatedServices: [42, 44, 45]
      },
      {
        id: 44,
        name: "Dead Stock Analysis",
        slug: "dead-stock-analysis",
        tagline: "Turn stagnant inventory into cash",
        description: "Identify slow-moving and dead stock, with strategies to liquidate and recover your investment.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "Archive",
        pricing: { startingPrice: 10000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Cash stuck in unsold inventory",
          "Storage costs eating into profits",
          "Don't know which products are dead stock",
          "No strategy to clear slow movers"
        ],
        solutions: [
          "Dead stock identification",
          "Age analysis by SKU",
          "Liquidation strategy recommendations",
          "Bundle and promotion suggestions"
        ],
        process: [
          { step: 1, title: "Data Pull", description: "Extract inventory and sales data" },
          { step: 2, title: "Analysis", description: "Identify slow and dead stock" },
          { step: 3, title: "Strategy", description: "Create liquidation plan" },
          { step: 4, title: "Execution", description: "Implement clearance actions" }
        ],
        deliverables: ["Dead stock report", "Age analysis", "Liquidation strategy", "Action plan"],
        timeline: "5-7 business days",
        relatedServices: [45, 46, 115]
      },
      {
        id: 45,
        name: "Demand Forecasting",
        slug: "demand-forecasting",
        tagline: "Stock smart, not just stock more",
        description: "AI-powered demand prediction to optimize inventory levels and prevent both stockouts and overstock.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "BarChart",
        pricing: { startingPrice: 15000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "Guessing how much to order",
          "Seasonal spikes catching you off guard",
          "Overstocking slow sellers",
          "Understocking bestsellers"
        ],
        solutions: [
          "AI demand forecasting",
          "Seasonal trend analysis",
          "Event and promotion impact modeling",
          "SKU-level predictions"
        ],
        process: [
          { step: 1, title: "Data Collection", description: "Gather historical sales data" },
          { step: 2, title: "Model Building", description: "Create forecasting models" },
          { step: 3, title: "Validation", description: "Test forecast accuracy" },
          { step: 4, title: "Deployment", description: "Implement ongoing forecasting" }
        ],
        deliverables: ["Demand forecasts", "Seasonal analysis", "Reorder recommendations", "Dashboard"],
        timeline: "2-3 weeks implementation",
        relatedServices: [15, 46, 44]
      },
      {
        id: 46,
        name: "Reorder Point Optimization",
        slug: "reorder-optimization",
        tagline: "Order at the right time, every time",
        description: "Calculate optimal reorder points considering lead times, demand variability, and safety stock requirements.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "Repeat",
        pricing: { startingPrice: 8000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Ordering too early or too late",
          "Not accounting for supplier lead times",
          "Safety stock either too high or too low",
          "Inconsistent reorder decisions"
        ],
        solutions: [
          "Scientific reorder point calculation",
          "Lead time optimization",
          "Safety stock modeling",
          "Economic order quantity (EOQ)"
        ],
        process: [
          { step: 1, title: "Data Analysis", description: "Analyze demand and lead times" },
          { step: 2, title: "Calculation", description: "Determine optimal reorder points" },
          { step: 3, title: "Safety Stock", description: "Calculate buffer requirements" },
          { step: 4, title: "Implementation", description: "Set up automated reorder triggers" }
        ],
        deliverables: ["Reorder points per SKU", "Safety stock levels", "EOQ recommendations", "Automation setup"],
        timeline: "5-7 business days",
        relatedServices: [45, 43, 15]
      },
      {
        id: 47,
        name: "Stock Reconciliation",
        slug: "stock-reconciliation",
        tagline: "Match your books to reality",
        description: "Reconcile physical inventory with system records across all channels to identify and fix discrepancies.",
        category: "Pricing & Inventory",
        categorySlug: "pricing",
        icon: "Filter",
        pricing: { startingPrice: 10000, unit: "per reconciliation", enterpriseAvailable: true },
        problems: [
          "System stock doesn't match physical count",
          "Discrepancies growing over time",
          "Can't trust inventory numbers",
          "Lost products and revenue"
        ],
        solutions: [
          "Multi-channel stock reconciliation",
          "Discrepancy identification",
          "Root cause analysis",
          "Correction workflows"
        ],
        process: [
          { step: 1, title: "Data Collection", description: "Pull stock data from all systems" },
          { step: 2, title: "Analysis", description: "Identify discrepancies" },
          { step: 3, title: "Investigation", description: "Find root causes" },
          { step: 4, title: "Correction", description: "Fix records and implement controls" }
        ],
        deliverables: ["Reconciliation report", "Discrepancy list", "Root cause analysis", "Corrective actions"],
        timeline: "3-5 business days",
        relatedServices: [41, 42, 135]
      }
    ]
  },
  {
    id: "marketplace",
    slug: "marketplace",
    name: "Marketplace Integration",
    description: "Seamless connections to every major e-commerce platform",
    tagline: "Sell everywhere from one place",
    icon: "Store",
    color: "from-blue-500 to-indigo-600",
    services: [
      {
        id: 48,
        name: "Myntra Integration",
        slug: "myntra-integration",
        tagline: "Tap into India's fashion marketplace",
        description: "Complete Myntra seller integration including Partner Portal setup, catalog upload, and operations management.",
        category: "Marketplace Integration",
        categorySlug: "marketplace",
        icon: "ShoppingBag",
        pricing: { startingPrice: 15000, unit: "one-time setup", enterpriseAvailable: true },
        problems: [
          "Complex onboarding process",
          "Strict catalog requirements",
          "Partner Portal navigation challenges",
          "Integration with existing systems"
        ],
        solutions: [
          "End-to-end Myntra onboarding",
          "Catalog formatting for Myntra specs",
          "Partner Portal training",
          "API integration support"
        ],
        process: [
          { step: 1, title: "Application", description: "Submit and track seller application" },
          { step: 2, title: "Documentation", description: "Complete all verification requirements" },
          { step: 3, title: "Catalog Setup", description: "Format and upload product catalog" },
          { step: 4, title: "Go Live", description: "Launch and optimize listings" }
        ],
        deliverables: ["Active Myntra account", "Uploaded catalog", "Operations training", "Support setup"],
        timeline: "2-4 weeks",
        relatedServices: [49, 50, 26]
      },
      {
        id: 49,
        name: "Flipkart Integration",
        slug: "flipkart-integration",
        tagline: "Access India's largest marketplace",
        description: "Full Flipkart seller setup including Seller Hub configuration, catalog management, and FBF enrollment.",
        category: "Marketplace Integration",
        categorySlug: "marketplace",
        icon: "Building",
        pricing: { startingPrice: 12000, unit: "one-time setup", enterpriseAvailable: true },
        problems: [
          "Account approval taking too long",
          "Catalog quality issues causing rejections",
          "Understanding FBF vs FBM options",
          "Seller Hub complexity"
        ],
        solutions: [
          "Fast-track seller onboarding",
          "Catalog quality optimization",
          "FBF enrollment assistance",
          "Seller Hub mastery training"
        ],
        process: [
          { step: 1, title: "Registration", description: "Complete seller registration" },
          { step: 2, title: "Verification", description: "Document and business verification" },
          { step: 3, title: "Catalog", description: "Upload marketplace-ready products" },
          { step: 4, title: "Operations", description: "Set up fulfillment and shipping" }
        ],
        deliverables: ["Active Flipkart account", "Catalog uploaded", "FBF setup if applicable", "Training"],
        timeline: "1-3 weeks",
        relatedServices: [48, 50, 51]
      },
      {
        id: 50,
        name: "Amazon Integration",
        slug: "amazon-integration",
        tagline: "Sell on the world's largest marketplace",
        description: "Complete Amazon seller setup including Seller Central configuration, FBA enrollment, and brand registry.",
        category: "Marketplace Integration",
        categorySlug: "marketplace",
        icon: "Globe2",
        pricing: { startingPrice: 15000, unit: "one-time setup", enterpriseAvailable: true },
        problems: [
          "Complex Seller Central interface",
          "FBA vs FBM decision confusion",
          "Brand registry requirements",
          "Buy box competition"
        ],
        solutions: [
          "Complete Amazon onboarding",
          "FBA setup and training",
          "Brand registry assistance",
          "Buy box optimization strategy"
        ],
        process: [
          { step: 1, title: "Account Setup", description: "Create and verify seller account" },
          { step: 2, title: "Configuration", description: "Set up Seller Central properly" },
          { step: 3, title: "Catalog", description: "List products with optimized content" },
          { step: 4, title: "Fulfillment", description: "Configure FBA or FBM operations" }
        ],
        deliverables: ["Active Amazon account", "FBA enrollment", "Brand registry", "Optimization guide"],
        timeline: "2-4 weeks",
        relatedServices: [48, 49, 10]
      },
      {
        id: 51,
        name: "Ajio Integration",
        slug: "ajio-integration",
        tagline: "Reach fashion-forward customers",
        description: "Complete Ajio seller onboarding including portal setup, catalog management, and fulfillment configuration.",
        category: "Marketplace Integration",
        categorySlug: "marketplace",
        icon: "Briefcase",
        pricing: { startingPrice: 12000, unit: "one-time setup", enterpriseAvailable: true },
        problems: [
          "Strict brand and quality requirements",
          "Complex catalog specifications",
          "Limited documentation available",
          "Fulfillment center requirements"
        ],
        solutions: [
          "Ajio-compliant catalog preparation",
          "Portal navigation and training",
          "Quality compliance guidance",
          "Fulfillment setup"
        ],
        process: [
          { step: 1, title: "Onboarding", description: "Complete seller application" },
          { step: 2, title: "Compliance", description: "Meet quality and brand requirements" },
          { step: 3, title: "Catalog", description: "Upload Ajio-formatted products" },
          { step: 4, title: "Launch", description: "Go live with optimized listings" }
        ],
        deliverables: ["Active Ajio account", "Compliant catalog", "Fulfillment setup", "Training"],
        timeline: "2-4 weeks",
        relatedServices: [48, 52, 26]
      },
      {
        id: 52,
        name: "Multi-Platform Setup",
        slug: "multi-platform-setup",
        tagline: "Launch on all marketplaces at once",
        description: "Simultaneous setup on multiple marketplaces with centralized management and synchronized operations.",
        category: "Marketplace Integration",
        categorySlug: "marketplace",
        icon: "Plus",
        pricing: { startingPrice: 35000, unit: "3+ platforms", enterpriseAvailable: true },
        problems: [
          "Managing multiple marketplace accounts separately",
          "Inconsistent pricing and inventory across platforms",
          "Different processes for each marketplace",
          "Time-consuming multi-platform management"
        ],
        solutions: [
          "Unified multi-marketplace setup",
          "Centralized management system",
          "Synchronized pricing and inventory",
          "Single workflow for all platforms"
        ],
        process: [
          { step: 1, title: "Planning", description: "Define platform strategy" },
          { step: 2, title: "Setup", description: "Parallel account creation" },
          { step: 3, title: "Integration", description: "Connect all platforms to central hub" },
          { step: 4, title: "Training", description: "Master unified management" }
        ],
        deliverables: ["Multiple active accounts", "Central management system", "Unified processes", "Training"],
        timeline: "3-6 weeks",
        relatedServices: [48, 49, 50, 51]
      },
      {
        id: 53,
        name: "D2C Website Integration",
        slug: "d2c-integration",
        tagline: "Your own brand website, connected",
        description: "Integrate your D2C website with marketplace operations for unified inventory, orders, and customer management.",
        category: "Marketplace Integration",
        categorySlug: "marketplace",
        icon: "Link",
        pricing: { startingPrice: 25000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "D2C and marketplace inventory not synced",
          "Managing orders from multiple sources",
          "Duplicate customer data",
          "Inconsistent pricing between channels"
        ],
        solutions: [
          "Unified inventory management",
          "Centralized order processing",
          "Customer data consolidation",
          "Cross-channel pricing control"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Review current D2C setup" },
          { step: 2, title: "Integration", description: "Connect D2C to central hub" },
          { step: 3, title: "Sync Setup", description: "Configure inventory and order sync" },
          { step: 4, title: "Testing", description: "Validate end-to-end flows" }
        ],
        deliverables: ["D2C integration", "Unified dashboard", "Sync configuration", "Support"],
        timeline: "2-4 weeks",
        relatedServices: [52, 41, 54]
      },
      {
        id: 54,
        name: "API Integration & Automation",
        slug: "api-integration",
        tagline: "Connect everything automatically",
        description: "Custom API integrations to connect marketplaces with your ERP, WMS, and other business systems.",
        category: "Marketplace Integration",
        categorySlug: "marketplace",
        icon: "Share2",
        pricing: { startingPrice: 50000, unit: "per integration", enterpriseAvailable: true },
        problems: [
          "Manual data entry between systems",
          "Errors from manual processes",
          "No real-time data flow",
          "Disconnected business systems"
        ],
        solutions: [
          "Custom API development",
          "Real-time data synchronization",
          "Error handling and retry logic",
          "Monitoring and alerting"
        ],
        process: [
          { step: 1, title: "Requirements", description: "Define integration needs" },
          { step: 2, title: "Development", description: "Build custom API connections" },
          { step: 3, title: "Testing", description: "Validate data flows" },
          { step: 4, title: "Deployment", description: "Go live with monitoring" }
        ],
        deliverables: ["API integrations", "Documentation", "Monitoring setup", "Support"],
        timeline: "4-8 weeks",
        relatedServices: [41, 140, 141]
      },
      {
        id: 55,
        name: "Channel Manager Setup",
        slug: "channel-manager",
        tagline: "One dashboard to rule them all",
        description: "Implement and configure channel management software for centralized multi-marketplace operations.",
        category: "Marketplace Integration",
        categorySlug: "marketplace",
        icon: "Route",
        pricing: { startingPrice: 20000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "Logging into multiple seller portals",
          "No unified view of operations",
          "Manual sync causing errors",
          "Can't scale efficiently"
        ],
        solutions: [
          "Channel manager implementation",
          "All marketplaces in one dashboard",
          "Automated synchronization",
          "Scalable infrastructure"
        ],
        process: [
          { step: 1, title: "Selection", description: "Choose right channel manager" },
          { step: 2, title: "Setup", description: "Configure and connect platforms" },
          { step: 3, title: "Migration", description: "Move operations to new system" },
          { step: 4, title: "Training", description: "Master the new workflow" }
        ],
        deliverables: ["Channel manager setup", "Platform connections", "Training", "Ongoing support"],
        timeline: "2-4 weeks",
        relatedServices: [52, 54, 41]
      },
      {
        id: 56,
        name: "Platform Migration",
        slug: "platform-migration",
        tagline: "Move to better platforms seamlessly",
        description: "Migrate your seller operations from one platform or system to another without losing data or momentum.",
        category: "Marketplace Integration",
        categorySlug: "marketplace",
        icon: "Cog",
        pricing: { startingPrice: 30000, unit: "per migration", enterpriseAvailable: true },
        problems: [
          "Stuck with outdated or limiting platform",
          "Fear of losing data during migration",
          "Downtime affecting sales",
          "Learning curve on new platform"
        ],
        solutions: [
          "Zero-data-loss migration",
          "Minimal downtime planning",
          "Complete data transfer",
          "Training on new platform"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Map current setup and data" },
          { step: 2, title: "Planning", description: "Create migration roadmap" },
          { step: 3, title: "Migration", description: "Execute data transfer" },
          { step: 4, title: "Validation", description: "Verify everything works" }
        ],
        deliverables: ["Migration plan", "Data transfer", "Validation report", "Training"],
        timeline: "2-6 weeks",
        relatedServices: [55, 54, 141]
      },
      {
        id: 57,
        name: "Marketplace Compliance Audit",
        slug: "compliance-audit",
        tagline: "Stay in good standing everywhere",
        description: "Comprehensive audit of your marketplace accounts to ensure compliance with all platform policies and requirements.",
        category: "Marketplace Integration",
        categorySlug: "marketplace",
        icon: "CheckCircle",
        pricing: { startingPrice: 10000, unit: "per platform", enterpriseAvailable: true },
        problems: [
          "Account health declining",
          "Policy violations you didn't know about",
          "Risk of account suspension",
          "Unclear compliance requirements"
        ],
        solutions: [
          "Complete compliance review",
          "Violation identification",
          "Remediation recommendations",
          "Ongoing compliance monitoring"
        ],
        process: [
          { step: 1, title: "Audit", description: "Review account against all policies" },
          { step: 2, title: "Analysis", description: "Identify compliance gaps" },
          { step: 3, title: "Report", description: "Document findings and recommendations" },
          { step: 4, title: "Support", description: "Help implement fixes" }
        ],
        deliverables: ["Compliance report", "Violation list", "Remediation plan", "Best practices guide"],
        timeline: "3-5 business days",
        relatedServices: [14, 27, 102]
      }
    ]
  },
  {
    id: "orders",
    slug: "orders",
    name: "Order Management",
    description: "Streamlined order processing from click to delivery",
    tagline: "Process orders faster, delight customers more",
    icon: "Truck",
    color: "from-orange-500 to-amber-600",
    services: [
      {
        id: 58,
        name: "Order Processing Automation",
        slug: "order-automation",
        tagline: "Process 1000s of orders without lifting a finger",
        description: "Automate your entire order processing workflow from order receipt to dispatch with smart rules and triggers.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "Cog",
        pricing: { startingPrice: 15000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "Manual order processing taking hours",
          "Errors in order details and shipping",
          "Can't scale during peak periods",
          "Staff overwhelmed during sales"
        ],
        solutions: [
          "Automated order capture",
          "Smart order routing",
          "Automatic label generation",
          "Batch processing capabilities"
        ],
        process: [
          { step: 1, title: "Workflow Mapping", description: "Document current order flow" },
          { step: 2, title: "Automation Design", description: "Create automation rules" },
          { step: 3, title: "Implementation", description: "Set up automated workflows" },
          { step: 4, title: "Testing", description: "Validate end-to-end automation" }
        ],
        deliverables: ["Automated workflow", "Rule configuration", "Exception handling", "Training"],
        timeline: "2-4 weeks",
        relatedServices: [59, 60, 54]
      },
      {
        id: 59,
        name: "Multi-Channel Order Management",
        slug: "multi-channel-orders",
        tagline: "All orders in one place",
        description: "Centralize orders from all marketplaces, D2C website, and offline channels into a single management system.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "FileSpreadsheet",
        pricing: { startingPrice: 10000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Checking multiple dashboards for orders",
          "Missing orders during busy periods",
          "No unified order visibility",
          "Different processes per channel"
        ],
        solutions: [
          "Unified order dashboard",
          "Real-time order sync",
          "Standardized processing workflow",
          "Cross-channel order search"
        ],
        process: [
          { step: 1, title: "Integration", description: "Connect all sales channels" },
          { step: 2, title: "Configuration", description: "Set up unified dashboard" },
          { step: 3, title: "Workflow", description: "Create standard processes" },
          { step: 4, title: "Training", description: "Train team on new system" }
        ],
        deliverables: ["Unified order system", "Channel integrations", "Workflow documentation", "Training"],
        timeline: "2-3 weeks",
        relatedServices: [58, 52, 55]
      },
      {
        id: 60,
        name: "Invoice Generation & Management",
        slug: "invoice-management",
        tagline: "Professional invoices, automatically",
        description: "Automated invoice generation with GST compliance, customization, and integration with accounting systems.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "Printer",
        pricing: { startingPrice: 5000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "Manual invoice creation slowing dispatch",
          "GST calculation errors",
          "Inconsistent invoice formats",
          "No integration with accounting"
        ],
        solutions: [
          "Automatic invoice generation",
          "GST-compliant invoicing",
          "Customizable templates",
          "Accounting software integration"
        ],
        process: [
          { step: 1, title: "Template Design", description: "Create branded invoice template" },
          { step: 2, title: "GST Setup", description: "Configure tax calculations" },
          { step: 3, title: "Automation", description: "Set up auto-generation triggers" },
          { step: 4, title: "Integration", description: "Connect to accounting system" }
        ],
        deliverables: ["Invoice template", "Auto-generation setup", "Accounting integration", "Training"],
        timeline: "3-5 days",
        relatedServices: [61, 94, 95]
      },
      {
        id: 61,
        name: "Shipping Label Generation",
        slug: "label-generation",
        tagline: "Print labels in seconds",
        description: "Automated shipping label generation for all carriers with batch printing and error validation.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "FileBox",
        pricing: { startingPrice: 3000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Manual label creation is slow",
          "Wrong labels causing mis-deliveries",
          "Different formats for different couriers",
          "Can't handle volume during peaks"
        ],
        solutions: [
          "One-click label generation",
          "Multi-carrier support",
          "Batch label printing",
          "Address validation"
        ],
        process: [
          { step: 1, title: "Carrier Setup", description: "Integrate shipping partners" },
          { step: 2, title: "Template Config", description: "Set up label formats" },
          { step: 3, title: "Automation", description: "Configure auto-generation" },
          { step: 4, title: "Testing", description: "Validate with all carriers" }
        ],
        deliverables: ["Label generation system", "Carrier integrations", "Batch printing", "Training"],
        timeline: "1 week",
        relatedServices: [60, 62, 72]
      },
      {
        id: 62,
        name: "Manifest Creation",
        slug: "manifest-creation",
        tagline: "Organized pickup, every time",
        description: "Automated manifest generation for courier pickups with package count verification and handover documentation.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "FileStack",
        pricing: { startingPrice: 2000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Manual manifest errors causing disputes",
          "Packages missing during handover",
          "No proof of pickup",
          "Courier reconciliation headaches"
        ],
        solutions: [
          "Automated manifest generation",
          "Package count verification",
          "Digital handover proof",
          "Reconciliation reports"
        ],
        process: [
          { step: 1, title: "Configuration", description: "Set up manifest templates" },
          { step: 2, title: "Integration", description: "Connect to courier systems" },
          { step: 3, title: "Automation", description: "Configure auto-generation" },
          { step: 4, title: "Training", description: "Train warehouse team" }
        ],
        deliverables: ["Manifest system", "Handover process", "Reconciliation tools", "Training"],
        timeline: "3-5 days",
        relatedServices: [61, 72, 47]
      },
      {
        id: 63,
        name: "Order Tracking System",
        slug: "order-tracking",
        tagline: "Know where every order is",
        description: "Real-time order tracking across all carriers with customer notification and exception alerts.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "Navigation",
        pricing: { startingPrice: 5000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "No visibility into shipment status",
          "Customers asking 'Where is my order?'",
          "Delayed shipments discovered too late",
          "Manual tracking across multiple carriers"
        ],
        solutions: [
          "Unified tracking dashboard",
          "Automated customer notifications",
          "Delay alerts and exceptions",
          "Delivery performance analytics"
        ],
        process: [
          { step: 1, title: "Integration", description: "Connect all carriers" },
          { step: 2, title: "Dashboard", description: "Set up tracking views" },
          { step: 3, title: "Notifications", description: "Configure customer updates" },
          { step: 4, title: "Alerts", description: "Set up exception monitoring" }
        ],
        deliverables: ["Tracking dashboard", "Customer notifications", "Alert system", "Analytics"],
        timeline: "1-2 weeks",
        relatedServices: [64, 102, 72]
      },
      {
        id: 64,
        name: "Delivery Status Updates",
        slug: "delivery-updates",
        tagline: "Keep customers in the loop",
        description: "Automated delivery status updates via SMS, WhatsApp, and email to reduce customer anxiety and support calls.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "PackageCheck",
        pricing: { startingPrice: 3000, unit: "per month + usage", enterpriseAvailable: true },
        problems: [
          "Customers calling for status updates",
          "No proactive communication",
          "Support team overwhelmed with queries",
          "Poor delivery experience perception"
        ],
        solutions: [
          "Automated status notifications",
          "Multi-channel updates (SMS, WhatsApp, Email)",
          "Real-time tracking links",
          "Branded communication"
        ],
        process: [
          { step: 1, title: "Template Creation", description: "Design notification messages" },
          { step: 2, title: "Channel Setup", description: "Configure SMS/WhatsApp/Email" },
          { step: 3, title: "Trigger Config", description: "Set up status-based triggers" },
          { step: 4, title: "Testing", description: "Validate notification flow" }
        ],
        deliverables: ["Notification system", "Message templates", "Channel integrations", "Analytics"],
        timeline: "1 week",
        relatedServices: [63, 102, 105]
      },
      {
        id: 65,
        name: "Failed Delivery Management",
        slug: "failed-delivery",
        tagline: "Rescue failed deliveries before they return",
        description: "Proactive management of failed delivery attempts with customer outreach and re-delivery coordination.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "Banknote",
        pricing: { startingPrice: 5000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "High RTO due to failed deliveries",
          "No second chance before return",
          "Customers unreachable on delivery",
          "Money lost on return shipping"
        ],
        solutions: [
          "Failed delivery alerts",
          "Customer outreach automation",
          "Re-delivery scheduling",
          "Address correction workflow"
        ],
        process: [
          { step: 1, title: "Alert Setup", description: "Configure failure notifications" },
          { step: 2, title: "Workflow", description: "Create customer outreach process" },
          { step: 3, title: "Automation", description: "Automate re-delivery attempts" },
          { step: 4, title: "Tracking", description: "Monitor rescue success rates" }
        ],
        deliverables: ["Failed delivery system", "Customer outreach", "Re-delivery process", "Analytics"],
        timeline: "1-2 weeks",
        relatedServices: [63, 64, 82]
      },
      {
        id: 66,
        name: "COD Verification",
        slug: "cod-verification",
        tagline: "Reduce COD fraud and RTO",
        description: "Verify COD orders before dispatch to reduce fraudulent orders and return-to-origin rates.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "XCircle",
        pricing: { startingPrice: 2, unit: "per verification", enterpriseAvailable: true },
        problems: [
          "Fake COD orders causing losses",
          "High RTO on COD shipments",
          "No way to verify buyer intent",
          "Manual calling is time-consuming"
        ],
        solutions: [
          "Automated COD verification calls",
          "IVR-based confirmation",
          "Risk scoring system",
          "Verification analytics"
        ],
        process: [
          { step: 1, title: "Integration", description: "Connect to order system" },
          { step: 2, title: "Setup", description: "Configure verification workflow" },
          { step: 3, title: "Launch", description: "Start verification process" },
          { step: 4, title: "Analysis", description: "Review and optimize rules" }
        ],
        deliverables: ["Verification system", "Risk scoring", "Call analytics", "ROI report"],
        timeline: "3-5 days",
        relatedServices: [65, 82, 86]
      },
      {
        id: 67,
        name: "Order Cancellation Management",
        slug: "cancellation-management",
        tagline: "Handle cancellations gracefully",
        description: "Streamlined order cancellation processing with inventory updates, refund triggers, and analytics.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "GitBranch",
        pricing: { startingPrice: 3000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Cancelled orders not updating inventory",
          "Refunds delayed or missed",
          "No visibility into cancellation reasons",
          "Manual cancellation processing"
        ],
        solutions: [
          "Automated cancellation workflow",
          "Instant inventory restore",
          "Automatic refund triggers",
          "Cancellation analytics"
        ],
        process: [
          { step: 1, title: "Workflow Design", description: "Map cancellation process" },
          { step: 2, title: "Automation", description: "Set up automated handling" },
          { step: 3, title: "Integration", description: "Connect inventory and payments" },
          { step: 4, title: "Analytics", description: "Set up reason tracking" }
        ],
        deliverables: ["Cancellation workflow", "Automation setup", "Analytics dashboard", "Reports"],
        timeline: "1 week",
        relatedServices: [86, 41, 82]
      },
      {
        id: 68,
        name: "Order SLA Monitoring",
        slug: "sla-monitoring",
        tagline: "Never miss a dispatch deadline",
        description: "Monitor order processing SLAs with alerts for at-risk orders and performance tracking.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "Clock",
        pricing: { startingPrice: 4000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Orders missing dispatch SLA",
          "Penalties from marketplace",
          "No visibility into at-risk orders",
          "SLA breaches discovered too late"
        ],
        solutions: [
          "SLA countdown dashboards",
          "At-risk order alerts",
          "Team performance tracking",
          "SLA breach analytics"
        ],
        process: [
          { step: 1, title: "SLA Mapping", description: "Define SLAs per platform" },
          { step: 2, title: "Dashboard", description: "Set up monitoring views" },
          { step: 3, title: "Alerts", description: "Configure risk notifications" },
          { step: 4, title: "Training", description: "Train team on monitoring" }
        ],
        deliverables: ["SLA dashboard", "Alert system", "Performance reports", "Training"],
        timeline: "1 week",
        relatedServices: [58, 63, 119]
      },
      {
        id: 69,
        name: "Bulk Order Processing",
        slug: "bulk-processing",
        tagline: "Handle thousands of orders efficiently",
        description: "Process high volumes of orders during sales events with batch processing and priority management.",
        category: "Order Management",
        categorySlug: "orders",
        icon: "Boxes",
        pricing: { startingPrice: 10000, unit: "per event", enterpriseAvailable: true },
        problems: [
          "System overwhelmed during sales",
          "Manual processing can't keep up",
          "Staff working overtime during peaks",
          "Errors increasing with volume"
        ],
        solutions: [
          "Batch processing workflows",
          "Priority queue management",
          "Parallel processing",
          "Error batch handling"
        ],
        process: [
          { step: 1, title: "Capacity Planning", description: "Plan for expected volume" },
          { step: 2, title: "Workflow Setup", description: "Configure batch processes" },
          { step: 3, title: "Testing", description: "Load test the system" },
          { step: 4, title: "Execution", description: "Process during the event" }
        ],
        deliverables: ["Batch processing setup", "Priority rules", "Volume testing", "Event support"],
        timeline: "1-2 weeks prep",
        relatedServices: [58, 61, 62]
      }
    ]
  },
  {
    id: "shipping",
    slug: "shipping",
    name: "Shipping & Logistics",
    description: "Optimized shipping that delights customers and protects margins",
    tagline: "Deliver faster, spend less",
    icon: "Truck",
    color: "from-cyan-500 to-blue-600",
    services: [
      {
        id: 70,
        name: "Shipping Rate Optimization",
        slug: "rate-optimization",
        tagline: "Cut shipping costs without cutting service",
        description: "Analyze and optimize your shipping costs through better carrier selection, zone optimization, and rate negotiation.",
        category: "Shipping & Logistics",
        categorySlug: "shipping",
        icon: "HandCoins",
        pricing: { startingPrice: 15000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Shipping costs eating into margins",
          "Overpaying for certain zones",
          "Using wrong carrier for wrong shipments",
          "No visibility into true shipping costs"
        ],
        solutions: [
          "Carrier rate comparison",
          "Zone-wise optimization",
          "Rate negotiation support",
          "Shipping cost analytics"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Review current shipping data" },
          { step: 2, title: "Optimization", description: "Identify cost reduction opportunities" },
          { step: 3, title: "Negotiation", description: "Help negotiate better rates" },
          { step: 4, title: "Implementation", description: "Configure optimized routing" }
        ],
        deliverables: ["Cost analysis report", "Optimization plan", "Negotiation support", "Routing setup"],
        timeline: "2-3 weeks",
        relatedServices: [71, 72, 9]
      },
      {
        id: 71,
        name: "Carrier Performance Analysis",
        slug: "carrier-analysis",
        tagline: "Know which carrier delivers (literally)",
        description: "Track and analyze carrier performance across delivery times, damages, RTO rates, and customer satisfaction.",
        category: "Shipping & Logistics",
        categorySlug: "shipping",
        icon: "Calendar",
        pricing: { startingPrice: 8000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Some carriers consistently underperforming",
          "No data to hold carriers accountable",
          "Different performance in different zones",
          "Customer complaints about specific carriers"
        ],
        solutions: [
          "Carrier performance dashboards",
          "Zone-wise performance tracking",
          "SLA compliance monitoring",
          "Comparative analytics"
        ],
        process: [
          { step: 1, title: "Integration", description: "Connect carrier tracking data" },
          { step: 2, title: "Dashboard Setup", description: "Create performance views" },
          { step: 3, title: "Analysis", description: "Generate carrier insights" },
          { step: 4, title: "Recommendations", description: "Provide optimization suggestions" }
        ],
        deliverables: ["Performance dashboard", "Carrier scorecards", "Monthly reports", "Action recommendations"],
        timeline: "1-2 weeks setup",
        relatedServices: [70, 72, 119]
      },
      {
        id: 72,
        name: "Multi-Carrier Management",
        slug: "multi-carrier",
        tagline: "Best carrier for every shipment",
        description: "Smart carrier selection based on destination, package type, cost, and performance metrics.",
        category: "Shipping & Logistics",
        categorySlug: "shipping",
        icon: "MapPinned",
        pricing: { startingPrice: 10000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "Manually selecting carrier for each order",
          "Not always choosing the best carrier",
          "Some pincodes poorly served",
          "Can't scale carrier selection"
        ],
        solutions: [
          "Automated carrier selection",
          "Rule-based routing",
          "Pincode serviceability mapping",
          "Cost vs. performance optimization"
        ],
        process: [
          { step: 1, title: "Setup", description: "Integrate all carrier APIs" },
          { step: 2, title: "Rules", description: "Define selection criteria" },
          { step: 3, title: "Testing", description: "Validate routing logic" },
          { step: 4, title: "Launch", description: "Go live with smart selection" }
        ],
        deliverables: ["Multi-carrier system", "Routing rules", "Serviceability mapping", "Training"],
        timeline: "2-3 weeks",
        relatedServices: [70, 71, 9]
      },
      {
        id: 73,
        name: "Pincode Serviceability Mapping",
        slug: "pincode-mapping",
        tagline: "Know where you can ship before selling",
        description: "Map courier serviceability across all pincodes to prevent failed deliveries and improve COD availability.",
        category: "Shipping & Logistics",
        categorySlug: "shipping",
        icon: "RotateCcw",
        pricing: { startingPrice: 5000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Orders to unserviceable pincodes",
          "COD not available where needed",
          "Failed pickups due to wrong assignment",
          "Customer frustration from service limitations"
        ],
        solutions: [
          "Complete pincode serviceability database",
          "Carrier-wise service mapping",
          "COD availability check",
          "Regular updates"
        ],
        process: [
          { step: 1, title: "Data Collection", description: "Gather carrier serviceability" },
          { step: 2, title: "Mapping", description: "Create unified pincode database" },
          { step: 3, title: "Integration", description: "Connect to order system" },
          { step: 4, title: "Maintenance", description: "Set up regular updates" }
        ],
        deliverables: ["Pincode database", "API integration", "Update process", "Documentation"],
        timeline: "1 week",
        relatedServices: [72, 7, 66]
      },
      {
        id: 74,
        name: "Shipping Cost Calculator",
        slug: "shipping-calculator",
        tagline: "Know shipping cost before you sell",
        description: "Real-time shipping cost calculation for pricing decisions and customer transparency.",
        category: "Shipping & Logistics",
        categorySlug: "shipping",
        icon: "RefreshCcw",
        pricing: { startingPrice: 5000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "Can't calculate shipping accurately",
          "Losing money on underpriced shipping",
          "Customers abandoning due to surprise costs",
          "Manual calculation errors"
        ],
        solutions: [
          "Real-time rate calculation",
          "Multi-carrier comparison",
          "Website integration",
          "Pricing rule support"
        ],
        process: [
          { step: 1, title: "Rate Integration", description: "Connect carrier rate APIs" },
          { step: 2, title: "Calculator Build", description: "Create calculation engine" },
          { step: 3, title: "Integration", description: "Connect to website/ERP" },
          { step: 4, title: "Testing", description: "Validate accuracy" }
        ],
        deliverables: ["Rate calculator", "API integration", "Website widget", "Documentation"],
        timeline: "1-2 weeks",
        relatedServices: [70, 72, 39]
      },
      {
        id: 75,
        name: "Express Delivery Setup",
        slug: "express-delivery",
        tagline: "Same day and next day delivery options",
        description: "Set up express delivery capabilities for time-sensitive orders and competitive advantage.",
        category: "Shipping & Logistics",
        categorySlug: "shipping",
        icon: "AlertCircle",
        pricing: { startingPrice: 20000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "Can't offer same-day delivery",
          "Losing customers to faster competitors",
          "No express shipping option",
          "Don't know how to set up express"
        ],
        solutions: [
          "Express carrier onboarding",
          "Same-day/next-day setup",
          "Cut-off time configuration",
          "Premium pricing integration"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Evaluate express feasibility" },
          { step: 2, title: "Partner Setup", description: "Onboard express carriers" },
          { step: 3, title: "Integration", description: "Configure express options" },
          { step: 4, title: "Launch", description: "Go live with express delivery" }
        ],
        deliverables: ["Express carrier setup", "Cutoff configuration", "Pricing integration", "Training"],
        timeline: "2-3 weeks",
        relatedServices: [72, 9, 70]
      },
      {
        id: 76,
        name: "International Shipping Setup",
        slug: "international-shipping",
        tagline: "Go global with confidence",
        description: "Set up international shipping capabilities including customs documentation, duties, and carrier selection.",
        category: "Shipping & Logistics",
        categorySlug: "shipping",
        icon: "Timer",
        pricing: { startingPrice: 30000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "Don't know how to ship internationally",
          "Customs and duties confusing",
          "No international carrier relationships",
          "Risk of lost international shipments"
        ],
        solutions: [
          "International carrier setup",
          "Customs documentation automation",
          "Duties and taxes calculation",
          "Tracking integration"
        ],
        process: [
          { step: 1, title: "Planning", description: "Define target countries" },
          { step: 2, title: "Carrier Setup", description: "Onboard international carriers" },
          { step: 3, title: "Documentation", description: "Set up customs automation" },
          { step: 4, title: "Testing", description: "Validate international flow" }
        ],
        deliverables: ["International carriers", "Customs automation", "Duties calculator", "Training"],
        timeline: "3-4 weeks",
        relatedServices: [72, 70, 77]
      },
      {
        id: 77,
        name: "Packaging Optimization",
        slug: "packaging-optimization",
        tagline: "Right-sized packaging, lower costs",
        description: "Optimize packaging to reduce shipping costs, damages, and environmental impact.",
        category: "Shipping & Logistics",
        categorySlug: "shipping",
        icon: "LineChart",
        pricing: { startingPrice: 10000, unit: "consulting", enterpriseAvailable: true },
        problems: [
          "Oversized packaging increasing costs",
          "Products damaged due to poor packaging",
          "No standardized packaging sizes",
          "Wasteful packaging practices"
        ],
        solutions: [
          "Packaging size optimization",
          "Material recommendations",
          "Cost-benefit analysis",
          "Damage reduction strategy"
        ],
        process: [
          { step: 1, title: "Audit", description: "Review current packaging" },
          { step: 2, title: "Analysis", description: "Calculate optimization opportunities" },
          { step: 3, title: "Recommendations", description: "Propose new packaging strategy" },
          { step: 4, title: "Implementation", description: "Help execute changes" }
        ],
        deliverables: ["Packaging audit", "Optimization plan", "Cost savings analysis", "Implementation guide"],
        timeline: "2 weeks",
        relatedServices: [70, 85, 78]
      },
      {
        id: 78,
        name: "Shipping Insurance Setup",
        slug: "shipping-insurance",
        tagline: "Protect high-value shipments",
        description: "Set up shipping insurance for valuable products to protect against loss and damage.",
        category: "Shipping & Logistics",
        categorySlug: "shipping",
        icon: "ArrowLeftRight",
        pricing: { startingPrice: 5000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "High-value items at risk",
          "Lost shipments causing disputes",
          "No insurance on expensive products",
          "Complex claims process"
        ],
        solutions: [
          "Insurance provider setup",
          "Automated coverage selection",
          "Claims process streamlining",
          "Coverage analytics"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Identify insurance needs" },
          { step: 2, title: "Provider Setup", description: "Onboard insurance partners" },
          { step: 3, title: "Integration", description: "Automate coverage selection" },
          { step: 4, title: "Claims Setup", description: "Streamline claims process" }
        ],
        deliverables: ["Insurance setup", "Automation", "Claims process", "Training"],
        timeline: "1-2 weeks",
        relatedServices: [85, 70, 79]
      },
      {
        id: 79,
        name: "Delivery Slot Management",
        slug: "delivery-slots",
        tagline: "Let customers choose when to receive",
        description: "Enable customers to select preferred delivery slots for improved delivery success rates.",
        category: "Shipping & Logistics",
        categorySlug: "shipping",
        icon: "PackageMinus",
        pricing: { startingPrice: 15000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "Failed deliveries due to customer unavailability",
          "No delivery time preferences",
          "High RTO from missed deliveries",
          "Poor delivery experience"
        ],
        solutions: [
          "Delivery slot selection",
          "Carrier slot integration",
          "Capacity management",
          "Customer notification"
        ],
        process: [
          { step: 1, title: "Design", description: "Define slot options" },
          { step: 2, title: "Integration", description: "Connect with carriers" },
          { step: 3, title: "Checkout", description: "Add slot selection to checkout" },
          { step: 4, title: "Testing", description: "Validate end-to-end flow" }
        ],
        deliverables: ["Slot selection system", "Carrier integration", "Checkout update", "Training"],
        timeline: "2-3 weeks",
        relatedServices: [64, 65, 75]
      }
    ]
  },
  {
    id: "returns",
    slug: "returns",
    name: "Returns & Reverse Logistics",
    description: "Turn returns from a cost center into a competitive advantage",
    tagline: "Handle returns efficiently, recover more value",
    icon: "ClipboardList",
    color: "from-rose-500 to-pink-600",
    services: [
      {
        id: 80,
        name: "Return Request Management",
        slug: "return-management",
        tagline: "Process returns without the chaos",
        description: "Streamlined return request handling with automated approvals, customer communication, and tracking.",
        category: "Returns & Reverse Logistics",
        categorySlug: "returns",
        icon: "ScanSearch",
        pricing: { startingPrice: 8000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Return requests piling up",
          "Manual approval taking too long",
          "No visibility into return status",
          "Customers frustrated with slow process"
        ],
        solutions: [
          "Automated return approval",
          "Customer self-service portal",
          "Real-time status tracking",
          "Return reason analytics"
        ],
        process: [
          { step: 1, title: "Workflow Design", description: "Define return approval rules" },
          { step: 2, title: "System Setup", description: "Configure return management" },
          { step: 3, title: "Integration", description: "Connect to sales channels" },
          { step: 4, title: "Training", description: "Train team on new process" }
        ],
        deliverables: ["Return management system", "Approval workflows", "Customer portal", "Analytics"],
        timeline: "2 weeks",
        relatedServices: [81, 82, 86]
      },
      {
        id: 81,
        name: "Reverse Pickup Coordination",
        slug: "reverse-pickup",
        tagline: "Get returns back quickly",
        description: "Coordinate reverse pickups efficiently with multiple carriers for faster return processing.",
        category: "Returns & Reverse Logistics",
        categorySlug: "returns",
        icon: "BadgeDollarSign",
        pricing: { startingPrice: 5000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Delays in return pickup",
          "Customers waiting for pickup",
          "No visibility into pickup status",
          "Coordination with multiple carriers"
        ],
        solutions: [
          "Automated pickup scheduling",
          "Multi-carrier coordination",
          "Pickup status tracking",
          "Customer notification"
        ],
        process: [
          { step: 1, title: "Carrier Setup", description: "Enable reverse pickup with carriers" },
          { step: 2, title: "Automation", description: "Configure auto-scheduling" },
          { step: 3, title: "Tracking", description: "Set up pickup monitoring" },
          { step: 4, title: "Communication", description: "Enable customer updates" }
        ],
        deliverables: ["Pickup automation", "Tracking system", "Notifications", "Reporting"],
        timeline: "1-2 weeks",
        relatedServices: [80, 72, 82]
      },
      {
        id: 82,
        name: "RTO Reduction Strategy",
        slug: "rto-reduction",
        tagline: "Stop the return bleeding",
        description: "Comprehensive strategy to reduce Return to Origin rates and recover lost revenue.",
        category: "Returns & Reverse Logistics",
        categorySlug: "returns",
        icon: "ArrowRightLeft",
        pricing: { startingPrice: 20000, unit: "consulting", enterpriseAvailable: true },
        problems: [
          "High RTO eating into profits",
          "Same customers returning repeatedly",
          "No strategy to reduce returns",
          "Money lost on forward + reverse shipping"
        ],
        solutions: [
          "RTO root cause analysis",
          "Risk scoring for orders",
          "Pre-dispatch verification",
          "Address validation"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Deep dive into RTO data" },
          { step: 2, title: "Strategy", description: "Develop reduction plan" },
          { step: 3, title: "Implementation", description: "Execute interventions" },
          { step: 4, title: "Monitoring", description: "Track RTO improvements" }
        ],
        deliverables: ["RTO analysis", "Reduction strategy", "Implementation plan", "Monitoring dashboard"],
        timeline: "3-4 weeks",
        relatedServices: [66, 65, 83]
      },
      {
        id: 83,
        name: "Quality Check for Returns",
        slug: "return-qc",
        tagline: "Know what's coming back",
        description: "Systematic quality checking process for returned items to determine resale eligibility.",
        category: "Returns & Reverse Logistics",
        categorySlug: "returns",
        icon: "ShieldAlert",
        pricing: { startingPrice: 5000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Returned items sitting unchecked",
          "No standard QC process",
          "Good items going to damage",
          "Fraud returns not caught"
        ],
        solutions: [
          "Standard QC process",
          "Grading system for returns",
          "Photo documentation",
          "Fraud detection"
        ],
        process: [
          { step: 1, title: "Process Design", description: "Create QC workflow" },
          { step: 2, title: "Training", description: "Train QC team" },
          { step: 3, title: "Tools", description: "Set up QC system" },
          { step: 4, title: "Reporting", description: "Configure QC analytics" }
        ],
        deliverables: ["QC process", "Training materials", "QC system", "Reporting"],
        timeline: "1-2 weeks",
        relatedServices: [84, 85, 47]
      },
      {
        id: 84,
        name: "Returned Inventory Processing",
        slug: "return-processing",
        tagline: "Get returns back to sellable fast",
        description: "Process returned inventory efficiently to restore, repackage, and return to sellable stock.",
        category: "Returns & Reverse Logistics",
        categorySlug: "returns",
        icon: "LayoutDashboard",
        pricing: { startingPrice: 8000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Returns sitting in warehouse",
          "Good inventory marked as unsellable",
          "Slow reprocessing",
          "No system for return handling"
        ],
        solutions: [
          "Streamlined processing workflow",
          "Restoration guidelines",
          "Repackaging procedures",
          "Inventory reintegration"
        ],
        process: [
          { step: 1, title: "Workflow", description: "Design processing flow" },
          { step: 2, title: "Setup", description: "Create processing station" },
          { step: 3, title: "Training", description: "Train warehouse team" },
          { step: 4, title: "Integration", description: "Connect to inventory system" }
        ],
        deliverables: ["Processing workflow", "Training", "System integration", "SOP documentation"],
        timeline: "2 weeks",
        relatedServices: [83, 47, 85]
      },
      {
        id: 85,
        name: "Damage Claims Management",
        slug: "damage-claims",
        tagline: "Recover money from damaged shipments",
        description: "Systematic process to file and track damage claims with carriers and recover compensation.",
        category: "Returns & Reverse Logistics",
        categorySlug: "returns",
        icon: "FileCheck2",
        pricing: { startingPrice: 5000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Damaged items not claimed",
          "Complex claims process",
          "Low claim success rate",
          "Money left on the table"
        ],
        solutions: [
          "Automated damage documentation",
          "Claims filing workflow",
          "Follow-up tracking",
          "Success rate optimization"
        ],
        process: [
          { step: 1, title: "Process Setup", description: "Create claims workflow" },
          { step: 2, title: "Documentation", description: "Set up evidence capture" },
          { step: 3, title: "Filing", description: "Automate claims submission" },
          { step: 4, title: "Tracking", description: "Monitor claim outcomes" }
        ],
        deliverables: ["Claims process", "Documentation system", "Tracking dashboard", "Recovery reports"],
        timeline: "1-2 weeks",
        relatedServices: [78, 83, 71]
      },
      {
        id: 86,
        name: "Refund Processing Automation",
        slug: "refund-automation",
        tagline: "Refund faster, build trust",
        description: "Automated refund processing with verification, approval workflows, and customer notification.",
        category: "Returns & Reverse Logistics",
        categorySlug: "returns",
        icon: "Percent",
        pricing: { startingPrice: 5000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Slow refund processing",
          "Manual refund errors",
          "Customer complaints about delays",
          "No refund tracking"
        ],
        solutions: [
          "Automated refund triggers",
          "Multi-channel refund processing",
          "Customer notification",
          "Refund analytics"
        ],
        process: [
          { step: 1, title: "Rules Setup", description: "Define refund rules" },
          { step: 2, title: "Integration", description: "Connect payment systems" },
          { step: 3, title: "Automation", description: "Configure auto-processing" },
          { step: 4, title: "Testing", description: "Validate refund flows" }
        ],
        deliverables: ["Refund automation", "Payment integration", "Notifications", "Reporting"],
        timeline: "1-2 weeks",
        relatedServices: [80, 91, 67]
      },
      {
        id: 87,
        name: "Exchange Management",
        slug: "exchange-management",
        tagline: "Save the sale with easy exchanges",
        description: "Convert returns to exchanges with streamlined size/color exchange process.",
        category: "Returns & Reverse Logistics",
        categorySlug: "returns",
        icon: "CircleDollarSign",
        pricing: { startingPrice: 8000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Refunds when exchange was possible",
          "Complex exchange process",
          "Customer churning instead of exchanging",
          "Lost sales from return"
        ],
        solutions: [
          "Easy exchange flow",
          "Size/color swap automation",
          "Inventory availability check",
          "Simultaneous pickup and delivery"
        ],
        process: [
          { step: 1, title: "Flow Design", description: "Create exchange workflow" },
          { step: 2, title: "Integration", description: "Connect inventory system" },
          { step: 3, title: "Setup", description: "Configure exchange options" },
          { step: 4, title: "Testing", description: "Validate exchange process" }
        ],
        deliverables: ["Exchange system", "Workflow", "Integration", "Training"],
        timeline: "2 weeks",
        relatedServices: [80, 86, 41]
      },
      {
        id: 88,
        name: "Return Fraud Prevention",
        slug: "return-fraud",
        tagline: "Stop serial returners and fraudsters",
        description: "Identify and prevent return fraud through behavioral analysis and risk scoring.",
        category: "Returns & Reverse Logistics",
        categorySlug: "returns",
        icon: "FileDigit",
        pricing: { startingPrice: 10000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Customers abusing return policy",
          "Fake returns with used items",
          "Serial returners costing money",
          "No fraud detection"
        ],
        solutions: [
          "Return behavior analysis",
          "Risk scoring system",
          "Fraud pattern detection",
          "Policy enforcement tools"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Review return patterns" },
          { step: 2, title: "Rules Setup", description: "Define fraud indicators" },
          { step: 3, title: "System", description: "Implement detection" },
          { step: 4, title: "Action", description: "Set up interventions" }
        ],
        deliverables: ["Fraud detection system", "Risk scoring", "Alert system", "Reports"],
        timeline: "2-3 weeks",
        relatedServices: [82, 83, 66]
      },
      {
        id: 89,
        name: "Return Analytics & Reporting",
        slug: "return-analytics",
        tagline: "Understand why customers return",
        description: "Deep analytics on return patterns, reasons, and costs to drive reduction strategies.",
        category: "Returns & Reverse Logistics",
        categorySlug: "returns",
        icon: "Activity",
        pricing: { startingPrice: 10000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "No visibility into return reasons",
          "Can't identify problematic products",
          "No cost tracking for returns",
          "Reactive instead of proactive"
        ],
        solutions: [
          "Return reason tracking",
          "Product-level analysis",
          "Cost analytics",
          "Trend identification"
        ],
        process: [
          { step: 1, title: "Data Setup", description: "Configure return tracking" },
          { step: 2, title: "Dashboard", description: "Build analytics views" },
          { step: 3, title: "Analysis", description: "Generate insights" },
          { step: 4, title: "Action", description: "Recommend improvements" }
        ],
        deliverables: ["Analytics dashboard", "Reports", "Insights", "Recommendations"],
        timeline: "2 weeks",
        relatedServices: [82, 27, 119]
      }
    ]
  },
  {
    id: "payments",
    slug: "payments",
    name: "Payments & Finance",
    description: "Keep your cash flowing and finances in order",
    tagline: "Get paid right, stay compliant",
    icon: "Wallet",
    color: "from-yellow-500 to-orange-600",
    services: [
      {
        id: 90,
        name: "Payment Reconciliation",
        slug: "payment-reconciliation",
        tagline: "Match every rupee, find every discrepancy",
        description: "Automated reconciliation of marketplace payments against orders to identify missing payouts and discrepancies.",
        category: "Payments & Finance",
        categorySlug: "payments",
        icon: "MessageSquareWarning",
        pricing: { startingPrice: 10000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Don't know if you're paid correctly",
          "Manual reconciliation takes days",
          "Missed discrepancies costing money",
          "Multiple platforms, multiple headaches"
        ],
        solutions: [
          "Automated payment matching",
          "Discrepancy identification",
          "Multi-platform consolidation",
          "Regular reconciliation reports"
        ],
        process: [
          { step: 1, title: "Integration", description: "Connect payment data sources" },
          { step: 2, title: "Setup", description: "Configure matching rules" },
          { step: 3, title: "Automation", description: "Enable auto-reconciliation" },
          { step: 4, title: "Reporting", description: "Set up discrepancy alerts" }
        ],
        deliverables: ["Reconciliation system", "Discrepancy reports", "Dashboard", "Support"],
        timeline: "2 weeks",
        relatedServices: [91, 92, 39]
      },
      {
        id: 91,
        name: "Settlement Tracking",
        slug: "settlement-tracking",
        tagline: "Know when your money arrives",
        description: "Track payment settlements across all platforms with visibility into pending, processed, and delayed payments.",
        category: "Payments & Finance",
        categorySlug: "payments",
        icon: "Coins",
        pricing: { startingPrice: 5000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "No visibility into settlement status",
          "Unexpected delays affecting cash flow",
          "Different cycles per platform",
          "Manual tracking across portals"
        ],
        solutions: [
          "Unified settlement dashboard",
          "Expected payment forecasting",
          "Delay alerts",
          "Historical analysis"
        ],
        process: [
          { step: 1, title: "Integration", description: "Connect marketplace accounts" },
          { step: 2, title: "Dashboard", description: "Build settlement views" },
          { step: 3, title: "Alerts", description: "Configure notifications" },
          { step: 4, title: "Forecasting", description: "Set up payment predictions" }
        ],
        deliverables: ["Settlement dashboard", "Forecasting", "Alerts", "Reports"],
        timeline: "1-2 weeks",
        relatedServices: [90, 93, 6]
      },
      {
        id: 92,
        name: "Commission & Fee Auditing",
        slug: "commission-audit",
        tagline: "Stop overpaying marketplace fees",
        description: "Audit marketplace commissions and fees to identify overcharges and recover overpaid amounts.",
        category: "Payments & Finance",
        categorySlug: "payments",
        icon: "BookCheck",
        pricing: { startingPrice: 15000, unit: "per audit", enterpriseAvailable: true },
        problems: [
          "Commissions higher than expected",
          "Hidden fees you didn't know about",
          "Wrong category commission applied",
          "Overcharges going unnoticed"
        ],
        solutions: [
          "Detailed fee analysis",
          "Category verification",
          "Overcharge identification",
          "Recovery support"
        ],
        process: [
          { step: 1, title: "Data Collection", description: "Pull fee and commission data" },
          { step: 2, title: "Analysis", description: "Compare against rate cards" },
          { step: 3, title: "Identification", description: "Find discrepancies" },
          { step: 4, title: "Recovery", description: "Help file claims" }
        ],
        deliverables: ["Audit report", "Overcharge list", "Recovery claims", "Recommendations"],
        timeline: "1-2 weeks",
        relatedServices: [13, 90, 39]
      },
      {
        id: 93,
        name: "Cash Flow Forecasting",
        slug: "cashflow-forecast",
        tagline: "Know your money before it arrives",
        description: "Predict future cash inflows from marketplace settlements to improve financial planning.",
        category: "Payments & Finance",
        categorySlug: "payments",
        icon: "Ticket",
        pricing: { startingPrice: 10000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "Cash flow surprises",
          "Can't plan inventory purchases",
          "No visibility into future payments",
          "Multiple platform payments confusing"
        ],
        solutions: [
          "Settlement forecasting",
          "Multi-platform consolidation",
          "Scenario planning",
          "Payment calendar"
        ],
        process: [
          { step: 1, title: "Historical Analysis", description: "Analyze past settlement patterns" },
          { step: 2, title: "Model Building", description: "Create forecasting model" },
          { step: 3, title: "Dashboard", description: "Build forecast views" },
          { step: 4, title: "Alerts", description: "Configure notifications" }
        ],
        deliverables: ["Forecast dashboard", "Payment calendar", "Scenario tools", "Reports"],
        timeline: "2 weeks",
        relatedServices: [91, 45, 90]
      },
      {
        id: 94,
        name: "GST Filing Support",
        slug: "gst-filing",
        tagline: "File GST correctly, on time",
        description: "Support for GST return filing with marketplace data consolidation and compliance checking.",
        category: "Payments & Finance",
        categorySlug: "payments",
        icon: "Bot",
        pricing: { startingPrice: 3000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Marketplace GST data complex",
          "Multiple platforms, multiple reports",
          "Risk of filing errors",
          "Missing deadlines"
        ],
        solutions: [
          "Data consolidation",
          "Filing preparation",
          "Compliance checking",
          "Deadline reminders"
        ],
        process: [
          { step: 1, title: "Data Collection", description: "Gather all marketplace data" },
          { step: 2, title: "Consolidation", description: "Prepare GST-ready reports" },
          { step: 3, title: "Verification", description: "Check for compliance" },
          { step: 4, title: "Filing", description: "Support return submission" }
        ],
        deliverables: ["GST reports", "Filing support", "Compliance check", "Deadline tracking"],
        timeline: "Monthly service",
        relatedServices: [4, 95, 96]
      },
      {
        id: 95,
        name: "TDS Management",
        slug: "tds-management",
        tagline: "Track and claim your TDS correctly",
        description: "Track TDS deducted by marketplaces and ensure proper claiming and reconciliation.",
        category: "Payments & Finance",
        categorySlug: "payments",
        icon: "MessageSquare",
        pricing: { startingPrice: 5000, unit: "per quarter", enterpriseAvailable: true },
        problems: [
          "TDS deducted but not tracked",
          "Missing TDS certificates",
          "Not claiming TDS credits",
          "Reconciliation with 26AS"
        ],
        solutions: [
          "TDS tracking across platforms",
          "Certificate collection",
          "26AS reconciliation",
          "Claiming support"
        ],
        process: [
          { step: 1, title: "Tracking", description: "Track all TDS deductions" },
          { step: 2, title: "Collection", description: "Gather TDS certificates" },
          { step: 3, title: "Reconciliation", description: "Match with 26AS" },
          { step: 4, title: "Claiming", description: "Ensure proper credit" }
        ],
        deliverables: ["TDS tracker", "Certificate management", "Reconciliation report", "Claiming support"],
        timeline: "Quarterly service",
        relatedServices: [94, 96, 90]
      },
      {
        id: 96,
        name: "Accounting Integration",
        slug: "accounting-integration",
        tagline: "Books that update themselves",
        description: "Integrate marketplace transactions with your accounting software for automated bookkeeping.",
        category: "Payments & Finance",
        categorySlug: "payments",
        icon: "HeartHandshake",
        pricing: { startingPrice: 20000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "Manual entry of marketplace transactions",
          "Books always behind",
          "Data entry errors",
          "Can't see real-time financials"
        ],
        solutions: [
          "Automated transaction sync",
          "Proper account mapping",
          "Real-time updates",
          "Reconciliation support"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Review accounting setup" },
          { step: 2, title: "Mapping", description: "Map transactions to accounts" },
          { step: 3, title: "Integration", description: "Connect systems" },
          { step: 4, title: "Testing", description: "Validate data flow" }
        ],
        deliverables: ["Integration setup", "Account mapping", "Sync configuration", "Training"],
        timeline: "2-3 weeks",
        relatedServices: [54, 90, 60]
      },
      {
        id: 97,
        name: "Payment Gateway Setup",
        slug: "payment-gateway",
        tagline: "Accept payments seamlessly",
        description: "Set up payment gateways for your D2C website with multiple payment options.",
        category: "Payments & Finance",
        categorySlug: "payments",
        icon: "AlertOctagon",
        pricing: { startingPrice: 10000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "Limited payment options losing sales",
          "Complex gateway integration",
          "High failure rates",
          "Poor checkout experience"
        ],
        solutions: [
          "Multi-gateway setup",
          "Payment option optimization",
          "Failure handling",
          "Checkout optimization"
        ],
        process: [
          { step: 1, title: "Selection", description: "Choose right gateways" },
          { step: 2, title: "Integration", description: "Connect to website" },
          { step: 3, title: "Configuration", description: "Set up payment options" },
          { step: 4, title: "Testing", description: "Validate payment flows" }
        ],
        deliverables: ["Gateway integration", "Configuration", "Testing", "Documentation"],
        timeline: "1-2 weeks",
        relatedServices: [53, 6, 98]
      },
      {
        id: 98,
        name: "COD Management",
        slug: "cod-management",
        tagline: "Manage cash on delivery efficiently",
        description: "Complete COD management including verification, remittance tracking, and reconciliation.",
        category: "Payments & Finance",
        categorySlug: "payments",
        icon: "Mail",
        pricing: { startingPrice: 5000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "COD remittance delays",
          "Missing COD payments",
          "Can't track COD vs prepaid",
          "Reconciliation headaches"
        ],
        solutions: [
          "COD tracking dashboard",
          "Remittance monitoring",
          "Reconciliation automation",
          "Dispute management"
        ],
        process: [
          { step: 1, title: "Setup", description: "Configure COD tracking" },
          { step: 2, title: "Integration", description: "Connect courier COD data" },
          { step: 3, title: "Automation", description: "Set up reconciliation" },
          { step: 4, title: "Reporting", description: "Create COD reports" }
        ],
        deliverables: ["COD dashboard", "Reconciliation", "Reporting", "Support"],
        timeline: "1-2 weeks",
        relatedServices: [66, 90, 91]
      },
      {
        id: 99,
        name: "Financial Reporting Dashboard",
        slug: "financial-dashboard",
        tagline: "Your e-commerce finances at a glance",
        description: "Comprehensive financial dashboard consolidating all revenue, costs, and profitability metrics.",
        category: "Payments & Finance",
        categorySlug: "payments",
        icon: "ThumbsUp",
        pricing: { startingPrice: 15000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "No unified financial view",
          "Manual report creation",
          "Can't see profitability clearly",
          "Decisions without data"
        ],
        solutions: [
          "Unified financial dashboard",
          "Automated reporting",
          "Profitability analysis",
          "Trend visualization"
        ],
        process: [
          { step: 1, title: "Requirements", description: "Define KPIs and metrics" },
          { step: 2, title: "Integration", description: "Connect data sources" },
          { step: 3, title: "Dashboard", description: "Build visualizations" },
          { step: 4, title: "Automation", description: "Set up auto-refresh" }
        ],
        deliverables: ["Financial dashboard", "Automated reports", "KPI tracking", "Training"],
        timeline: "2-3 weeks",
        relatedServices: [119, 39, 90]
      }
    ]
  },
  {
    id: "support",
    slug: "support",
    name: "Customer Service",
    description: "Turn support into a competitive advantage",
    tagline: "Happy customers, fewer problems",
    icon: "Headphones",
    color: "from-teal-500 to-cyan-600",
    services: [
      {
        id: 100,
        name: "Customer Support Setup",
        slug: "support-setup",
        tagline: "Professional support from day one",
        description: "Set up a complete customer support infrastructure for your e-commerce operations.",
        category: "Customer Service",
        categorySlug: "support",
        icon: "CalendarCheck",
        pricing: { startingPrice: 20000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "No organized support process",
          "Customers waiting too long",
          "Support quality inconsistent",
          "No tracking of customer issues"
        ],
        solutions: [
          "Support workflow setup",
          "Ticketing system",
          "Response templates",
          "SLA configuration"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Review support needs" },
          { step: 2, title: "Setup", description: "Configure support system" },
          { step: 3, title: "Templates", description: "Create response library" },
          { step: 4, title: "Training", description: "Train support team" }
        ],
        deliverables: ["Support system", "Templates", "Workflows", "Training"],
        timeline: "2-3 weeks",
        relatedServices: [101, 102, 103]
      },
      {
        id: 101,
        name: "Helpdesk Integration",
        slug: "helpdesk-integration",
        tagline: "All tickets in one place",
        description: "Integrate all marketplace messages and support tickets into a unified helpdesk.",
        category: "Customer Service",
        categorySlug: "support",
        icon: "BadgePercent",
        pricing: { startingPrice: 15000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "Checking multiple portals for messages",
          "Missing customer messages",
          "No unified customer history",
          "SLA breaches from delayed responses"
        ],
        solutions: [
          "Unified inbox",
          "Multi-platform integration",
          "Customer history consolidation",
          "SLA monitoring"
        ],
        process: [
          { step: 1, title: "Selection", description: "Choose helpdesk platform" },
          { step: 2, title: "Integration", description: "Connect all channels" },
          { step: 3, title: "Configuration", description: "Set up workflows" },
          { step: 4, title: "Training", description: "Train team on system" }
        ],
        deliverables: ["Helpdesk setup", "Channel integrations", "Workflows", "Training"],
        timeline: "2 weeks",
        relatedServices: [100, 59, 102]
      },
      {
        id: 102,
        name: "Response Time Optimization",
        slug: "response-optimization",
        tagline: "Respond faster, satisfy more",
        description: "Optimize support response times to meet platform SLAs and improve customer satisfaction.",
        category: "Customer Service",
        categorySlug: "support",
        icon: "Palette",
        pricing: { startingPrice: 10000, unit: "consulting", enterpriseAvailable: true },
        problems: [
          "Response times too slow",
          "Marketplace SLA breaches",
          "Customer satisfaction declining",
          "Team can't keep up"
        ],
        solutions: [
          "Response time analysis",
          "Workflow optimization",
          "Template creation",
          "Automation setup"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Review current performance" },
          { step: 2, title: "Optimization", description: "Streamline workflows" },
          { step: 3, title: "Templates", description: "Create quick responses" },
          { step: 4, title: "Monitoring", description: "Track improvements" }
        ],
        deliverables: ["Analysis report", "Optimized workflows", "Response templates", "Monitoring"],
        timeline: "1-2 weeks",
        relatedServices: [100, 103, 68]
      },
      {
        id: 103,
        name: "FAQ & Knowledge Base",
        slug: "faq-knowledge-base",
        tagline: "Let customers help themselves",
        description: "Create comprehensive FAQ and knowledge base to reduce support tickets and improve customer experience.",
        category: "Customer Service",
        categorySlug: "support",
        icon: "Users",
        pricing: { startingPrice: 15000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Same questions asked repeatedly",
          "Support overwhelmed with basic queries",
          "No self-service option",
          "Information scattered everywhere"
        ],
        solutions: [
          "FAQ creation",
          "Knowledge base setup",
          "Search optimization",
          "Self-service portal"
        ],
        process: [
          { step: 1, title: "Content Audit", description: "Identify common questions" },
          { step: 2, title: "Creation", description: "Write FAQ content" },
          { step: 3, title: "Setup", description: "Build knowledge base" },
          { step: 4, title: "Launch", description: "Deploy and promote" }
        ],
        deliverables: ["FAQ content", "Knowledge base", "Self-service portal", "Training"],
        timeline: "2-3 weeks",
        relatedServices: [100, 102, 105]
      },
      {
        id: 104,
        name: "Review Management",
        slug: "review-management",
        tagline: "Turn feedback into growth",
        description: "Systematic management of customer reviews with response strategies and improvement tracking.",
        category: "Customer Service",
        categorySlug: "support",
        icon: "Smartphone",
        pricing: { startingPrice: 8000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Negative reviews going unanswered",
          "No strategy for review responses",
          "Ratings declining",
          "Missing feedback patterns"
        ],
        solutions: [
          "Review monitoring",
          "Response strategy",
          "Rating improvement plan",
          "Feedback analytics"
        ],
        process: [
          { step: 1, title: "Setup", description: "Configure review monitoring" },
          { step: 2, title: "Strategy", description: "Create response guidelines" },
          { step: 3, title: "Execution", description: "Implement review responses" },
          { step: 4, title: "Analysis", description: "Track improvements" }
        ],
        deliverables: ["Review monitoring", "Response templates", "Analytics", "Training"],
        timeline: "1 week setup",
        relatedServices: [105, 89, 119]
      },
      {
        id: 105,
        name: "Customer Communication Automation",
        slug: "communication-automation",
        tagline: "Right message, right time, automatically",
        description: "Automate customer communication for order updates, delivery, and engagement.",
        category: "Customer Service",
        categorySlug: "support",
        icon: "ArrowUpRight",
        pricing: { startingPrice: 10000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "Manual communication taking time",
          "Inconsistent messaging",
          "Missing important updates",
          "No proactive communication"
        ],
        solutions: [
          "Automated order updates",
          "Delivery notifications",
          "Engagement automation",
          "Multi-channel messaging"
        ],
        process: [
          { step: 1, title: "Journey Mapping", description: "Map customer touchpoints" },
          { step: 2, title: "Content", description: "Create message templates" },
          { step: 3, title: "Automation", description: "Set up triggers" },
          { step: 4, title: "Testing", description: "Validate message flow" }
        ],
        deliverables: ["Automation setup", "Message templates", "Channel integration", "Reporting"],
        timeline: "2 weeks",
        relatedServices: [64, 100, 102]
      },
      {
        id: 106,
        name: "Escalation Management",
        slug: "escalation-management",
        tagline: "Handle tough issues gracefully",
        description: "Set up escalation processes for complex customer issues with proper routing and resolution tracking.",
        category: "Customer Service",
        categorySlug: "support",
        icon: "Gauge",
        pricing: { startingPrice: 8000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "Complex issues falling through cracks",
          "No clear escalation path",
          "Customers getting bounced around",
          "Resolution taking too long"
        ],
        solutions: [
          "Escalation matrix",
          "Routing rules",
          "SLA for escalations",
          "Resolution tracking"
        ],
        process: [
          { step: 1, title: "Design", description: "Create escalation matrix" },
          { step: 2, title: "Setup", description: "Configure routing rules" },
          { step: 3, title: "Training", description: "Train team on process" },
          { step: 4, title: "Monitoring", description: "Track escalation metrics" }
        ],
        deliverables: ["Escalation process", "Routing rules", "Training", "Monitoring"],
        timeline: "1 week",
        relatedServices: [100, 102, 68]
      },
      {
        id: 107,
        name: "Customer Satisfaction Tracking",
        slug: "csat-tracking",
        tagline: "Measure and improve satisfaction",
        description: "Implement customer satisfaction measurement with feedback collection and improvement tracking.",
        category: "Customer Service",
        categorySlug: "support",
        icon: "Network",
        pricing: { startingPrice: 10000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "No visibility into customer satisfaction",
          "Can't measure support quality",
          "Not collecting feedback",
          "No improvement tracking"
        ],
        solutions: [
          "CSAT survey setup",
          "Feedback collection",
          "Trend analysis",
          "Improvement recommendations"
        ],
        process: [
          { step: 1, title: "Design", description: "Create survey strategy" },
          { step: 2, title: "Setup", description: "Implement feedback collection" },
          { step: 3, title: "Analysis", description: "Build analytics dashboard" },
          { step: 4, title: "Action", description: "Create improvement loop" }
        ],
        deliverables: ["CSAT system", "Analytics dashboard", "Reports", "Recommendations"],
        timeline: "2 weeks",
        relatedServices: [104, 100, 119]
      }
    ]
  },
  {
    id: "marketing",
    slug: "marketing",
    name: "Marketing & Promotions",
    description: "Get more eyes on your products and convert them to buyers",
    tagline: "Visibility that converts",
    icon: "Megaphone",
    color: "from-purple-500 to-violet-600",
    services: [
      {
        id: 108,
        name: "Marketplace Ads Management",
        slug: "ads-management",
        tagline: "Advertise profitably on every platform",
        description: "Manage and optimize sponsored ads across all marketplaces for maximum ROI.",
        category: "Marketing & Promotions",
        categorySlug: "marketing",
        icon: "Scale",
        pricing: { startingPrice: 15000, unit: "per month + ad spend", enterpriseAvailable: true },
        problems: [
          "Ads not converting",
          "Overspending on ads",
          "Don't know what works",
          "No time to manage ads"
        ],
        solutions: [
          "Strategic campaign setup",
          "Bid optimization",
          "Performance monitoring",
          "ROI maximization"
        ],
        process: [
          { step: 1, title: "Audit", description: "Review current ad performance" },
          { step: 2, title: "Strategy", description: "Create advertising plan" },
          { step: 3, title: "Execution", description: "Launch optimized campaigns" },
          { step: 4, title: "Optimization", description: "Continuous improvement" }
        ],
        deliverables: ["Campaign setup", "Optimization", "Reporting", "Strategy"],
        timeline: "Ongoing management",
        relatedServices: [109, 110, 120]
      },
      {
        id: 109,
        name: "Sale Event Preparation",
        slug: "sale-preparation",
        tagline: "Crush it during big sales",
        description: "Complete preparation for marketplace sale events (Big Billion Days, Great Indian Festival, etc.).",
        category: "Marketing & Promotions",
        categorySlug: "marketing",
        icon: "Newspaper",
        pricing: { startingPrice: 25000, unit: "per event", enterpriseAvailable: true },
        problems: [
          "Unprepared for sale events",
          "Missing out on peak season revenue",
          "Stock running out during sales",
          "Deals not approved in time"
        ],
        solutions: [
          "Inventory planning",
          "Deal submission",
          "Catalog optimization",
          "Operations readiness"
        ],
        process: [
          { step: 1, title: "Planning", description: "30-day preparation plan" },
          { step: 2, title: "Inventory", description: "Stock up for expected demand" },
          { step: 3, title: "Deals", description: "Submit and get deals approved" },
          { step: 4, title: "Execution", description: "Execute during the event" }
        ],
        deliverables: ["Preparation plan", "Deal submissions", "Inventory plan", "Event support"],
        timeline: "30 days before event",
        relatedServices: [69, 45, 108]
      },
      {
        id: 110,
        name: "Coupon & Discount Strategy",
        slug: "discount-strategy",
        tagline: "Discount smart, not just deep",
        description: "Strategic coupon and discount planning that drives sales while protecting margins.",
        category: "Marketing & Promotions",
        categorySlug: "marketing",
        icon: "PackageSearch",
        pricing: { startingPrice: 10000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Deep discounts hurting margins",
          "No clear discount strategy",
          "Customers waiting for sales",
          "Coupons not driving incremental sales"
        ],
        solutions: [
          "Strategic discount planning",
          "Coupon optimization",
          "Margin protection",
          "Customer segmentation"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Review discount history" },
          { step: 2, title: "Strategy", description: "Create discount framework" },
          { step: 3, title: "Planning", description: "Build promotion calendar" },
          { step: 4, title: "Execution", description: "Implement campaigns" }
        ],
        deliverables: ["Discount strategy", "Promotion calendar", "Coupon setup", "Monitoring"],
        timeline: "1-2 weeks",
        relatedServices: [108, 109, 37]
      },
      {
        id: 111,
        name: "Brand Store Optimization",
        slug: "store-optimization",
        tagline: "Your best-converting storefront",
        description: "Optimize your marketplace brand store for better engagement and conversions.",
        category: "Marketing & Promotions",
        categorySlug: "marketing",
        icon: "FolderKanban",
        pricing: { startingPrice: 15000, unit: "per platform", enterpriseAvailable: true },
        problems: [
          "Brand store not converting",
          "Poor store design",
          "Products hard to find",
          "No brand story"
        ],
        solutions: [
          "Store redesign",
          "Navigation optimization",
          "Content enhancement",
          "Conversion optimization"
        ],
        process: [
          { step: 1, title: "Audit", description: "Review current store" },
          { step: 2, title: "Design", description: "Create optimized layout" },
          { step: 3, title: "Content", description: "Enhance store content" },
          { step: 4, title: "Launch", description: "Deploy and test" }
        ],
        deliverables: ["Optimized store", "Enhanced content", "Analytics setup", "Training"],
        timeline: "2 weeks",
        relatedServices: [11, 35, 108]
      },
      {
        id: 112,
        name: "SEO for Marketplaces",
        slug: "marketplace-seo",
        tagline: "Rank higher, sell more",
        description: "Optimize your listings for marketplace search algorithms to improve organic visibility.",
        category: "Marketing & Promotions",
        categorySlug: "marketing",
        icon: "FileBarChart",
        pricing: { startingPrice: 20000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Products not appearing in search",
          "Competitors ranking higher",
          "Don't understand the algorithm",
          "Organic traffic declining"
        ],
        solutions: [
          "Keyword optimization",
          "Listing enhancement",
          "Search ranking analysis",
          "Ongoing optimization"
        ],
        process: [
          { step: 1, title: "Audit", description: "Analyze current search performance" },
          { step: 2, title: "Research", description: "Identify optimization opportunities" },
          { step: 3, title: "Optimization", description: "Implement changes" },
          { step: 4, title: "Monitoring", description: "Track ranking improvements" }
        ],
        deliverables: ["SEO audit", "Keyword strategy", "Optimized listings", "Ranking reports"],
        timeline: "3-4 weeks",
        relatedServices: [21, 19, 27]
      },
      {
        id: 113,
        name: "Social Media Integration",
        slug: "social-integration",
        tagline: "Connect social to sales",
        description: "Integrate social media channels with your e-commerce for unified marketing and sales tracking.",
        category: "Marketing & Promotions",
        categorySlug: "marketing",
        icon: "Scissors",
        pricing: { startingPrice: 15000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "Social media not driving sales",
          "No connection between social and commerce",
          "Can't track social ROI",
          "Manual cross-posting"
        ],
        solutions: [
          "Social commerce setup",
          "Channel integration",
          "Attribution tracking",
          "Content automation"
        ],
        process: [
          { step: 1, title: "Audit", description: "Review social presence" },
          { step: 2, title: "Integration", description: "Connect social channels" },
          { step: 3, title: "Setup", description: "Configure social commerce" },
          { step: 4, title: "Training", description: "Train on social selling" }
        ],
        deliverables: ["Social integration", "Commerce setup", "Tracking", "Training"],
        timeline: "2 weeks",
        relatedServices: [53, 108, 114]
      },
      {
        id: 114,
        name: "Influencer Collaboration Setup",
        slug: "influencer-setup",
        tagline: "Partner with the right creators",
        description: "Set up influencer collaboration program for product promotion and brand awareness.",
        category: "Marketing & Promotions",
        categorySlug: "marketing",
        icon: "CheckCircle2",
        pricing: { startingPrice: 20000, unit: "setup", enterpriseAvailable: true },
        problems: [
          "Don't know how to work with influencers",
          "Wrong influencer partnerships",
          "No tracking of influencer ROI",
          "Expensive with no results"
        ],
        solutions: [
          "Influencer strategy",
          "Partnership framework",
          "Performance tracking",
          "ROI measurement"
        ],
        process: [
          { step: 1, title: "Strategy", description: "Define influencer approach" },
          { step: 2, title: "Selection", description: "Identify right influencers" },
          { step: 3, title: "Framework", description: "Create partnership terms" },
          { step: 4, title: "Tracking", description: "Set up performance measurement" }
        ],
        deliverables: ["Influencer strategy", "Partnership framework", "Tracking setup", "Training"],
        timeline: "2-3 weeks",
        relatedServices: [113, 108, 120]
      },
      {
        id: 115,
        name: "Clearance Sale Planning",
        slug: "clearance-planning",
        tagline: "Move slow stock profitably",
        description: "Strategic planning for clearance sales to liquidate slow-moving inventory with minimal margin impact.",
        category: "Marketing & Promotions",
        categorySlug: "marketing",
        icon: "Droplets",
        pricing: { startingPrice: 15000, unit: "per event", enterpriseAvailable: true },
        problems: [
          "Dead stock piling up",
          "No clearance strategy",
          "Destroying margin with deep cuts",
          "Clearance hurting brand"
        ],
        solutions: [
          "Strategic liquidation",
          "Tiered pricing",
          "Channel selection",
          "Brand protection"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Identify clearance candidates" },
          { step: 2, title: "Strategy", description: "Create liquidation plan" },
          { step: 3, title: "Execution", description: "Run clearance campaigns" },
          { step: 4, title: "Analysis", description: "Measure results" }
        ],
        deliverables: ["Clearance strategy", "Pricing plan", "Campaign execution", "Results report"],
        timeline: "2 weeks",
        relatedServices: [44, 110, 109]
      },
      {
        id: 116,
        name: "Cross-Selling Strategy",
        slug: "cross-selling",
        tagline: "Increase order value naturally",
        description: "Implement cross-selling and upselling strategies to increase average order value.",
        category: "Marketing & Promotions",
        categorySlug: "marketing",
        icon: "BoxSelect",
        pricing: { startingPrice: 12000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Low average order value",
          "Customers buying single items",
          "No product recommendations",
          "Missing bundle opportunities"
        ],
        solutions: [
          "Product bundling strategy",
          "Recommendation setup",
          "Cross-sell automation",
          "AOV optimization"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Analyze purchase patterns" },
          { step: 2, title: "Strategy", description: "Create bundling plan" },
          { step: 3, title: "Setup", description: "Implement recommendations" },
          { step: 4, title: "Optimization", description: "Test and improve" }
        ],
        deliverables: ["Bundling strategy", "Product recommendations", "Implementation", "Analytics"],
        timeline: "2 weeks",
        relatedServices: [25, 111, 110]
      },
      {
        id: 117,
        name: "Competitor Analysis & Tracking",
        slug: "competitor-tracking",
        tagline: "Know what competitors are doing",
        description: "Systematic competitor monitoring including pricing, products, and positioning insights.",
        category: "Marketing & Promotions",
        categorySlug: "marketing",
        icon: "Warehouse",
        pricing: { startingPrice: 10000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "Blindsided by competitor moves",
          "No systematic monitoring",
          "Don't know competitor strategies",
          "Reactive instead of proactive"
        ],
        solutions: [
          "Competitor tracking",
          "Price monitoring",
          "New product alerts",
          "Strategy insights"
        ],
        process: [
          { step: 1, title: "Setup", description: "Identify competitors to track" },
          { step: 2, title: "Monitoring", description: "Set up tracking systems" },
          { step: 3, title: "Analysis", description: "Generate insights" },
          { step: 4, title: "Reporting", description: "Regular intelligence reports" }
        ],
        deliverables: ["Competitor tracking", "Regular reports", "Alerts", "Strategy recommendations"],
        timeline: "1 week setup",
        relatedServices: [36, 112, 120]
      }
    ]
  },
  {
    id: "analytics",
    slug: "analytics",
    name: "Analytics & Reporting",
    description: "Data-driven decisions for e-commerce growth",
    tagline: "Turn data into action",
    icon: "BarChart3",
    color: "from-indigo-500 to-blue-600",
    services: [
      {
        id: 118,
        name: "Sales Analytics Dashboard",
        slug: "sales-dashboard",
        tagline: "Your sales at a glance",
        description: "Comprehensive sales analytics dashboard consolidating data from all sales channels.",
        category: "Analytics & Reporting",
        categorySlug: "analytics",
        icon: "Users2",
        pricing: { startingPrice: 20000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "No unified sales view",
          "Manual report creation",
          "Data scattered across platforms",
          "Can't see real-time performance"
        ],
        solutions: [
          "Unified sales dashboard",
          "Real-time data sync",
          "Multi-channel consolidation",
          "Automated reporting"
        ],
        process: [
          { step: 1, title: "Requirements", description: "Define KPIs and metrics" },
          { step: 2, title: "Integration", description: "Connect all data sources" },
          { step: 3, title: "Dashboard", description: "Build visualizations" },
          { step: 4, title: "Training", description: "Train on using insights" }
        ],
        deliverables: ["Sales dashboard", "Data integrations", "Automated reports", "Training"],
        timeline: "2-3 weeks",
        relatedServices: [119, 120, 99]
      },
      {
        id: 119,
        name: "Performance Reporting",
        slug: "performance-reporting",
        tagline: "Know how you're really doing",
        description: "Regular performance reports with insights and recommendations for improvement.",
        category: "Analytics & Reporting",
        categorySlug: "analytics",
        icon: "Send",
        pricing: { startingPrice: 10000, unit: "per month", enterpriseAvailable: true },
        problems: [
          "No regular performance reviews",
          "Flying blind on metrics",
          "Don't know what's working",
          "No actionable insights"
        ],
        solutions: [
          "Weekly/monthly reports",
          "Trend analysis",
          "Benchmark comparison",
          "Improvement recommendations"
        ],
        process: [
          { step: 1, title: "Setup", description: "Define report structure" },
          { step: 2, title: "Automation", description: "Set up report generation" },
          { step: 3, title: "Delivery", description: "Schedule report delivery" },
          { step: 4, title: "Review", description: "Monthly review calls" }
        ],
        deliverables: ["Regular reports", "Trend analysis", "Recommendations", "Review sessions"],
        timeline: "1 week setup",
        relatedServices: [118, 120, 99]
      },
      {
        id: 120,
        name: "Market Intelligence",
        slug: "market-intelligence",
        tagline: "Understand your market deeply",
        description: "Market research and intelligence on category trends, competitor activity, and opportunities.",
        category: "Analytics & Reporting",
        categorySlug: "analytics",
        icon: "Wrench",
        pricing: { startingPrice: 25000, unit: "per report", enterpriseAvailable: true },
        problems: [
          "Don't understand market dynamics",
          "Missing category trends",
          "Competitors outpacing you",
          "No strategic intelligence"
        ],
        solutions: [
          "Category analysis",
          "Trend identification",
          "Competitor intelligence",
          "Opportunity mapping"
        ],
        process: [
          { step: 1, title: "Scoping", description: "Define intelligence needs" },
          { step: 2, title: "Research", description: "Conduct market analysis" },
          { step: 3, title: "Analysis", description: "Generate insights" },
          { step: 4, title: "Recommendations", description: "Create action plan" }
        ],
        deliverables: ["Market report", "Trend analysis", "Competitor intel", "Recommendations"],
        timeline: "2-3 weeks",
        relatedServices: [117, 36, 21]
      },
      {
        id: 121,
        name: "Inventory Analytics",
        slug: "inventory-analytics",
        tagline: "Optimize your stock decisions",
        description: "Advanced inventory analytics for stock optimization, turn rates, and dead stock identification.",
        category: "Analytics & Reporting",
        categorySlug: "analytics",
        icon: "Database",
        pricing: { startingPrice: 15000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "No visibility into inventory health",
          "Don't know turn rates",
          "Dead stock growing",
          "Stock decisions based on gut"
        ],
        solutions: [
          "Inventory health dashboard",
          "Turn rate analysis",
          "Dead stock alerts",
          "Replenishment recommendations"
        ],
        process: [
          { step: 1, title: "Integration", description: "Connect inventory systems" },
          { step: 2, title: "Dashboard", description: "Build analytics views" },
          { step: 3, title: "Alerts", description: "Configure notifications" },
          { step: 4, title: "Training", description: "Train on using insights" }
        ],
        deliverables: ["Inventory dashboard", "Turn analysis", "Alerts", "Training"],
        timeline: "2 weeks",
        relatedServices: [44, 45, 42]
      },
      {
        id: 122,
        name: "Customer Analytics",
        slug: "customer-analytics",
        tagline: "Know your customers better",
        description: "Customer behavior analytics including purchase patterns, segmentation, and lifetime value.",
        category: "Analytics & Reporting",
        categorySlug: "analytics",
        icon: "Brain",
        pricing: { startingPrice: 20000, unit: "setup + monthly", enterpriseAvailable: true },
        problems: [
          "Don't understand customer behavior",
          "No customer segmentation",
          "Can't predict customer value",
          "Generic marketing to all"
        ],
        solutions: [
          "Customer segmentation",
          "Purchase pattern analysis",
          "Lifetime value calculation",
          "Behavior insights"
        ],
        process: [
          { step: 1, title: "Data Integration", description: "Connect customer data" },
          { step: 2, title: "Analysis", description: "Build customer models" },
          { step: 3, title: "Dashboard", description: "Create analytics views" },
          { step: 4, title: "Activation", description: "Apply insights to marketing" }
        ],
        deliverables: ["Customer dashboard", "Segmentation", "LTV models", "Insights report"],
        timeline: "3-4 weeks",
        relatedServices: [107, 116, 105]
      },
      {
        id: 123,
        name: "Product Performance Analysis",
        slug: "product-analysis",
        tagline: "Find your winners and losers",
        description: "Deep analysis of product performance to identify bestsellers, underperformers, and optimization opportunities.",
        category: "Analytics & Reporting",
        categorySlug: "analytics",
        icon: "MessageCircle",
        pricing: { startingPrice: 15000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Don't know which products perform best",
          "Resources spread across all products",
          "Can't identify underperformers",
          "No data-driven product decisions"
        ],
        solutions: [
          "Product performance ranking",
          "Margin analysis by product",
          "Growth opportunity identification",
          "Underperformer recommendations"
        ],
        process: [
          { step: 1, title: "Data Pull", description: "Gather product performance data" },
          { step: 2, title: "Analysis", description: "Analyze across metrics" },
          { step: 3, title: "Ranking", description: "Create performance rankings" },
          { step: 4, title: "Recommendations", description: "Provide action plan" }
        ],
        deliverables: ["Performance report", "Product rankings", "Margin analysis", "Recommendations"],
        timeline: "1-2 weeks",
        relatedServices: [27, 39, 44]
      },
      {
        id: 124,
        name: "Return Rate Analysis",
        slug: "return-analysis",
        tagline: "Understand and reduce returns",
        description: "Deep dive into return patterns by product, reason, and customer to reduce return rates.",
        category: "Analytics & Reporting",
        categorySlug: "analytics",
        icon: "Workflow",
        pricing: { startingPrice: 15000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "High returns eating profits",
          "Don't know why customers return",
          "Same products keep getting returned",
          "No action plan for reduction"
        ],
        solutions: [
          "Return pattern analysis",
          "Product-level return tracking",
          "Reason categorization",
          "Reduction strategy"
        ],
        process: [
          { step: 1, title: "Data Collection", description: "Gather return data" },
          { step: 2, title: "Analysis", description: "Identify patterns" },
          { step: 3, title: "Root Cause", description: "Find underlying issues" },
          { step: 4, title: "Strategy", description: "Create reduction plan" }
        ],
        deliverables: ["Return analysis", "Pattern report", "Root cause findings", "Reduction plan"],
        timeline: "1-2 weeks",
        relatedServices: [89, 82, 27]
      },
      {
        id: 125,
        name: "Conversion Rate Optimization",
        slug: "cro-analysis",
        tagline: "Turn more visitors into buyers",
        description: "Analyze and optimize conversion rates across the customer journey to maximize sales.",
        category: "Analytics & Reporting",
        categorySlug: "analytics",
        icon: "ArrowRightFromLine",
        pricing: { startingPrice: 20000, unit: "one-time", enterpriseAvailable: true },
        problems: [
          "Low conversion rates",
          "Traffic not converting to sales",
          "Don't know where customers drop off",
          "No optimization strategy"
        ],
        solutions: [
          "Conversion funnel analysis",
          "Drop-off identification",
          "A/B testing recommendations",
          "Optimization roadmap"
        ],
        process: [
          { step: 1, title: "Data Analysis", description: "Map conversion funnel" },
          { step: 2, title: "Identification", description: "Find drop-off points" },
          { step: 3, title: "Recommendations", description: "Create optimization plan" },
          { step: 4, title: "Testing", description: "Guide A/B testing" }
        ],
        deliverables: ["Funnel analysis", "Drop-off report", "Optimization plan", "Testing guide"],
        timeline: "2-3 weeks",
        relatedServices: [112, 111, 27]
      },
      {
        id: 126,
        name: "Custom Report Development",
        slug: "custom-reports",
        tagline: "Reports that answer your questions",
        description: "Custom report development for specific business questions and decision-making needs.",
        category: "Analytics & Reporting",
        categorySlug: "analytics",
        icon: "ArrowRightFromLine",
        pricing: { startingPrice: 10000, unit: "per report", enterpriseAvailable: true },
        problems: [
          "Standard reports don't answer questions",
          "Need specific data combinations",
          "Manual report creation taking time",
          "Can't get the view you need"
        ],
        solutions: [
          "Custom report design",
          "Automated generation",
          "Scheduled delivery",
          "Interactive dashboards"
        ],
        process: [
          { step: 1, title: "Requirements", description: "Define report needs" },
          { step: 2, title: "Design", description: "Create report structure" },
          { step: 3, title: "Development", description: "Build the report" },
          { step: 4, title: "Automation", description: "Schedule delivery" }
        ],
        deliverables: ["Custom reports", "Automation", "Documentation", "Training"],
        timeline: "1-2 weeks per report",
        relatedServices: [118, 119, 99]
      },
      {
        id: 127,
        name: "BI Tool Implementation",
        slug: "bi-implementation",
        tagline: "Professional business intelligence",
        description: "Implement business intelligence tools for self-service analytics and reporting.",
        category: "Analytics & Reporting",
        categorySlug: "analytics",
        icon: "ArrowRightFromLine",
        pricing: { startingPrice: 50000, unit: "implementation", enterpriseAvailable: true },
        problems: [
          "No BI infrastructure",
          "Data scattered in spreadsheets",
          "Can't do self-service analytics",
          "Dependent on manual reporting"
        ],
        solutions: [
          "BI tool selection and setup",
          "Data warehouse design",
          "Dashboard creation",
          "Self-service enablement"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Evaluate BI needs" },
          { step: 2, title: "Selection", description: "Choose right BI tool" },
          { step: 3, title: "Implementation", description: "Set up and configure" },
          { step: 4, title: "Training", description: "Enable self-service" }
        ],
        deliverables: ["BI implementation", "Dashboards", "Data warehouse", "Training"],
        timeline: "4-8 weeks",
        relatedServices: [118, 54, 99]
      }
    ]
  },
  {
    id: "operations",
    slug: "operations",
    name: "Manufacturing & Operations",
    description: "Streamline production and warehouse operations",
    tagline: "Efficient operations, better margins",
    icon: "Factory",
    color: "from-slate-500 to-gray-600",
    services: [
      {
        id: 128,
        name: "Production Planning",
        slug: "production-planning",
        tagline: "Make what sells, when it's needed",
        description: "Align production planning with sales forecasts and inventory needs for optimal efficiency.",
        category: "Manufacturing & Operations",
        categorySlug: "operations",
        icon: "Factory",
        pricing: { startingPrice: 25000, unit: "consulting", enterpriseAvailable: true },
        problems: [
          "Production not aligned with demand",
          "Overproduction of slow sellers",
          "Underproduction of bestsellers",
          "No demand-driven planning"
        ],
        solutions: [
          "Demand-driven production planning",
          "Sales forecast integration",
          "Capacity optimization",
          "Production scheduling"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Review current production" },
          { step: 2, title: "Integration", description: "Connect sales and production data" },
          { step: 3, title: "Planning", description: "Create production plan" },
          { step: 4, title: "Implementation", description: "Execute and monitor" }
        ],
        deliverables: ["Production plan", "Demand integration", "Scheduling system", "KPIs"],
        timeline: "3-4 weeks",
        relatedServices: [45, 129, 130]
      },
      {
        id: 129,
        name: "Vendor Management",
        slug: "vendor-management",
        tagline: "Get more from your suppliers",
        description: "Optimize vendor relationships, performance tracking, and procurement efficiency.",
        category: "Manufacturing & Operations",
        categorySlug: "operations",
        icon: "Factory",
        pricing: { startingPrice: 20000, unit: "consulting", enterpriseAvailable: true },
        problems: [
          "Vendor performance inconsistent",
          "No supplier accountability",
          "Quality issues from vendors",
          "No systematic vendor evaluation"
        ],
        solutions: [
          "Vendor scorecard system",
          "Performance tracking",
          "Quality monitoring",
          "Contract optimization"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Evaluate current vendors" },
          { step: 2, title: "Scorecard", description: "Create evaluation system" },
          { step: 3, title: "Implementation", description: "Deploy tracking" },
          { step: 4, title: "Optimization", description: "Ongoing improvement" }
        ],
        deliverables: ["Vendor scorecards", "Performance system", "Contracts review", "Recommendations"],
        timeline: "2-3 weeks",
        relatedServices: [128, 130, 83]
      },
      {
        id: 130,
        name: "Quality Control System",
        slug: "qc-system",
        tagline: "Ship quality, reduce returns",
        description: "Implement quality control processes to reduce defects, returns, and customer complaints.",
        category: "Manufacturing & Operations",
        categorySlug: "operations",
        icon: "Factory",
        pricing: { startingPrice: 25000, unit: "implementation", enterpriseAvailable: true },
        problems: [
          "High defect rates",
          "Quality inconsistent",
          "Returns due to quality issues",
          "No systematic QC process"
        ],
        solutions: [
          "QC process design",
          "Inspection checkpoints",
          "Defect tracking",
          "Quality metrics"
        ],
        process: [
          { step: 1, title: "Audit", description: "Review current quality" },
          { step: 2, title: "Design", description: "Create QC process" },
          { step: 3, title: "Implementation", description: "Deploy checkpoints" },
          { step: 4, title: "Training", description: "Train QC team" }
        ],
        deliverables: ["QC process", "Inspection checklists", "Tracking system", "Training"],
        timeline: "3-4 weeks",
        relatedServices: [83, 129, 89]
      },
      {
        id: 131,
        name: "Warehouse Layout Optimization",
        slug: "warehouse-layout",
        tagline: "Faster picking, better efficiency",
        description: "Optimize warehouse layout for faster order processing and reduced operational costs.",
        category: "Manufacturing & Operations",
        categorySlug: "operations",
        icon: "Factory",
        pricing: { startingPrice: 30000, unit: "consulting", enterpriseAvailable: true },
        problems: [
          "Slow order processing",
          "Excessive walking time",
          "Poor space utilization",
          "Inefficient picking paths"
        ],
        solutions: [
          "Layout analysis",
          "Zone optimization",
          "Pick path design",
          "Space utilization improvement"
        ],
        process: [
          { step: 1, title: "Audit", description: "Review current layout" },
          { step: 2, title: "Analysis", description: "Identify inefficiencies" },
          { step: 3, title: "Design", description: "Create optimized layout" },
          { step: 4, title: "Implementation", description: "Execute changes" }
        ],
        deliverables: ["Layout design", "Pick path optimization", "Implementation plan", "ROI analysis"],
        timeline: "2-4 weeks",
        relatedServices: [7, 132, 135]
      },
      {
        id: 132,
        name: "Picking & Packing Optimization",
        slug: "picking-packing",
        tagline: "Process orders faster",
        description: "Optimize picking and packing processes for higher throughput and accuracy.",
        category: "Manufacturing & Operations",
        categorySlug: "operations",
        icon: "Factory",
        pricing: { startingPrice: 20000, unit: "consulting", enterpriseAvailable: true },
        problems: [
          "Slow order fulfillment",
          "Picking errors causing returns",
          "Can't scale during peaks",
          "Inefficient processes"
        ],
        solutions: [
          "Process optimization",
          "Batch picking implementation",
          "Error reduction",
          "Throughput improvement"
        ],
        process: [
          { step: 1, title: "Observation", description: "Study current process" },
          { step: 2, title: "Analysis", description: "Find bottlenecks" },
          { step: 3, title: "Redesign", description: "Optimize workflow" },
          { step: 4, title: "Implementation", description: "Train and deploy" }
        ],
        deliverables: ["Process design", "SOP documentation", "Training", "KPI tracking"],
        timeline: "2-3 weeks",
        relatedServices: [131, 58, 69]
      },
      {
        id: 133,
        name: "Barcode & SKU System",
        slug: "barcode-sku",
        tagline: "Track every item accurately",
        description: "Implement barcode and SKU management system for accurate inventory and order tracking.",
        category: "Manufacturing & Operations",
        categorySlug: "operations",
        icon: "Factory",
        pricing: { startingPrice: 25000, unit: "implementation", enterpriseAvailable: true },
        problems: [
          "Manual SKU tracking errors",
          "No barcode system",
          "Inventory inaccuracies",
          "Slow counting and tracking"
        ],
        solutions: [
          "SKU standardization",
          "Barcode system setup",
          "Scanner integration",
          "Inventory accuracy improvement"
        ],
        process: [
          { step: 1, title: "SKU Design", description: "Create SKU structure" },
          { step: 2, title: "Barcode Setup", description: "Implement barcode system" },
          { step: 3, title: "Integration", description: "Connect to inventory" },
          { step: 4, title: "Training", description: "Train warehouse team" }
        ],
        deliverables: ["SKU system", "Barcode implementation", "Hardware setup", "Training"],
        timeline: "3-4 weeks",
        relatedServices: [41, 47, 135]
      },
      {
        id: 134,
        name: "Cycle Counting Setup",
        slug: "cycle-counting",
        tagline: "Accurate inventory without shutdown",
        description: "Implement cycle counting processes for continuous inventory accuracy without full counts.",
        category: "Manufacturing & Operations",
        categorySlug: "operations",
        icon: "Factory",
        pricing: { startingPrice: 15000, unit: "implementation", enterpriseAvailable: true },
        problems: [
          "Inventory counts require shutdown",
          "Inaccurate inventory levels",
          "Full counts too disruptive",
          "Discrepancies found too late"
        ],
        solutions: [
          "Cycle count process",
          "Count scheduling",
          "Variance tracking",
          "Continuous accuracy"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Categorize inventory (ABC)" },
          { step: 2, title: "Schedule", description: "Create count calendar" },
          { step: 3, title: "Process", description: "Design count workflow" },
          { step: 4, title: "Training", description: "Train counting team" }
        ],
        deliverables: ["Cycle count process", "Schedule", "Variance reports", "Training"],
        timeline: "2 weeks",
        relatedServices: [47, 133, 121]
      },
      {
        id: 135,
        name: "WMS Implementation",
        slug: "wms-implementation",
        tagline: "Warehouse management made digital",
        description: "Implement warehouse management system for efficient inventory and fulfillment operations.",
        category: "Manufacturing & Operations",
        categorySlug: "operations",
        icon: "Factory",
        pricing: { startingPrice: 75000, unit: "implementation", enterpriseAvailable: true },
        problems: [
          "Manual warehouse management",
          "No real-time inventory visibility",
          "Order errors and delays",
          "Can't scale operations"
        ],
        solutions: [
          "WMS selection and setup",
          "Inventory management",
          "Order processing automation",
          "Real-time visibility"
        ],
        process: [
          { step: 1, title: "Requirements", description: "Define WMS needs" },
          { step: 2, title: "Selection", description: "Choose WMS solution" },
          { step: 3, title: "Implementation", description: "Configure and deploy" },
          { step: 4, title: "Training", description: "Train operations team" }
        ],
        deliverables: ["WMS implementation", "Configuration", "Integration", "Training"],
        timeline: "6-10 weeks",
        relatedServices: [131, 133, 54]
      },
      {
        id: 136,
        name: "3PL Partner Management",
        slug: "3pl-management",
        tagline: "Get the most from your 3PL",
        description: "Optimize 3PL partnerships for cost, performance, and service quality.",
        category: "Manufacturing & Operations",
        categorySlug: "operations",
        icon: "Factory",
        pricing: { startingPrice: 20000, unit: "consulting", enterpriseAvailable: true },
        problems: [
          "3PL not meeting SLAs",
          "High fulfillment costs",
          "Poor communication with 3PL",
          "Quality issues from 3PL"
        ],
        solutions: [
          "3PL performance tracking",
          "SLA management",
          "Cost optimization",
          "Quality monitoring"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Evaluate current 3PL" },
          { step: 2, title: "SLAs", description: "Define and track SLAs" },
          { step: 3, title: "Optimization", description: "Improve performance" },
          { step: 4, title: "Monitoring", description: "Ongoing tracking" }
        ],
        deliverables: ["Performance tracking", "SLA framework", "Cost analysis", "Recommendations"],
        timeline: "2-3 weeks",
        relatedServices: [7, 72, 131]
      },
      {
        id: 137,
        name: "Operational SOP Development",
        slug: "sop-development",
        tagline: "Standardize for consistency",
        description: "Develop standard operating procedures for all warehouse and fulfillment operations.",
        category: "Manufacturing & Operations",
        categorySlug: "operations",
        icon: "Factory",
        pricing: { startingPrice: 20000, unit: "per process area", enterpriseAvailable: true },
        problems: [
          "No documented processes",
          "Staff doing things differently",
          "Knowledge lost when people leave",
          "Can't train new staff efficiently"
        ],
        solutions: [
          "Process documentation",
          "SOP creation",
          "Training materials",
          "Continuous improvement"
        ],
        process: [
          { step: 1, title: "Mapping", description: "Document current processes" },
          { step: 2, title: "Optimization", description: "Identify improvements" },
          { step: 3, title: "Documentation", description: "Create SOPs" },
          { step: 4, title: "Training", description: "Train on SOPs" }
        ],
        deliverables: ["Process documentation", "SOPs", "Training materials", "Review process"],
        timeline: "3-4 weeks",
        relatedServices: [132, 130, 14]
      }
    ]
  },
  {
    id: "technology",
    slug: "technology",
    name: "Technology & Automation",
    description: "Custom technology solutions for e-commerce scale",
    tagline: "Build what you need, automate what you can",
    icon: "Code",
    color: "from-fuchsia-500 to-pink-600",
    services: [
      {
        id: 138,
        name: "Custom Tool Development",
        slug: "custom-tools",
        tagline: "Tools built for your exact needs",
        description: "Custom software development for e-commerce automation, integration, and optimization.",
        category: "Technology & Automation",
        categorySlug: "technology",
        icon: "Code",
        pricing: { startingPrice: 50000, unit: "per project", enterpriseAvailable: true },
        problems: [
          "Off-the-shelf tools don't fit",
          "Manual processes that should be automated",
          "Unique business requirements",
          "No technical team to build"
        ],
        solutions: [
          "Custom tool development",
          "Business process automation",
          "Integration development",
          "Ongoing support"
        ],
        process: [
          { step: 1, title: "Requirements", description: "Define tool specifications" },
          { step: 2, title: "Design", description: "Create technical design" },
          { step: 3, title: "Development", description: "Build the solution" },
          { step: 4, title: "Deployment", description: "Launch and support" }
        ],
        deliverables: ["Custom tool", "Documentation", "Training", "Support"],
        timeline: "4-12 weeks",
        relatedServices: [54, 140, 141]
      },
      {
        id: 139,
        name: "AI Catalog Enhancement",
        slug: "ai-catalog",
        tagline: "AI-powered catalog at scale",
        description: "Our flagship AI service that transforms product data using GPT-4 Vision and custom AI models.",
        category: "Technology & Automation",
        categorySlug: "technology",
        icon: "Sparkles",
        pricing: { startingPrice: 25, unit: "per SKU", bulkPrice: 8, bulkUnit: "per SKU (1000+)", enterpriseAvailable: true },
        problems: [
          "Manual catalog creation too slow",
          "Inconsistent product data",
          "Missing attributes and keywords",
          "Can't scale catalog operations"
        ],
        solutions: [
          "AI-powered title generation",
          "Automated description writing",
          "Image attribute extraction",
          "30x faster processing"
        ],
        process: [
          { step: 1, title: "Data Upload", description: "Send product data and images" },
          { step: 2, title: "AI Processing", description: "GPT-4 Vision extracts and enhances" },
          { step: 3, title: "Quality Check", description: "Review AI outputs" },
          { step: 4, title: "Delivery", description: "Marketplace-ready catalog" }
        ],
        deliverables: ["Enhanced catalog", "Extracted attributes", "SEO-optimized content", "Multiple formats"],
        timeline: "1,000 SKUs in under 1 hour",
        relatedServices: [19, 20, 31]
      },
      {
        id: 140,
        name: "Workflow Automation",
        slug: "workflow-automation",
        tagline: "Automate repetitive tasks",
        description: "Automate manual workflows using no-code tools, APIs, and custom integrations.",
        category: "Technology & Automation",
        categorySlug: "technology",
        icon: "Workflow",
        pricing: { startingPrice: 25000, unit: "per workflow", enterpriseAvailable: true },
        problems: [
          "Staff doing repetitive tasks",
          "Manual processes prone to errors",
          "Can't scale operations",
          "Too much time on admin work"
        ],
        solutions: [
          "Workflow mapping",
          "Automation design",
          "No-code tool setup",
          "Custom integrations"
        ],
        process: [
          { step: 1, title: "Mapping", description: "Document current workflows" },
          { step: 2, title: "Design", description: "Design automation" },
          { step: 3, title: "Build", description: "Implement automation" },
          { step: 4, title: "Testing", description: "Validate and deploy" }
        ],
        deliverables: ["Automated workflows", "Documentation", "Training", "Support"],
        timeline: "2-4 weeks per workflow",
        relatedServices: [58, 54, 138]
      },
      {
        id: 141,
        name: "ERP Implementation",
        slug: "erp-implementation",
        tagline: "Connect your entire business",
        description: "Implement ERP systems tailored for e-commerce operations and marketplace selling.",
        category: "Technology & Automation",
        categorySlug: "technology",
        icon: "Database",
        pricing: { startingPrice: 100000, unit: "implementation", enterpriseAvailable: true },
        problems: [
          "Systems not talking to each other",
          "No single source of truth",
          "Manual data entry across systems",
          "Can't see business holistically"
        ],
        solutions: [
          "ERP selection and setup",
          "Marketplace integration",
          "Data migration",
          "Process automation"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Evaluate ERP needs" },
          { step: 2, title: "Selection", description: "Choose right ERP" },
          { step: 3, title: "Implementation", description: "Configure and deploy" },
          { step: 4, title: "Training", description: "Train all users" }
        ],
        deliverables: ["ERP implementation", "Integrations", "Data migration", "Training"],
        timeline: "8-16 weeks",
        relatedServices: [54, 96, 135]
      },
      {
        id: 142,
        name: "Data Migration Services",
        slug: "data-migration",
        tagline: "Move data safely and accurately",
        description: "Migrate e-commerce data between platforms, systems, and tools without losing information.",
        category: "Technology & Automation",
        categorySlug: "technology",
        icon: "Database",
        pricing: { startingPrice: 30000, unit: "per migration", enterpriseAvailable: true },
        problems: [
          "Stuck with old systems",
          "Fear of data loss during migration",
          "Complex data relationships",
          "No migration expertise"
        ],
        solutions: [
          "Data mapping and planning",
          "Safe migration execution",
          "Validation and verification",
          "Rollback planning"
        ],
        process: [
          { step: 1, title: "Analysis", description: "Map source and target" },
          { step: 2, title: "Planning", description: "Create migration plan" },
          { step: 3, title: "Migration", description: "Execute data transfer" },
          { step: 4, title: "Validation", description: "Verify completeness" }
        ],
        deliverables: ["Migration plan", "Data transfer", "Validation report", "Documentation"],
        timeline: "2-6 weeks",
        relatedServices: [56, 141, 54]
      },
      {
        id: 143,
        name: "Performance Optimization",
        slug: "performance-optimization",
        tagline: "Faster systems, better experience",
        description: "Optimize e-commerce system performance for speed, reliability, and scalability.",
        category: "Technology & Automation",
        categorySlug: "technology",
        icon: "Zap",
        pricing: { startingPrice: 25000, unit: "per system", enterpriseAvailable: true },
        problems: [
          "Slow page load times",
          "System crashes during peaks",
          "Poor user experience",
          "Scalability issues"
        ],
        solutions: [
          "Performance audit",
          "Optimization implementation",
          "Scalability planning",
          "Monitoring setup"
        ],
        process: [
          { step: 1, title: "Audit", description: "Analyze current performance" },
          { step: 2, title: "Planning", description: "Create optimization plan" },
          { step: 3, title: "Implementation", description: "Execute improvements" },
          { step: 4, title: "Monitoring", description: "Set up ongoing tracking" }
        ],
        deliverables: ["Performance audit", "Optimization", "Monitoring", "Documentation"],
        timeline: "2-4 weeks",
        relatedServices: [127, 54, 138]
      },
      {
        id: 144,
        name: "Security & Compliance",
        slug: "security-compliance",
        tagline: "Protect your business and data",
        description: "Security assessment and compliance implementation for e-commerce operations.",
        category: "Technology & Automation",
        categorySlug: "technology",
        icon: "ShieldCheck",
        pricing: { startingPrice: 35000, unit: "assessment + implementation", enterpriseAvailable: true },
        problems: [
          "Security vulnerabilities unknown",
          "Not compliant with regulations",
          "Customer data at risk",
          "No security processes"
        ],
        solutions: [
          "Security assessment",
          "Compliance implementation",
          "Data protection",
          "Ongoing monitoring"
        ],
        process: [
          { step: 1, title: "Assessment", description: "Security and compliance audit" },
          { step: 2, title: "Planning", description: "Create remediation plan" },
          { step: 3, title: "Implementation", description: "Fix vulnerabilities" },
          { step: 4, title: "Monitoring", description: "Set up security monitoring" }
        ],
        deliverables: ["Security audit", "Compliance report", "Remediation", "Monitoring"],
        timeline: "3-6 weeks",
        relatedServices: [14, 141, 143]
      },
      {
        id: 145,
        name: "Technical Consulting",
        slug: "technical-consulting",
        tagline: "Expert guidance for tech decisions",
        description: "Technical consulting for e-commerce technology strategy, architecture, and decisions.",
        category: "Technology & Automation",
        categorySlug: "technology",
        icon: "Brain",
        pricing: { startingPrice: 15000, unit: "per engagement", enterpriseAvailable: true },
        problems: [
          "Don't know what technology to use",
          "No technical team for guidance",
          "Making expensive mistakes",
          "Need unbiased advice"
        ],
        solutions: [
          "Technology assessment",
          "Architecture guidance",
          "Vendor evaluation",
          "Roadmap planning"
        ],
        process: [
          { step: 1, title: "Discovery", description: "Understand your needs" },
          { step: 2, title: "Analysis", description: "Evaluate options" },
          { step: 3, title: "Recommendation", description: "Provide guidance" },
          { step: 4, title: "Support", description: "Help with execution" }
        ],
        deliverables: ["Technology assessment", "Recommendations", "Roadmap", "Ongoing support"],
        timeline: "1-2 weeks",
        relatedServices: [138, 141, 127]
      }
    ]
  }
];

// Helper functions
export const getAllEnhancedServices = (): EnhancedService[] => {
  return enhancedCategories.flatMap((category) => category.services);
};

export const getServiceBySlug = (categorySlug: string, serviceSlug: string): EnhancedService | undefined => {
  const category = enhancedCategories.find((c) => c.slug === categorySlug);
  if (!category) return undefined;
  return category.services.find((s) => s.slug === serviceSlug);
};

export const getCategoryBySlug = (slug: string): EnhancedCategory | undefined => {
  return enhancedCategories.find((c) => c.slug === slug);
};

export const getRelatedServices = (serviceId: number, relatedIds: number[]): EnhancedService[] => {
  const allServices = getAllEnhancedServices();
  return relatedIds.map(id => allServices.find(s => s.id === id)).filter(Boolean) as EnhancedService[];
};

export const formatPrice = (pricing: ServicePricing): string => {
  const price = pricing.startingPrice.toLocaleString('en-IN');
  return `₹${price}/${pricing.unit}`;
};
