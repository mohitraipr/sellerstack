"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowRight,
  CheckCircle2,
  Calculator,
  IndianRupee,
  Sparkles,
  Package,
  Zap,
  Clock,
} from "lucide-react";

const pricingCategories = [
  {
    id: "ai-catalog",
    name: "AI Catalog Services",
    description: "AI-powered catalog enhancement and content generation",
    services: [
      {
        name: "AI Title Generation",
        price: 10,
        bulkPrice: 5,
        bulkThreshold: 500,
        unit: "SKU",
      },
      {
        name: "AI Description Writing",
        price: 20,
        bulkPrice: 12,
        bulkThreshold: 500,
        unit: "SKU",
      },
      {
        name: "Image Attribute Extraction",
        price: 15,
        bulkPrice: 8,
        bulkThreshold: 500,
        unit: "image",
      },
      {
        name: "Full Catalog Enhancement",
        price: 35,
        bulkPrice: 20,
        bulkThreshold: 500,
        unit: "SKU",
      },
    ],
  },
  {
    id: "catalog-ops",
    name: "Catalog Operations",
    description: "Manual catalog work and quality assurance",
    services: [
      {
        name: "Image Editing",
        price: 25,
        bulkPrice: 15,
        bulkThreshold: 100,
        unit: "image",
      },
      {
        name: "Category Mapping",
        price: 5,
        bulkPrice: 2,
        bulkThreshold: 1000,
        unit: "SKU",
      },
      {
        name: "Attribute Filling",
        price: 8,
        bulkPrice: 4,
        bulkThreshold: 500,
        unit: "SKU",
      },
      {
        name: "Catalog Audit",
        price: 10000,
        bulkPrice: 8000,
        bulkThreshold: 1,
        unit: "audit",
      },
    ],
  },
  {
    id: "marketplace",
    name: "Marketplace Services",
    description: "Platform setup and integration",
    services: [
      {
        name: "Platform Account Setup",
        price: 3000,
        bulkPrice: 2500,
        bulkThreshold: 3,
        unit: "platform",
      },
      {
        name: "Multi-Platform Setup",
        price: 35000,
        bulkPrice: 30000,
        bulkThreshold: 1,
        unit: "package",
      },
      {
        name: "API Integration",
        price: 50000,
        bulkPrice: 40000,
        bulkThreshold: 1,
        unit: "integration",
      },
      {
        name: "Channel Manager Setup",
        price: 20000,
        bulkPrice: 15000,
        bulkThreshold: 1,
        unit: "setup",
      },
    ],
  },
  {
    id: "operations",
    name: "Operations & Automation",
    description: "Workflow automation and management tools",
    services: [
      {
        name: "Order Automation",
        price: 15000,
        bulkPrice: 12000,
        bulkThreshold: 1,
        unit: "setup",
      },
      {
        name: "Inventory Sync",
        price: 7500,
        bulkPrice: 6000,
        bulkThreshold: 1,
        unit: "month",
      },
      {
        name: "Workflow Automation",
        price: 25000,
        bulkPrice: 20000,
        bulkThreshold: 1,
        unit: "workflow",
      },
      {
        name: "Custom Tool Development",
        price: 50000,
        bulkPrice: 40000,
        bulkThreshold: 1,
        unit: "project",
      },
    ],
  },
];

const enterpriseFeatures = [
  "Dedicated account manager",
  "Custom API access",
  "Priority processing",
  "Volume discounts up to 50%",
  "White-label options",
  "SLA guarantees",
  "24/7 support",
  "Custom integrations",
];

