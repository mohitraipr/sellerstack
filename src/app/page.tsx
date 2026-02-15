"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Rocket,
  Package,
  DollarSign,
  Store,
  Truck,
  BarChart3,
  Code,
  Sparkles,
  CheckCircle2,
  Zap,
  Users,
  Building,
  ClipboardList,
  Wallet,
  Headphones,
  Megaphone,
  Factory,
  Clock,
  IndianRupee,
  Eye,
  FileEdit,
  Brain,
  Search,
  TrendingUp,
} from "lucide-react";
import { enhancedCategories, getAllEnhancedServices } from "@/data/services-enhanced";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Rocket,
  Package,
  DollarSign,
  Store,
  Truck,
  BarChart3,
  Code,
  Sparkles,
  ClipboardList,
  Wallet,
  Headphones,
  Megaphone,
  Factory,
};

const features = [
  {
    icon: Zap,
    title: "AI-Powered Tools",
    description: "GPT-4 Vision powered catalog enhancement at 30x speed",
  },
  {
    icon: Building,
    title: "Enterprise Experience",
    description: "Built by e-commerce veterans from India's top companies",
  },
  {
    icon: Users,
    title: "End-to-End Support",
    description: "145+ services covering your entire e-commerce journey",
  },
];

const platforms = [
  "Myntra",
  "Flipkart",
  "Amazon",
  "Ajio",
  "Nykaa",
  "Meesho",
  "Shopify",
  "1688",
];

const stats = [
  { value: "500K+", label: "Products Processed" },
  { value: "+15%", label: "Avg Margin Increase" },
  { value: "30%", label: "Inventory Cost Cut" },
  { value: "30x", label: "Faster Processing" },
];

const aiTools = [
  {
    icon: Search,
    name: "Marketplace Intelligence",
    description: "Real-time keyword trends & competitor tracking from Myntra/Flipkart",
    href: "/ai-tools#market-intelligence",
  },
  {
    icon: TrendingUp,
    name: "Sales Trend Engine",
    description: "Identify bestsellers, cut-sizes, and slow-movers instantly",
    href: "/ai-tools#trend-engine",
  },
  {
    icon: IndianRupee,
    name: "Price Optimizer",
    description: "Auto-maximize settlement prices for +5-15% margins",
    href: "/ai-tools#price-optimizer",
  },
  {
    icon: Eye,
    name: "AI Vision Catalog",
    description: "Extract attributes from images using GPT-4 Vision",
    href: "/ai-tools#vision-catalog",
  },
];

export default function Home() {
  const totalServices = getAllEnhancedServices().length;

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-background py-20 md:py-32">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-4">
              <Sparkles className="h-3 w-3 mr-1" />
              AI-Powered E-Commerce Solutions
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Scale Your E-Commerce with{" "}
              <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                AI-Powered Tools
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              145+ services and AI tools built from real e-commerce experience.
              Process catalogs 30x faster, reduce errors to zero, and save 88%
              vs. manual work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/ai-tools">
                  Try AI Tools <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b bg-muted/30">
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
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-12 border-b">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground mb-6">
            Trusted integrations with leading marketplaces
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {platforms.map((platform) => (
              <span
                key={platform}
                className="text-lg font-semibold text-muted-foreground/60"
              >
                {platform}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* AI Tools Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              <Brain className="h-3 w-3 mr-1" />
              Powered by GPT-4 & Custom AI
            </Badge>
            <h2 className="text-3xl font-bold mb-4">
              AI Tools That Transform Your Catalog
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We built these tools for ourselves at scale. Now we offer them to
              you.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {aiTools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={tool.href}>
                  <Card className="h-full hover:shadow-lg transition-all hover:border-primary/50 cursor-pointer group">
                    <CardHeader>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 mb-4 group-hover:scale-110 transition-transform">
                        <tool.icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">
                        {tool.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {tool.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild>
              <Link href="/ai-tools">
                Explore All AI Tools <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why SellerStack?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built by e-commerce veterans who understand your challenges
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center border-0 shadow-none bg-background">
                  <CardHeader>
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-orange-500">
                      <feature.icon className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              {enhancedCategories.length} Categories
            </Badge>
            <h2 className="text-3xl font-bold mb-4">
              {totalServices}+ Services Across Every E-Commerce Need
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From setting up your brand to optimizing operations, we cover the
              entire e-commerce lifecycle
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-7xl mx-auto">
            {enhancedCategories.slice(0, 8).map((category, index) => {
              const IconComponent = iconMap[category.icon] || Package;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Link href={`/services/${category.slug}`}>
                    <Card className="h-full hover:shadow-md transition-shadow cursor-pointer group">
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${category.color}`}>
                            <IconComponent className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-base group-hover:text-primary transition-colors">
                              {category.name}
                            </CardTitle>
                            <p className="text-xs text-muted-foreground">
                              {category.services.length} services
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {category.tagline}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/services">
                View All {totalServices} Services{" "}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">
                Transparent Pricing
              </Badge>
              <h2 className="text-3xl font-bold mb-4">
                Simple, Honest Pricing
              </h2>
              <p className="text-muted-foreground">
                Pay only for what you use. No hidden fees.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-lg">AI Title Generation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline justify-center gap-1 mb-2">
                    <IndianRupee className="h-5 w-5" />
                    <span className="text-4xl font-bold">10</span>
                    <span className="text-muted-foreground">/SKU</span>
                  </div>
                  <p className="text-sm text-green-600">₹5/SKU for 500+</p>
                </CardContent>
              </Card>

              <Card className="text-center border-2 border-primary">
                <CardHeader>
                  <Badge className="mx-auto mb-2">Popular</Badge>
                  <CardTitle className="text-lg">Full Catalog Enhancement</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline justify-center gap-1 mb-2">
                    <IndianRupee className="h-5 w-5" />
                    <span className="text-4xl font-bold">35</span>
                    <span className="text-muted-foreground">/SKU</span>
                  </div>
                  <p className="text-sm text-green-600">₹20/SKU for 500+</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-lg">Image Attribute Extraction</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline justify-center gap-1 mb-2">
                    <IndianRupee className="h-5 w-5" />
                    <span className="text-4xl font-bold">15</span>
                    <span className="text-muted-foreground">/image</span>
                  </div>
                  <p className="text-sm text-green-600">₹8/image for 500+</p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-8">
              <Button asChild>
                <Link href="/pricing">
                  View Full Pricing & Calculator{" "}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-orange-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your E-Commerce Operations?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Join 100+ sellers who have processed 500,000+ products with our AI
            tools. Start with a free trial of 100 products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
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
        </div>
      </section>
    </div>
  );
}
