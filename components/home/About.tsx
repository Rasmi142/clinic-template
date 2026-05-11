import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";

export function About() {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl shadow-lg h-64">
                  <Image
                    src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400&h=600"
                    alt="Doctor examining patient"
                    width={400}
                    height={600}
                    className="object-cover h-full w-full"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-lg h-48">
                  <Image
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400&h=400"
                    alt="Modern medical equipment"
                    width={400}
                    height={400}
                    className="object-cover h-full w-full"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="overflow-hidden rounded-2xl shadow-lg h-48">
                  <Image
                    src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=400&h=400"
                    alt="Friendly staff"
                    width={400}
                    height={400}
                    className="object-cover h-full w-full"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-lg h-64">
                  <Image
                    src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400&h=600"
                    alt="Clinic environment"
                    width={400}
                    height={600}
                    className="object-cover h-full w-full"
                  />
                </div>
              </div>
            </div>
            {/* Experience badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-2xl border text-center">
              <p className="text-4xl font-bold text-primary">15+</p>
              <p className="text-sm font-medium text-muted-foreground">Years of Trust</p>
            </div>
          </div>

          <div className="flex-1 space-y-8">
            <div>
              <p className="text-primary font-semibold tracking-wider uppercase text-sm mb-2">About AuraCare</p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Redefining Patient Care with Compassion and Excellence
              </h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At {siteConfig.name}, we believe that every patient deserves high-quality, personalized medical attention. 
              Our multidisciplinary clinic brings together top-tier dental and dermatological expertise under one roof.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Personalized Treatment Plans",
                "Advanced Laser Technology",
                "Hygienic & Safe Environment",
                "Affordable Pricing Packages",
                "Emergency Care Support",
                "Post-Treatment Guidance",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t">
              <div className="flex items-center gap-6">
                {siteConfig.stats.slice(0, 3).map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
