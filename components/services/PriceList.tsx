import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/section-header";
import { Check } from "lucide-react";

export function PriceList() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Transparent Pricing"
          subtitle="We believe in fair and transparent pricing. Here are some of our standard treatment price ranges."
        />

        <div className="max-w-4xl mx-auto overflow-hidden rounded-3xl border shadow-sm bg-white">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 border-b">
                <th className="px-8 py-6 font-bold text-foreground">Treatment / Service</th>
                <th className="px-8 py-6 font-bold text-foreground text-right">Estimated Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {siteConfig.services.map((service) => (
                <tr key={service.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-8 py-6">
                    <p className="font-bold text-foreground">{service.title}</p>
                    <p className="text-sm text-muted-foreground">{service.details[0]} & more</p>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
                      {service.price}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-8 bg-zinc-50 border-t">
            <p className="text-sm text-muted-foreground text-center italic">
              * Note: Final costs may vary based on individual diagnosis and specific treatment requirements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
