import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardContent } from "@/components/ui/card";

const cases = [
  {
    title: "Dental Restoration",
    description: "Complete smile makeover using porcelain veneers and whitening.",
    before: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400&h=300",
    after: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=400&h=300",
  },
  {
    title: "Acne Treatment",
    description: "Advanced laser therapy and medical-grade chemical peels.",
    before: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=400&h=300",
    after: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=400&h=300",
  },
];

export function CaseStudies() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Transformation Gallery"
          subtitle="Real results from our real patients. See the life-changing impact of our treatments."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {cases.map((item) => (
            <Card key={item.title} className="overflow-hidden border shadow-sm hover:shadow-md transition-all">
              <CardContent className="p-0">
                <div className="grid grid-cols-2 gap-1 bg-zinc-200">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={item.before} alt="Before" fill className="object-cover" />
                    <div className="absolute top-4 left-4 bg-black/60 text-white text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-widest backdrop-blur-sm">Before</div>
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={item.after} alt="After" fill className="object-cover" />
                    <div className="absolute top-4 right-4 bg-primary text-white text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-widest">After</div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