export default function PricingPage() {
  const [skuCount, setSkuCount] = useState(500);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "AI Title Generation",
    "AI Description Writing",
  ]);

  // Calculate costs
  const calculateCost = () => {
    let total = 0;
    let manualCost = 0;

    selectedServices.forEach((serviceName) => {
      const category = pricingCategories.find((c) =>
        c.services.some((s) => s.name === serviceName)
      );
      const service = category?.services.find((s) => s.name === serviceName);
      if (service) {
        const price =
          skuCount >= service.bulkThreshold ? service.bulkPrice : service.price;
        total += price * skuCount;
      }
    });

    // Manual cost estimation (15 mins per SKU at ₹500/hour)
    manualCost = skuCount * 15 * (500 / 60);

    return { total, manualCost, savings: manualCost - total };
  };

  const costs = calculateCost();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-green-50 to-background py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-4">
              Transparent Pricing
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Simple, Honest{" "}
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Pricing
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Pay only for what you use. No hidden fees, no long-term contracts.
              Volume discounts available.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cost Calculator */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-2 border-primary/20">
                <CardHeader className="bg-primary/5">
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Cost Calculator
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Estimate your costs and see how much you save vs. manual work
                  </p>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Left - Inputs */}
                    <div className="space-y-6">
                      <div>
                        <Label className="text-base font-semibold">
                          Number of SKUs/Products
                        </Label>
                        <div className="mt-4 space-y-4">
                          <Slider
                            value={[skuCount]}
                            onValueChange={(value) => setSkuCount(value[0])}
                            min={100}
                            max={10000}
                            step={100}
                          />
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              value={skuCount}
                              onChange={(e) =>
                                setSkuCount(parseInt(e.target.value) || 100)
                              }
                              className="w-32"
                            />
                            <span className="text-muted-foreground">SKUs</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label className="text-base font-semibold">
                          Select Services
                        </Label>
                        <div className="mt-4 space-y-2">
                          {pricingCategories[0].services.map((service) => (
                            <label
                              key={service.name}
                              className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={selectedServices.includes(service.name)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setSelectedServices([
                                      ...selectedServices,
                                      service.name,
                                    ]);
                                  } else {
                                    setSelectedServices(
                                      selectedServices.filter(
                                        (s) => s !== service.name
                                      )
                                    );
                                  }
                                }}
                                className="h-4 w-4"
                              />
                              <div className="flex-1">
                                <span className="font-medium">{service.name}</span>
                                <span className="text-muted-foreground ml-2">
                                  ₹{service.price}/{service.unit}
                                </span>
                              </div>
                              {skuCount >= service.bulkThreshold && (
                                <Badge variant="secondary" className="text-xs">
                                  ₹{service.bulkPrice} bulk
                                </Badge>
                              )}
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right - Results */}
                    <div className="space-y-6">
                      <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
                        <CardContent className="pt-6">
                          <div className="text-center mb-6">
                            <p className="text-sm text-muted-foreground mb-1">
                              Your Estimated Cost
                            </p>
                            <div className="flex items-center justify-center gap-1">
                              <IndianRupee className="h-8 w-8" />
                              <span className="text-5xl font-bold">
                                {costs.total.toLocaleString("en-IN")}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">
                              for {skuCount.toLocaleString()} SKUs
                            </p>
                          </div>

                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                              <span className="text-sm">Manual Cost (estimated)</span>
                              <span className="font-semibold text-red-600">
                                ₹{costs.manualCost.toLocaleString("en-IN")}
                              </span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                              <span className="text-sm">Your Cost</span>
                              <span className="font-semibold text-green-600">
                                ₹{costs.total.toLocaleString("en-IN")}
                              </span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-green-100 rounded-lg">
                              <span className="text-sm font-medium">
                                You Save
                              </span>
                              <span className="font-bold text-green-700">
                                ₹{costs.savings.toLocaleString("en-IN")} (
                                {Math.round((costs.savings / costs.manualCost) * 100)}
                                %)
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Time Saved</p>
                          <p className="text-sm text-muted-foreground">
                            ~{Math.round((skuCount * 15) / 60)} hours of manual work
                          </p>
                        </div>
                      </div>

                      <Button className="w-full" size="lg" asChild>
                        <Link href="/contact">
                          Get Started
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Tables */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Service Pricing</h2>
              <p className="text-muted-foreground">
                Detailed pricing across all service categories
              </p>
            </div>

            <Tabs defaultValue="ai-catalog" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
                {pricingCategories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id}>
                    {category.name.split(" ")[0]}
                  </TabsTrigger>
                ))}
              </TabsList>

              {pricingCategories.map((category) => (
                <TabsContent key={category.id} value={category.id}>
                  <Card>
                    <CardHeader>
                      <CardTitle>{category.name}</CardTitle>
                      <p className="text-muted-foreground">
                        {category.description}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-4">
                        {category.services.map((service) => (
                          <div
                            key={service.name}
                            className="p-4 border rounded-lg"
                          >
                            <h4 className="font-semibold mb-2">{service.name}</h4>
                            <div className="flex items-baseline gap-2">
                              <span className="text-2xl font-bold">
                                ₹{service.price.toLocaleString("en-IN")}
                              </span>
                              <span className="text-muted-foreground">
                                /{service.unit}
                              </span>
                            </div>
                            {service.bulkPrice < service.price && (
                              <p className="text-sm text-green-600 mt-1">
                                ₹{service.bulkPrice}/{service.unit} for{" "}
                                {service.bulkThreshold}+ {service.unit}s
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </section>

      {/* Enterprise */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="bg-gradient-to-r from-slate-900 to-slate-800 text-white border-0">
              <CardContent className="py-12">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <Badge className="bg-white/20 text-white mb-4">
                      Enterprise
                    </Badge>
                    <h2 className="text-3xl font-bold mb-4">
                      Custom Enterprise Solutions
                    </h2>
                    <p className="text-white/80 mb-6">
                      For businesses processing 10,000+ SKUs monthly or requiring
                      custom integrations, we offer tailored enterprise packages.
                    </p>
                    <Button variant="secondary" size="lg" asChild>
                      <Link href="/contact">
                        Contact Sales
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {enterpriseFeatures.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-sm"
                      >
                        <CheckCircle2 className="h-4 w-4 text-green-400" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">
              Pricing Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Do you require long-term contracts?",
                  a: "No. All our services are pay-as-you-go. You only pay for what you use with no minimum commitments.",
                },
                {
                  q: "How do bulk discounts work?",
                  a: "Volume discounts are automatically applied when you exceed the threshold. The more you process, the lower your per-unit cost.",
                },
                {
                  q: "Can I try before I buy?",
                  a: "Yes! We offer a free trial of 100 products for AI catalog services so you can evaluate quality before committing.",
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept all major payment methods including UPI, bank transfer, credit/debit cards, and international wire transfers.",
                },
              ].map((faq, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <h4 className="font-semibold mb-2">{faq.q}</h4>
                    <p className="text-muted-foreground text-sm">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
