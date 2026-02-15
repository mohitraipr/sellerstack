"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
  Target,
  FileCheck,
  Settings,
  Receipt,
  ShieldCheck,
  CreditCard,
  MapPin,
  Award,
  Camera,
  ImagePlus,
  Sparkles,
  FileEdit,
  FolderTree,
  ListChecks,
  Ruler,
  Layers,
  Upload,
  ClipboardCheck,
  Globe,
  Bookmark,
  Tags,
  Wand2,
  Crop,
  RotateCw,
  Video,
  Star,
  TrendingUp,
  Zap,
  Bell,
  Calculator,
  RefreshCw,
  GitMerge,
  Eye,
  AlertTriangle,
  Archive,
  BarChart,
  Repeat,
  Filter,
  ShoppingBag,
  Building,
  Building2,
  Globe2,
  Briefcase,
  Plus,
  Share2,
  Link,
  Route,
  Cog,
  CheckCircle,
  FileSpreadsheet,
  Printer,
  FileBox,
  FileStack,
  Navigation,
  PackageCheck,
  Banknote,
  XCircle,
  GitBranch,
  Clock,
  Boxes,
  HandCoins,
  Calendar,
  MapPinned,
  RotateCcw,
  RefreshCcw,
  AlertCircle,
  Timer,
  LineChart,
  ArrowLeftRight,
  PackageMinus,
  ScanSearch,
  BadgeDollarSign,
  ArrowRightLeft,
  ShieldAlert,
  LayoutDashboard,
  FileCheck2,
  Percent,
  CircleDollarSign,
  FileDigit,
  Activity,
  MessageSquareWarning,
  Coins,
  BookCheck,
  Ticket,
  Bot,
  MessageSquare,
  HeartHandshake,
  AlertOctagon,
  Mail,
  ThumbsUp,
  CalendarCheck,
  BadgePercent,
  Palette,
  Users,
  Smartphone,
  ArrowUpRight,
  Gauge,
  Network,
  Scale,
  Newspaper,
  PackageSearch,
  FolderKanban,
  FileBarChart,
  Scissors,
  CheckCircle2,
  Droplets,
  BoxSelect,
  Warehouse,
  Users2,
  Send,
  Wrench,
  Database,
  Brain,
  MessageCircle,
  Workflow,
  ArrowRightFromLine,
} from "lucide-react";
import {
  serviceCategories,
  searchServices,
  getTotalServiceCount,
} from "@/data/services";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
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
  Target,
  FileCheck,
  Settings,
  Receipt,
  ShieldCheck,
  CreditCard,
  MapPin,
  Award,
  Camera,
  ImagePlus,
  Sparkles,
  FileEdit,
  Search,
  FolderTree,
  ListChecks,
  Ruler,
  Layers,
  Upload,
  ClipboardCheck,
  Globe,
  Bookmark,
  Tags,
  Wand2,
  Crop,
  RotateCw,
  Video,
  Star,
  TrendingUp,
  Zap,
  Bell,
  Calculator,
  RefreshCw,
  GitMerge,
  Eye,
  AlertTriangle,
  Archive,
  BarChart,
  Repeat,
  Filter,
  ShoppingBag,
  Building,
  Building2,
  Globe2,
  Briefcase,
  Plus,
  Share2,
  Link,
  Route,
  Cog,
  CheckCircle,
  FileSpreadsheet,
  Printer,
  FileBox,
  FileStack,
  Navigation,
  PackageCheck,
  Banknote,
  XCircle,
  GitBranch,
  Clock,
  Boxes,
  HandCoins,
  Calendar,
  MapPinned,
  RotateCcw,
  RefreshCcw,
  AlertCircle,
  Timer,
  LineChart,
  ArrowLeftRight,
  PackageMinus,
  ScanSearch,
  BadgeDollarSign,
  ArrowRightLeft,
  ShieldAlert,
  LayoutDashboard,
  FileCheck2,
  Percent,
  CircleDollarSign,
  FileDigit,
  Activity,
  MessageSquareWarning,
  Coins,
  BookCheck,
  Ticket,
  Bot,
  MessageSquare,
  HeartHandshake,
  AlertOctagon,
  Mail,
  ThumbsUp,
  CalendarCheck,
  BadgePercent,
  Palette,
  Users,
  Smartphone,
  ArrowUpRight,
  Gauge,
  Network,
  Scale,
  Newspaper,
  PackageSearch,
  FolderKanban,
  FileBarChart,
  Scissors,
  Needle: Layers,
  CheckCircle2,
  Droplets,
  BoxSelect,
  Warehouse,
  Users2,
  Send,
  Wrench,
  Database,
  Brain,
  MessageCircle,
  Workflow,
  ArrowRightFromLine,
  Cctv: Video,
};

const categoryIconMap: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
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
  const totalServices = getTotalServiceCount();

  const filteredCategories =
    searchQuery.trim() === ""
      ? serviceCategories
      : serviceCategories
          .map((category) => ({
            ...category,
            services: category.services.filter(
              (service) =>
                service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                service.description
                  .toLowerCase()
                  .includes(searchQuery.toLowerCase())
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
                Found {matchingServicesCount} services matching &quot;
                {searchQuery}&quot;
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Accordion
            type="multiple"
            defaultValue={serviceCategories.map((c) => c.id)}
            className="space-y-4"
          >
            {filteredCategories.map((category, categoryIndex) => {
              const CategoryIcon =
                categoryIconMap[category.icon] || Package;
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
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-orange-500">
                          <CategoryIcon className="h-6 w-6 text-white" />
                        </div>
                        <div className="text-left">
                          <h2 className="text-xl font-semibold">
                            {category.name}
                          </h2>
                          <p className="text-sm text-muted-foreground">
                            {category.services.length} services &bull;{" "}
                            {category.description}
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 pb-2">
                        {category.services.map((service, serviceIndex) => {
                          const ServiceIcon = iconMap[service.icon] || Package;
                          return (
                            <motion.div
                              key={service.id}
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{
                                duration: 0.2,
                                delay: serviceIndex * 0.02,
                              }}
                            >
                              <Card className="h-full hover:shadow-sm transition-shadow">
                                <CardHeader className="pb-2">
                                  <div className="flex items-start gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10">
                                      <ServiceIcon className="h-4 w-4 text-primary" />
                                    </div>
                                    <CardTitle className="text-sm font-medium leading-tight">
                                      {service.name}
                                    </CardTitle>
                                  </div>
                                </CardHeader>
                                <CardContent>
                                  <p className="text-xs text-muted-foreground">
                                    {service.description}
                                  </p>
                                </CardContent>
                              </Card>
                            </motion.div>
                          );
                        })}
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
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
