"use client";

import { CheckCircle2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function ServiceList() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-32">
          {siteConfig.services.map((service, idx) => (
            <div 
              key={service.id} 
              id={service.id}
              className={`flex flex-col gap-12 lg:flex-row lg:items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 space-y-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="text-lg font-bold">{idx + 1}</span>
                </div>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl">{service.title}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.details.map((detail) => (
                    <div key={detail} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      <span className="font-medium">{detail}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-6">
                  <Button size="lg" className="gap-2" asChild>
                    <Link href="/contact">
                      Book Consultation
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex-1">
                <div className="aspect-[4/3] overflow-hidden rounded-3xl border shadow-2xl relative">
                   <div className="absolute inset-0 bg-primary/5" />
                   <img 
                    src={`https://images.unsplash.com/photo-${1500000000000 + idx}?auto=format&fit=crop&q=80&w=800&h=600`}
                    alt={service.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800&h=600";
                    }}
                   />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
