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
} from "lucide-react";
import { serviceCategories, getTotalServiceCount } from "@/data/services";
import { products } from "@/data/products";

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
    title: "88+ Automation Tools",
    description: "Built and battle-tested tools for marketplace automation",
  },
  {
    icon: Building,
    title: "Enterprise Experience",
    description: "Experience from one of India's largest e-commerce companies",
  },
  {
    icon: Users,
    title: "End-to-End Support",
    description: "From onboarding to scaling, we've got you covered",
  },
];

const platforms = [
  "Shopify",
  "Myntra",
  "Flipkart",
  "Amazon",
  "Ajio",
  "Nykaa",
  "Meesho",
  "1688",
];

export default function Home() {
  const totalServices = getTotalServiceCount();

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
              {totalServices}+ E-Commerce Services
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Your Complete{" "}
              <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                E-Commerce Technology
              </span>{" "}
              Partner
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              From brand onboarding to analytics, we provide everything you need
              to scale your e-commerce business. AI-powered tools, marketplace
              integrations, and custom solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/services">
                  Explore Services <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </motion.div>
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

      {/* Features */}
      <section className="py-20">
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
                <Card className="h-full text-center border-0 shadow-none bg-muted/30">
                  <CardHeader>
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-orange-500">
                      <feature.icon className="h-6 w-6 text-white" />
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
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              13 Categories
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
            {serviceCategories.map((category, index) => {
              const IconComponent = iconMap[category.icon] || Package;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Link href={`/services#${category.id}`}>
                    <Card className="h-full hover:shadow-md transition-shadow cursor-pointer group">
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                            <IconComponent className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-base">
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
                          {category.description}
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

      {/* SaaS Products Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              Coming Soon
            </Badge>
            <h2 className="text-3xl font-bold mb-4">SaaS Products</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Powerful tools built from years of e-commerce automation
              experience
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full overflow-hidden">
                  <div
                    className={`h-2 bg-gradient-to-r ${product.gradient}`}
                  />
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">{product.name}</CardTitle>
                      <Badge variant="outline">Coming Soon</Badge>
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {product.tagline}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {product.description}
                    </p>
                    <ul className="space-y-2">
                      {product.features.slice(0, 3).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm"
                        >
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild>
              <Link href="/products">
                Learn More About Products{" "}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-orange-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Scale Your E-Commerce Business?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Let&apos;s discuss how our {totalServices}+ services and upcoming
            SaaS products can help you grow.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/contact">
              Get Started Today <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
