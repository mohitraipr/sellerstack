import Link from "next/link";
import { Layers, Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  services: [
    { name: "All Services", href: "/services" },
    { name: "AI Tools", href: "/ai-tools" },
    { name: "Catalog Management", href: "/services/catalog" },
    { name: "Marketplace Integration", href: "/services/marketplace" },
  ],
  products: [
    { name: "AI Catalog Generator", href: "/ai-tools#vision-catalog" },
    { name: "Smart Title Generator", href: "/ai-tools#title-generator" },
    { name: "Description Generator", href: "/ai-tools#description" },
    { name: "Pricing Calculator", href: "/pricing" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-orange-500">
                <Layers className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                SellerStack
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your complete e-commerce technology partner. 145+ services to
              scale your business.
            </p>
            <div className="flex gap-4">
              <a
                href="https://in.linkedin.com/in/mohit-rai-376008278"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/mohitraipr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <a href="mailto:bhupesh.tiwari6@gmail.com" className="hover:text-foreground">
                  bhupesh.tiwari6@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <a href="tel:+918299256586" className="hover:text-foreground">
                  +91 8299256586
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} SellerStack. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built with expertise from leading e-commerce companies
          </p>
        </div>
      </div>
    </footer>
  );
}
