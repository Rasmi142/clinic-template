import { Star, Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export function Testimonials() {
  return (
    <section className="py-24 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-32 opacity-5 pointer-events-none">
        <Quote className="h-64 w-64" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Patient Success Stories"
          subtitle="Don't just take our word for it. Hear what our patients have to say about their experience at AuraCare Clinic."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.testimonials.map((testimonial, idx) => (
            <Card key={idx} className="bg-zinc-50 border-none shadow-none hover:bg-white hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="italic text-muted-foreground leading-relaxed mb-6">
                  "{testimonial.comment}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Verified Patient</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
