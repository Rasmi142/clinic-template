import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppWidget } from "@/components/layout/WhatsAppWidget";
import { ServiceList } from "@/components/services/ServiceList";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { PriceList } from "@/components/services/PriceList";

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* Header */}
        <section className="bg-zinc-50 py-20 border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
                Our <span className="text-primary">Medical</span> Services
              </h1>
              <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
                Discover our comprehensive range of dental and dermatological treatments 
                tailored to your specific needs.
              </p>
            </div>
          </div>
        </section>

        <ServiceList />
        <PriceList />
        <ServiceProcess />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
