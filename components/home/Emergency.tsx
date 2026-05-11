import { Phone, AlertCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

export function Emergency() {
  return (
    <section className="py-20 bg-destructive/5 border-y border-destructive/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white p-8 md:p-12 rounded-[2rem] border-2 border-destructive/20 shadow-xl shadow-destructive/5">
          <div className="flex items-center gap-6">
            <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center animate-pulse">
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Need Urgent Medical Care?</h2>
              <p className="text-muted-foreground mt-2 text-lg">We provide emergency dental and skin treatments during business hours.</p>
            </div>
          </div>
          <Button size="lg" variant="destructive" className="h-16 px-10 text-xl font-bold rounded-2xl group" asChild>
            <a href={`tel:${siteConfig.contact.phone}`}>
              <Phone className="mr-3 h-6 w-6 transition-transform group-hover:rotate-12" />
              {siteConfig.contact.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
