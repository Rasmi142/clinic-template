import Link from "next/link";
import { Phone, Mail, MapPin, User, Globe, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t bg-zinc-50 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <span className="text-xl font-bold">A</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-foreground">
                {siteConfig.name.split(" ")[0]}
                <span className="text-primary">{siteConfig.name.split(" ")[1]}</span>
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex space-x-4">
              <Link href={siteConfig.links.facebook} className="h-10 w-10 flex items-center justify-center rounded-full bg-white border hover:bg-primary hover:text-white transition-colors">
                <Globe className="h-5 w-5" />
              </Link>
              <Link href={siteConfig.links.instagram} className="h-10 w-10 flex items-center justify-center rounded-full bg-white border hover:bg-primary hover:text-white transition-colors">
                <User className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-4">
              {["Home", "Services", "Health Blog", "About Us", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-muted-foreground">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start space-x-3 text-muted-foreground">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start space-x-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Business Hours</h3>
            <ul className="space-y-4">
              {siteConfig.contact.timings.map((time) => (
                <li key={time.day} className="flex items-start space-x-3 text-muted-foreground">
                  <Clock className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">{time.day}</p>
                    <p className="text-sm">{time.hours}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved. Built with ❤️ in India.</p>
        </div>
      </div>
    </footer>
  );
}
