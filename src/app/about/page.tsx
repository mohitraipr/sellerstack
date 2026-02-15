"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Code2,
  Building2,
  Zap,
  Users,
  Target,
  ArrowRight,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  Award,
} from "lucide-react";
import { getTotalServiceCount } from "@/data/services";

const stats = [
  { label: "E-Commerce Services", value: "145+" },
  { label: "Automation Tools Built", value: "88+" },
  { label: "Lines of Code", value: "50K+" },
  { label: "Platforms Integrated", value: "8+" },
];

const expertise = [
  {
    icon: Building2,
    title: "Enterprise E-Commerce",
    description:
      "Experience working at one of India's largest e-commerce companies, handling millions of orders and SKUs.",
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Node.js, React, Python, Flutter - building everything from browser automation to production ERPs.",
  },
  {
    icon: Zap,
    title: "Automation Expert",
    description:
      "88+ tools built for marketplace automation, catalog management, pricing, and logistics.",
  },
  {
    icon: Users,
    title: "Multi-Platform Integration",
    description:
      "Deep expertise in Shopify, Myntra, Flipkart, Amazon, Ajio, and international platforms like 1688.",
  },
];

const journey = [
  {
    year: "Experience",
    title: "E-Commerce Operations",
    description:
      "Worked at a leading e-commerce company managing operations across multiple marketplaces, understanding the pain points sellers face daily.",
  },
  {
    year: "Built",
    title: "88+ Automation Tools",
    description:
      "Developed internal tools for catalog management, pricing automation, returns processing, and logistics optimization.",
  },
  {
    year: "Created",
    title: "Enterprise ERP Systems",
    description:
      "Built complete production tracking systems (KOTTY-TRACK, NOWI ERP) handling manufacturing, payroll, and inventory.",
  },
  {
    year: "Now",
    title: "SellerStack",
    description:
      "Launching a comprehensive platform to help other sellers benefit from the same tools and expertise.",
  },
];

const technologies = [
  "JavaScript/TypeScript",
  "Python",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Flutter",
  "MySQL",
  "PostgreSQL",
  "Selenium",
  "OpenAI GPT",
  "XGBoost",
  "AWS S3",
  "Google Cloud",
  "Vercel",
  "Shopify API",
  "Myntra API",
  "Flipkart API",
];

export default function AboutPage() {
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
              About SellerStack
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Built by an{" "}
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                E-Commerce Veteran
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Bringing enterprise-level e-commerce expertise to businesses of
              all sizes.
            </p>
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
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl font-bold text-primary">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="prose prose-lg max-w-none"
            >
              <h2 className="text-3xl font-bold mb-6">The Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Working at one of India&apos;s largest e-commerce companies, I
                  saw firsthand the challenges sellers face every day -
                  managing catalogs across multiple platforms, handling returns,
                  optimizing pricing, and coordinating logistics.
                </p>
                <p>
                  Over the years, I built{" "}
                  <strong className="text-foreground">88+ automation tools</strong>{" "}
                  to solve these problems. From browser automation scripts that
                  handle bulk operations to AI-powered catalog enhancement systems,
                  these tools saved countless hours and reduced errors.
                </p>
                <p>
                  <strong className="text-foreground">SellerStack</strong> is the
                  culmination of this experience. It&apos;s not just a services
                  company - it&apos;s a technology partner that brings
                  enterprise-level capabilities to sellers of all sizes.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Core Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Years of hands-on experience across the e-commerce technology stack
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {expertise.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">The Journey</h2>
            <div className="space-y-8">
              {journey.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6"
                >
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                      {index + 1}
                    </div>
                    {index < journey.length - 1 && (
                      <div className="w-px h-full bg-border mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <Badge variant="outline" className="mb-2">
                      {item.year}
                    </Badge>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Technologies</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The tools and technologies powering SellerStack solutions
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
                viewport={{ once: true }}
              >
                <Badge variant="secondary" className="text-sm py-1.5 px-3">
                  {tech}
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Let&apos;s Build Something Together
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Whether you need help with marketplace integration, automation, or
            custom solutions, I&apos;m here to help.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">
              Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
