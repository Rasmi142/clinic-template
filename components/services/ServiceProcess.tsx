import { SectionHeader } from "@/components/ui/section-header";

const steps = [
  { title: "Book Appointment", desc: "Select your service and preferred time online or via phone." },
  { title: "Consultation", desc: "Meet our experts for a thorough checkup and diagnosis." },
  { title: "Treatment", desc: "Receive personalized treatment using advanced medical technology." },
  { title: "Follow-up", desc: "Regular checkups to ensure long-lasting results and health." },
];

export function ServiceProcess() {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          title="How It Works"
          subtitle="Our simple 4-step process to ensure you get the best medical care."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={step.title} className="relative text-center space-y-4">
              <div className="mx-auto h-16 w-16 rounded-full bg-white border-2 border-primary/20 flex items-center justify-center text-xl font-bold text-primary shadow-sm">
                {idx + 1}
              </div>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
