import Image from "next/image";
import { User, Globe, Mail } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { siteConfig } from "@/config/site";

export function Doctors() {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Meet Our Experts"
          subtitle="Our team of highly qualified and experienced medical professionals is dedicated to providing you with the best care."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {siteConfig.doctors.map((doctor) => (
            <div key={doctor.name} className="group relative">
              <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-8 rounded-3xl border shadow-sm transition-all hover:shadow-xl hover:border-primary/20">
                <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-2xl">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1 text-center md:text-left space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{doctor.name}</h3>
                    <p className="text-primary font-semibold">{doctor.role}</p>
                    <p className="text-sm text-muted-foreground mt-1">{doctor.experience}</p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {doctor.description}
                  </p>
                  <div className="flex items-center justify-center md:justify-start gap-4">
                    <button className="h-9 w-9 flex items-center justify-center rounded-full bg-zinc-100 hover:bg-primary hover:text-white transition-colors">
                      <User className="h-4 w-4" />
                    </button>
                    <button className="h-9 w-9 flex items-center justify-center rounded-full bg-zinc-100 hover:bg-primary hover:text-white transition-colors">
                      <Globe className="h-4 w-4" />
                    </button>
                    <button className="h-9 w-9 flex items-center justify-center rounded-full bg-zinc-100 hover:bg-primary hover:text-white transition-colors">
                      <Mail className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
