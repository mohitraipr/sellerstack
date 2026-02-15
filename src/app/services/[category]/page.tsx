"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  enhancedCategories,
  getCategoryBySlug,
  formatPrice,
  type EnhancedService,
} from "@/data/services-enhanced";

// Icon imports
import {
  Rocket, Package, DollarSign, Store, Truck, BarChart3, Code,
  ClipboardList, Wallet, Headphones, Megaphone, Factory,
  Target, FileCheck, Settings, Receipt, ShieldCheck, CreditCard,
  MapPin, Award, Camera, ImagePlus, Sparkles, FileEdit, Search,
  FolderTree, ListChecks, Ruler, Layers, Upload, ClipboardCheck,
  Globe, Bookmark, Tags, Wand2, Crop, RotateCw, Video, Star,
  TrendingUp, Zap, Bell, Calculator, RefreshCw, GitMerge, Eye,
  AlertTriangle, Archive, BarChart, Repeat, Filter, ShoppingBag,
  Building, Building2, Globe2, Briefcase, Plus, Share2, Link as LinkIcon,
  Route, Cog, CheckCircle, FileSpreadsheet, Printer, FileBox, FileStack,
  Navigation, PackageCheck, Banknote, XCircle, GitBranch, Clock, Boxes,
  HandCoins, Calendar, MapPinned, RotateCcw, RefreshCcw, AlertCircle,
  Timer, LineChart, ArrowLeftRight, PackageMinus, ScanSearch,
  BadgeDollarSign, ArrowRightLeft, ShieldAlert, LayoutDashboard,
  FileCheck2, Percent, CircleDollarSign, FileDigit, Activity,
  MessageSquareWarning, Coins, BookCheck, Ticket, Bot, MessageSquare,
  HeartHandshake, AlertOctagon, Mail, ThumbsUp, CalendarCheck,
  BadgePercent, Palette, Users, Smartphone, ArrowUpRight, Gauge, Network,
  Scale, Newspaper, PackageSearch, FolderKanban, FileBarChart, Scissors,
  CheckCircle2, Droplets, BoxSelect, Warehouse, Users2, Send, Wrench,
  Database, Brain, MessageCircle, Workflow, ArrowRightFromLine,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Rocket, Package, DollarSign, Store, Truck, BarChart3, Code,
  ClipboardList, Wallet, Headphones, Megaphone, Factory,
  Target, FileCheck, Settings, Receipt, ShieldCheck, CreditCard,
  MapPin, Award, Camera, ImagePlus, Sparkles, FileEdit, Search,
  FolderTree, ListChecks, Ruler, Layers, Upload, ClipboardCheck,
  Globe, Bookmark, Tags, Wand2, Crop, RotateCw, Video, Star,
  TrendingUp, Zap, Bell, Calculator, RefreshCw, GitMerge, Eye,
  AlertTriangle, Archive, BarChart, Repeat, Filter, ShoppingBag,
  Building, Building2, Globe2, Briefcase, Plus, Share2, Link: LinkIcon,
  Route, Cog, CheckCircle, FileSpreadsheet, Printer, FileBox, FileStack,
  Navigation, PackageCheck, Banknote, XCircle, GitBranch, Clock, Boxes,
  HandCoins, Calendar, MapPinned, RotateCcw, RefreshCcw, AlertCircle,
  Timer, LineChart, ArrowLeftRight, PackageMinus, ScanSearch,
  BadgeDollarSign, ArrowRightLeft, ShieldAlert, LayoutDashboard,
  FileCheck2, Percent, CircleDollarSign, FileDigit, Activity,
  MessageSquareWarning, Coins, BookCheck, Ticket, Bot, MessageSquare,
  HeartHandshake, AlertOctagon, Mail, ThumbsUp, CalendarCheck,
  BadgePercent, Palette, Users, Smartphone, ArrowUpRight, Gauge, Network,
  Scale, Newspaper, PackageSearch, FolderKanban, FileBarChart, Scissors,
  CheckCircle2, Droplets, BoxSelect, Warehouse, Users2, Send, Wrench,
  Database, Brain, MessageCircle, Workflow, ArrowRightFromLine,
};

interface PageProps {
  params: Promise<{ category: string }>;
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const CategoryIcon = iconMap[category.icon] || Package;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className={`bg-gradient-to-b ${category.color.replace('from-', 'from-').replace('to-', 'to-')}/10 to-background py-16`}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Services
            </Link>

            <div className="flex items-center gap-4 mb-6">
              <div className={`flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br ${category.color}`}>
                <CategoryIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <Badge variant="secondary" className="mb-2">
                  {category.services.length} Services
                </Badge>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                  {category.name}
                </h1>
              </div>
            </div>

            <p className="text-xl text-muted-foreground mb-2">
              {category.tagline}
            </p>
            <p className="text-muted-foreground">
              {category.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {category.services.map((service, index) => {
              const ServiceIcon = iconMap[service.icon] || Package;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link href={`/services/${category.slug}/${service.slug}`}>
                    <Card className="h-full hover:shadow-lg transition-all hover:border-primary/50 cursor-pointer group">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                            <ServiceIcon className="h-5 w-5 text-primary" />
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {formatPrice(service.pricing)}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg mt-3 group-hover:text-primary transition-colors">
                          {service.name}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {service.tagline}
                        </p>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                          {service.description}
                        </p>
                        <div className="flex items-center text-sm text-primary font-medium">
                          Learn More
                          <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">
            Need a custom solution?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            We offer custom packages combining multiple services for your specific needs.
          </p>
          <Button asChild>
            <Link href="/contact">
              Get a Custom Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
