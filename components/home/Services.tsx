import Link from "next/link";
import { Stethoscope, Sparkles, Zap, Heart, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const iconMap: Record<string, any> = {
  Stethoscope,
  Sparkles,
  Zap,
  Heart,
};

export function Services() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Our Premium Services"
          subtitle="We offer a wide range of specialized medical treatments to help you look and feel your best."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteConfig.services.map((service) => {
            const Icon = iconMap[service.icon] || Stethoscope;
            return (
              <Card key={service.id} className="group relative overflow-hidden transition-all hover:-translate-y-2 hover:border-primary/50">
                <div className="absolute top-0 right-0 p-4 opacity-10 transition-opacity group-hover:opacity-20">
                  <Icon className="h-24 w-24 text-primary" />
                </div>
                <CardHeader>
                  <div className="mb-4 h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base line-clamp-2">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.details.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-center text-sm text-muted-foreground">
                        <div className="mr-2 h-1 w-1 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 font-bold text-primary">{service.price}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" className="w-full group/btn text-primary hover:text-primary hover:bg-primary/5 p-0 h-auto" asChild>
                    <Link href={`/services#${service.id}`}>
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Button size="lg" asChild>
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
