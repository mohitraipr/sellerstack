"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  IndianRupee,
  Package,
  Sparkles,
} from "lucide-react";
import {
  getServiceBySlug,
  getCategoryBySlug,
  getRelatedServices,
  formatPrice,
  type EnhancedService,
} from "@/data/services-enhanced";

interface PageProps {
  params: Promise<{ category: string; slug: string }>;
}

export default async function ServicePage({ params }: PageProps) {
  const { category: categorySlug, slug } = await params;
  const service = getServiceBySlug(categorySlug, slug);
  const category = getCategoryBySlug(categorySlug);

  if (!service || !category) {
    notFound();
  }

  const relatedServices = getRelatedServices(service.id, service.relatedServices);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-background py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <Link href="/services" className="hover:text-foreground">
                Services
              </Link>
              <span>/</span>
              <Link
                href={`/services/${category.slug}`}
                className="hover:text-foreground"
              >
                {category.name}
              </Link>
              <span>/</span>
              <span className="text-foreground">{service.name}</span>
            </div>

            <Badge variant="secondary" className="mb-4">
              {category.name}
            </Badge>

            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
              {service.name}
            </h1>

            <p className="text-xl text-primary font-medium mb-4">
              {service.tagline}
            </p>

            <p className="text-lg text-muted-foreground mb-6">
              {service.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-lg">
                <IndianRupee className="h-5 w-5 text-primary" />
                <span className="font-semibold">
                  Starting from ₹{service.pricing.startingPrice.toLocaleString("en-IN")}
                </span>
                <span className="text-muted-foreground">
                  /{service.pricing.unit}
                </span>
              </div>
              {service.pricing.bulkPrice && (
                <div className="text-sm text-muted-foreground">
                  Bulk: ₹{service.pricing.bulkPrice.toLocaleString("en-IN")}/
                  {service.pricing.bulkUnit}
                </div>
              )}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {service.timeline}
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Get a Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Schedule a Call</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-2">Are you facing this?</h2>
              <p className="text-muted-foreground mb-8">
                Common challenges that our clients face before working with us
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                {service.problems.map((problem, index) => (
                  <Card key={index} className="border-red-200 bg-red-50/50">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 text-sm font-medium">
                          {index + 1}
                        </div>
                        <p className="text-sm">{problem}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-2">Here&apos;s how we fix it</h2>
              <p className="text-muted-foreground mb-8">
                Our solution addresses each of these challenges
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                {service.solutions.map((solution, index) => (
                  <Card key={index} className="border-green-200 bg-green-50/50">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                        <p className="text-sm">{solution}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-2">How It Works</h2>
              <p className="text-muted-foreground mb-8">
                Our simple, proven process
              </p>

              <div className="grid md:grid-cols-4 gap-6">
                {service.process.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <Card className="h-full text-center">
                      <CardHeader>
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold mb-2">
                          {step.step}
                        </div>
                        <CardTitle className="text-base">{step.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          {step.description}
                        </p>
                      </CardContent>
                    </Card>
                    {index < service.process.length - 1 && (
                      <div className="hidden md:block absolute top-1/3 -right-3 text-muted-foreground">
                        <ArrowRight className="h-6 w-6" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Deliverables & Pricing */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Deliverables */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold mb-6">What You Get</h2>
                <Card>
                  <CardContent className="pt-6">
                    <ul className="space-y-3">
                      {service.deliverables.map((item, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Pricing Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold mb-6">Pricing</h2>
                <Card className="border-2 border-primary">
                  <CardHeader className="bg-primary/5">
                    <CardTitle className="flex items-center justify-between">
                      <span>Starting from</span>
                      <Badge>Popular</Badge>
                    </CardTitle>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="text-4xl font-bold">
                        ₹{service.pricing.startingPrice.toLocaleString("en-IN")}
                      </span>
                      <span className="text-muted-foreground">
                        /{service.pricing.unit}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    {service.pricing.bulkPrice && (
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-sm font-medium">Volume Pricing</p>
                        <p className="text-sm text-muted-foreground">
                          ₹{service.pricing.bulkPrice.toLocaleString("en-IN")}/
                          {service.pricing.bulkUnit}
                        </p>
                      </div>
                    )}
                    {service.pricing.enterpriseAvailable && (
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-sm font-medium">Enterprise</p>
                        <p className="text-sm text-muted-foreground">
                          Custom pricing for large volumes
                        </p>
                      </div>
                    )}
                    <Separator />
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      Timeline: {service.timeline}
                    </div>
                    <Button className="w-full" size="lg" asChild>
                      <Link href="/contact">Get Started</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">Related Services</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {relatedServices.slice(0, 3).map((related) => (
                  <Link
                    key={related.id}
                    href={`/services/${related.categorySlug}/${related.slug}`}
                  >
                    <Card className="h-full hover:shadow-md transition-shadow cursor-pointer group">
                      <CardHeader>
                        <CardTitle className="text-base group-hover:text-primary transition-colors">
                          {related.name}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {related.tagline}
                        </p>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="text-xs">
                            {formatPrice(related.pricing)}
                          </Badge>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-orange-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss how {service.name} can help your e-commerce business
            grow.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent text-white border-white hover:bg-white/10"
              asChild
            >
              <Link href={`/services/${category.slug}`}>
                View All {category.name}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
