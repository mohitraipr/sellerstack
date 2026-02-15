"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CheckCircle2,
  Sparkles,
  RefreshCw,
  Package,
  Factory,
  ArrowRight,
  Zap,
  Clock,
  Shield,
} from "lucide-react";
import { products } from "@/data/products";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  RefreshCw,
  Package,
  Factory,
};

const benefits = [
  {
    icon: Zap,
    title: "Built from Experience",
    description:
      "Every product is born from solving real problems at scale in leading e-commerce companies.",
  },
  {
    icon: Clock,
    title: "Save Hours Daily",
    description:
      "Automate repetitive tasks and focus on what matters - growing your business.",
  },
  {
    icon: Shield,
    title: "Enterprise-Grade",
    description:
      "Reliable, secure, and designed to handle high volumes without breaking a sweat.",
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-purple-50 to-background py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-4">
              SaaS Products
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Powerful Tools for{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                E-Commerce Automation
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Transform your e-commerce operations with our suite of
              purpose-built tools. Each product is crafted from years of
              hands-on experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {products.map((product, index) => {
              const ProductIcon = iconMap[product.icon] || Package;
              return (
                <motion.div
                  key={product.id}
                  id={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full overflow-hidden">
                    <div
                      className={`h-3 bg-gradient-to-r ${product.gradient}`}
                    />
                    <CardHeader className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${product.gradient}`}
                        >
                          <ProductIcon className="h-7 w-7 text-white" />
                        </div>
                        <Badge variant="outline" className="text-xs">
                          Coming Soon
                        </Badge>
                      </div>
                      <div>
                        <CardTitle className="text-2xl mb-2">
                          {product.name}
                        </CardTitle>
                        <p className="text-sm font-medium text-muted-foreground">
                          {product.tagline}
                        </p>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <p className="text-muted-foreground">
                        {product.description}
                      </p>
                      <div className="space-y-3">
                        <p className="text-sm font-semibold">Key Features:</p>
                        <ul className="grid gap-2">
                          {product.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-center gap-2 text-sm"
                            >
                              <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Button className="w-full" variant="outline" disabled>
                        Join Waitlist
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Our Products?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built by practitioners who have faced the same challenges you face
              every day
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center border-0 shadow-none bg-background">
                  <CardHeader>
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-orange-500 border-0">
            <CardContent className="py-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Get Early Access
              </h2>
              <p className="text-white/80 max-w-xl mx-auto mb-8">
                Be the first to know when our products launch. Join the waitlist
                and get exclusive early access pricing.
              </p>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">
                  Contact Us for Early Access{" "}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
