"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  Sparkles,
  Eye,
  FileEdit,
  Camera,
  Zap,
  Clock,
  IndianRupee,
  CheckCircle2,
  TrendingUp,
  RefreshCw,
  Brain,
  Search,
  BarChart3,
  Target,
  Factory,
  Package,
  Scissors,
  LineChart,
} from "lucide-react";

const aiTools = [
  {
    id: "market-intelligence",
    name: "Marketplace Data Intelligence",
    tagline: "Real-time search analytics and competitor tracking",
    description:
      "Connect directly to Myntra Partner API for live search analytics. Track trending keywords, monitor competitor rankings, and identify opportunities before your competition.",
    icon: Search,
    gradient: "from-blue-500 to-cyan-600",
    features: [
      "Real-time search keyword analytics",
      "Week-by-week trend comparison",
      "Competitor ranking tracker (RankWatcher)",
      "Brand and category performance data",
      "Export to Excel/CSV for analysis",
    ],
    metrics: {
      data: "Live API",
      tracking: "50+ competitors",
      updates: "Real-time",
    },
    example: {
      before: "Guessing which keywords customers search",
      after: "Data: 'cotton kurta' - 45K searches/week, +23% trending, you rank #12",
    },
  },
  {
    id: "trend-engine",
    name: "Sales Trend Engine",
    tagline: "Identify bestsellers and slow-movers instantly",
    description:
      "Aggregate sales data across all channels to identify which styles and sizes are performing. Stop producing slow-movers, double down on winners.",
    icon: TrendingUp,
    gradient: "from-emerald-500 to-green-600",
    features: [
      "Style + Size performance aggregation",
      "Bestseller identification (top 10% analysis)",
      "Slow-mover flagging for clearance",
      "Cut-size detection for discontinuation",
      "Reorder alerts for low stock",
    ],
    metrics: {
      analysis: "100K+ SKUs",
      savings: "30% inventory cost",
      accuracy: "Real sales data",
    },
    example: {
      before: "Style ABC: Total sales unknown, sizes scattered across reports",
      after: "Style ABC: 2,340 units sold, M & L = 70% sales, XS = 2 units (CUT SIZE)",
    },
  },
  {
    id: "price-optimizer",
    name: "Price Optimization Engine",
    tagline: "Maximize margins with smart pricing automation",
    description:
      "Automatically optimize settlement prices on Flipkart, Myntra, and other platforms. Smart incremental adjustments to maximize your payout without triggering platform limits.",
    icon: IndianRupee,
    gradient: "from-amber-500 to-orange-600",
    features: [
      "Flipkart settlement price bumper",
      "₹1-difference skip logic (avoid platform loops)",
      "Bulk processing with detailed reporting",
      "Session auto-recovery",
      "Before/after price tracking",
    ],
    metrics: {
      margin: "+5-15% payout",
      speed: "500 SKUs/hour",
      automation: "Fully automated",
    },
    example: {
      before: "SKU: Settlement ₹450, MRP ₹999 (45% margin)",
      after: "SKU: Settlement ₹520, MRP ₹999 (52% margin) - +₹70/unit profit",
    },
  },
  {
    id: "vision-catalog",
    name: "AI Vision Catalog Generator",
    tagline: "Extract product attributes from images using GPT-4 Vision",
    description:
      "Our flagship AI tool that analyzes product images and automatically extracts attributes like color, fabric, pattern, fit, neck type, and sleeve length. Fuzzy matching against master data ensures 100% accuracy.",
    icon: Eye,
    gradient: "from-violet-500 to-purple-600",
    features: [
      "GPT-4 Vision powered attribute extraction",
      "Automatic color, fabric, and pattern detection",
      "Fuzzy matching for 100% accuracy",
      "Size variant generation",
      "Multi-image processing",
    ],
    metrics: {
      speed: "50 products/minute",
      accuracy: "99.5%",
      cost: "₹15/image",
    },
    example: {
      before: "Uploaded product image with no data",
      after: "Color: Maroon, Fabric: Cotton Blend, Pattern: Solid, Fit: Regular, Neck: Round",
    },
  },
  {
    id: "catalog-enhancement",
    name: "30x Catalog Enhancement Engine",
    tagline: "Bulk catalog enhancement at unprecedented speed",
    description:
      "Process thousands of products in minutes with our parallel processing engine. Single API call combines title, description, and gender inference. Built for scale with resume capability and error resilience.",
    icon: Zap,
    gradient: "from-rose-500 to-pink-600",
    features: [
      "30x faster than manual processing",
      "Single API call for multiple enhancements",
      "Parallel worker architecture",
      "Resume capability for large batches",
      "Progress tracking and error handling",
    ],
    metrics: {
      speed: "1,000 SKUs in 20 mins",
      cost: "<₹25 per 1,000",
      savings: "88% vs manual",
    },
    example: {
      before: "Basic product data: 'Blue shirt M'",
      after: "Title: 'Premium Cotton Regular Fit Casual Shirt for Men - Navy Blue' + full description + attributes",
    },
  },
  {
    id: "title-generator",
    name: "Smart Title Generator",
    tagline: "SEO-optimized titles that convert",
    description:
      "Transform cluttered, generic product titles into clean, keyword-rich titles that rank higher and convert better. Removes brand clutter and regional terms while keeping under 80 characters.",
    icon: FileEdit,
    gradient: "from-indigo-500 to-blue-600",
    features: [
      "SEO keyword integration",
      "Platform-specific formatting",
      "Brand clutter removal",
      "Under 80 character optimization",
      "Consistent brand voice",
    ],
    metrics: {
      speed: "100 titles/minute",
      rejection: "34% → 0%",
      ranking: "+45% visibility",
    },
    example: {
      before: "Cross-Border European and American Women's Clothing Fashion Casual",
      after: "Slim Fit High-Neck Long Sleeve Knitted Top for Women",
    },
  },
  {
    id: "inventory-optimizer",
    name: "Inventory Cost Optimizer",
    tagline: "Reduce holding costs, identify cut sizes",
    description:
      "Intelligent inventory analysis to identify cut sizes (zero sales on high-volume styles), slow-movers for clearance, and low-stock alerts for reordering. Stop losing money on dead inventory.",
    icon: Package,
    gradient: "from-slate-500 to-gray-600",
    features: [
      "Cut-size detection (discontinue flags)",
      "Low stock alerts (< 10 units)",
      "Style-wise inventory aggregation",
      "Category-based output sheets",
      "Customizable thresholds",
    ],
    metrics: {
      cost_cut: "20-40% holding",
      dead_stock: "Identify in hours",
      automation: "Weekly reports",
    },
    example: {
      before: "5,000 SKUs in warehouse, no visibility into performance",
      after: "Report: 234 cut-sizes to discontinue, 89 low-stock to reorder, 45 dead-stock for clearance",
    },
  },
  {
    id: "warehouse-automation",
    name: "Warehouse Operations Automation",
    tagline: "Automate packing, QC, and GRN processing",
    description:
      "Selenium-powered automation for Myntra Babylon warehouse operations. Bulk barcode scanning, auto QC pass, packing desk automation, and return GRN processing.",
    icon: Factory,
    gradient: "from-teal-500 to-cyan-600",
    features: [
      "PacketDesk packing automation",
      "Bulk barcode scanning",
      "Auto QC pass clicking",
      "Return GRN processing",
      "Session recovery and error handling",
    ],
    metrics: {
      speed: "10x faster packing",
      errors: "Zero manual errors",
      time: "Hours → Minutes",
    },
    example: {
      before: "Manual: Scan barcode → Click QC → Enter pack code → Repeat (2 min/item)",
      after: "Automated: Paste 100 barcodes → Done (10 seconds total)",
    },
  },
];

