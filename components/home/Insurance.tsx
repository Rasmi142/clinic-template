import Image from "next/image";

const partners = [
  { name: "ICICI Lombard", logo: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=200&h=100" },
  { name: "Star Health", logo: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=200&h=100" },
  { name: "HDFC ERGO", logo: "https://images.unsplash.com/photo-1614850523523-28c0cc9b2d8c?auto=format&fit=crop&q=80&w=200&h=100" },
  { name: "Apollo Munich", logo: "https://images.unsplash.com/photo-1614850523491-0309199d304a?auto=format&fit=crop&q=80&w=200&h=100" },
];

export function Insurance() {
  return (
    <section className="py-16 bg-zinc-50 border-y">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-bold text-muted-foreground uppercase tracking-widest mb-10">
          We Accept Major Insurance Partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12 opacity-50 hover:opacity-100 transition-opacity">
          {partners.map((partner) => (
            <div key={partner.name} className="grayscale hover:grayscale-0 transition-all">
               <span className="text-xl font-extrabold text-zinc-400">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
