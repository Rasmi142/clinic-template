import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppWidget } from "@/components/layout/WhatsAppWidget";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";

const posts = [
  {
    title: "5 Tips for Maintaining a Healthy Smile",
    excerpt: "Learn the essential daily habits that can keep your teeth white and strong for a lifetime.",
    author: "Dr. Aravind Swamy",
    date: "May 10, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400&h=250",
  },
  {
    title: "Understanding Acne: Causes and Treatments",
    excerpt: "Dermatology expert Dr. Meera explains why acne happens and how modern treatments can help.",
    author: "Dr. Meera Krishnan",
    date: "May 8, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=400&h=250",
  },
  {
    title: "The Benefits of Laser Hair Removal",
    excerpt: "Everything you need to know about laser hair removal and why it's a game changer.",
    author: "Dr. Meera Krishnan",
    date: "May 5, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=400&h=250",
  },
];

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-zinc-50 py-20 border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
                Health <span className="text-primary">Insights</span>
              </h1>
              <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
                Expert advice and tips from our medical professionals to help you 
                live a healthier, more confident life.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Card key={post.title} className="overflow-hidden border shadow-sm hover:shadow-xl transition-all flex flex-col">
                  <div className="relative aspect-video">
                    <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
                  </div>
                  <CardHeader className="flex-grow">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                      <span>{post.date}</span>
                    </div>
                    <CardTitle className="text-xl leading-tight hover:text-primary transition-colors cursor-pointer">
                      {post.title}
                    </CardTitle>
                    <p className="text-muted-foreground mt-3 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </CardHeader>
                  <CardFooter className="pt-0 border-t bg-zinc-50/50 mt-auto p-6">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-sm font-medium">{post.author}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="p-0 h-auto text-primary font-bold">
                        Read More <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
