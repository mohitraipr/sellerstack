"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Search,
  Rocket,
  Package,
  DollarSign,
  Store,
  Truck,
  BarChart3,
  Code,
  ClipboardList,
  Wallet,
  Headphones,
  Megaphone,
  Factory,
  ArrowRight,
} from "lucide-react";
import {
  enhancedCategories,
  getAllEnhancedServices,
  formatPrice,
} from "@/data/services-enhanced";

const categoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Rocket,
  Package,
  DollarSign,
  Store,
  Truck,
  BarChart3,
  Code,
  ClipboardList,
  Wallet,
  Headphones,
  Megaphone,
  Factory,
};

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const totalServices = getAllEnhancedServices().length;

  const filteredCategories =
    searchQuery.trim() === ""
      ? enhancedCategories
      : enhancedCategories
          .map((category) => ({
            ...category,
            services: category.services.filter(
              (service) =>
                service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                service.tagline.toLowerCase().includes(searchQuery.toLowerCase())
            ),
          }))
          .filter((category) => category.services.length > 0);

  const matchingServicesCount = filteredCategories.reduce(
    (acc, cat) => acc + cat.services.length,
    0
  );

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-background py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-4">
              {totalServices}+ Services
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              E-Commerce Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Everything you need to launch, manage, and scale your e-commerce
              business across all major marketplaces.
            </p>

            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search services..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {searchQuery && (
              <p className="mt-4 text-sm text-muted-foreground">
                Found {matchingServicesCount} services matching &quot;{searchQuery}&quot;
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Category Cards */}
      {!searchQuery && (
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {enhancedCategories.slice(0, 8).map((category, index) => {
                const CategoryIcon = categoryIconMap[category.icon] || Package;
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Link href={`/services/${category.slug}`}>
                      <Card className="h-full hover:shadow-md transition-all hover:border-primary/50 cursor-pointer group">
                        <CardContent className="pt-6">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${category.color} mb-3`}>
                            <CategoryIcon className="h-5 w-5 text-white" />
                          </div>
                          <h3 className="font-semibold group-hover:text-primary transition-colors">
                            {category.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {category.services.length} services
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Services Accordion */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <Accordion
            type="multiple"
            defaultValue={searchQuery ? filteredCategories.map((c) => c.id) : []}
            className="space-y-4"
          >
            {filteredCategories.map((category, categoryIndex) => {
              const CategoryIcon = categoryIconMap[category.icon] || Package;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: categoryIndex * 0.05 }}
                  id={category.id}
                >
                  <AccordionItem value={category.id} className="border rounded-lg px-4">
                    <AccordionTrigger className="hover:no-underline py-4">
                      <div className="flex items-center gap-4">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${category.color}`}>
                          <CategoryIcon className="h-6 w-6 text-white" />
                        </div>
                        <div className="text-left">
                          <h2 className="text-xl font-semibold">
                            {category.name}
                          </h2>
                          <p className="text-sm text-muted-foreground">
                            {category.services.length} services &bull; {category.tagline}
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 pb-2">
                        {category.services.map((service, serviceIndex) => (
                          <motion.div
                            key={service.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.2,
                              delay: serviceIndex * 0.02,
                            }}
                          >
                            <Link href={`/services/${category.slug}/${service.slug}`}>
                              <Card className="h-full hover:shadow-sm transition-shadow cursor-pointer group">
                                <CardHeader className="pb-2">
                                  <div className="flex items-start justify-between">
                                    <CardTitle className="text-sm font-medium leading-tight group-hover:text-primary transition-colors">
                                      {service.name}
                                    </CardTitle>
                                    <Badge variant="outline" className="text-xs shrink-0 ml-2">
                                      {formatPrice(service.pricing)}
                                    </Badge>
                                  </div>
                                </CardHeader>
                                <CardContent>
                                  <p className="text-xs text-muted-foreground line-clamp-2">
                                    {service.tagline}
                                  </p>
                                </CardContent>
                              </Card>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                      <div className="pt-2 pb-4">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/services/${category.slug}`}>
                            View All {category.name}
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              );
            })}
          </Accordion>

          {filteredCategories.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No services found matching your search. Try a different keyword.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">
            Can&apos;t find what you&apos;re looking for?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            We offer custom solutions tailored to your specific needs. Let&apos;s
            discuss how we can help your business.
          </p>
          <Button asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