const stats = [
  { label: "Products Processed", value: "500K+", icon: RefreshCw },
  { label: "Time Saved", value: "10,000+ hrs", icon: Clock },
  { label: "Avg Margin Increase", value: "+15%", icon: IndianRupee },
  { label: "Accuracy Rate", value: "99.5%", icon: CheckCircle2 },
];

const useCases = [
  {
    title: "New Seller Onboarding",
    description: "Go from 0 to marketplace-ready in days with AI-powered catalog creation",
    savings: "Save 200+ hours",
  },
  {
    title: "Season Planning",
    description: "Use trend data to decide what to produce and stock for upcoming seasons",
    savings: "30% less dead stock",
  },
  {
    title: "Price Optimization",
    description: "Automatically maximize settlement prices across all marketplaces",
    savings: "+5-15% margins",
  },
  {
    title: "Inventory Cleanup",
    description: "Identify cut sizes and slow-movers for clearance or discontinuation",
    savings: "20% holding cost reduction",
  },
];

export default function AIToolsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-violet-50 to-background py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-4">
              <Brain className="h-3 w-3 mr-1" />
              Powered by GPT-4 & Marketplace APIs
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              AI Tools That{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                Cut Costs & Increase Margins
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Real marketplace intelligence, price optimization, and inventory
              analytics. Built from running 500K+ products across Myntra, Flipkart,
              and Amazon.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-2">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">
              How Sellers Use Our Tools
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardContent className="pt-6">
                      <h3 className="font-semibold mb-2">{useCase.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {useCase.description}
                      </p>
                      <Badge variant="secondary" className="text-xs">
                        {useCase.savings}
                      </Badge>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Tools */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            {aiTools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                id={tool.id}
              >
                <Card className="overflow-hidden">
                  <div className={`h-2 bg-gradient-to-r ${tool.gradient}`} />
                  <div className="grid lg:grid-cols-2 gap-8 p-6 md:p-8">
                    {/* Left - Info */}
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${tool.gradient}`}
                        >
                          <tool.icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h2 className="text-xl md:text-2xl font-bold">{tool.name}</h2>
                          <p className="text-sm text-muted-foreground">{tool.tagline}</p>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-6 text-sm md:text-base">
                        {tool.description}
                      </p>

                      <div className="space-y-2 mb-6">
                        {tool.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Metrics */}
                      <div className="grid grid-cols-3 gap-3">
                        {Object.entries(tool.metrics).map(([key, value]) => (
                          <div
                            key={key}
                            className="bg-muted/50 rounded-lg p-2 md:p-3 text-center"
                          >
                            <div className="text-sm md:text-lg font-bold">{value}</div>
                            <div className="text-xs text-muted-foreground capitalize">
                              {key.replace('_', ' ')}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right - Visual Example */}
                    <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-xl p-4 md:p-6">
                      <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        See The Transformation
                      </h3>

                      <div className="space-y-4">
                        {/* Before */}
                        <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4">
                          <div className="flex items-center gap-2 text-xs text-red-600 dark:text-red-400 font-medium mb-2">
                            <div className="h-2 w-2 rounded-full bg-red-500" />
                            BEFORE
                          </div>
                          <p className="text-sm text-red-800 dark:text-red-200 font-mono">
                            {tool.example.before}
                          </p>
                        </div>

                        {/* Arrow */}
                        <div className="flex justify-center">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${tool.gradient}`}>
                            <ArrowRight className="h-5 w-5 text-white rotate-90" />
                          </div>
                        </div>

                        {/* After */}
                        <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
                          <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400 font-medium mb-2">
                            <div className="h-2 w-2 rounded-full bg-green-500" />
                            AFTER
                          </div>
                          <p className="text-sm text-green-800 dark:text-green-200 font-mono">
                            {tool.example.after}
                          </p>
                        </div>
                      </div>

                      <Button className="w-full mt-6" asChild>
                        <Link href="/contact">
                          Try {tool.name.split(" ")[0]}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground">
              Simple process, powerful results
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: 1,
                title: "Connect",
                description: "Link your marketplace accounts or upload data",
              },
              {
                step: 2,
                title: "Analyze",
                description: "AI processes and identifies opportunities",
              },
              {
                step: 3,
                title: "Optimize",
                description: "Get actionable recommendations and automation",
              },
              {
                step: 4,
                title: "Profit",
                description: "See increased margins and reduced costs",
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-violet-600 to-purple-600 border-0">
            <CardContent className="py-12 text-center">
              <Sparkles className="h-12 w-12 text-white mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to Cut Costs & Increase Margins?
              </h2>
              <p className="text-white/80 max-w-xl mx-auto mb-8">
                Join 100+ sellers who save 20-40% on inventory costs and increase
                margins by 5-15% with our AI tools. Start with a free trial.
              </p>
              <div className="flex justify-center gap-4">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/contact">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent text-white border-white hover:bg-white/10"
                  asChild
                >
                  <Link href="/pricing">View Pricing</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
