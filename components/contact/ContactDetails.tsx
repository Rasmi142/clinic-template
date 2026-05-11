import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Card, CardContent } from "@/components/ui/card";

export function ContactDetails() {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Contact Information</h2>
        <div className="space-y-4">
          <Card className="border-none bg-zinc-50 shadow-none">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-bold">Phone</p>
                <p className="text-muted-foreground">{siteConfig.contact.phone}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none bg-zinc-50 shadow-none">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-bold">Email</p>
                <p className="text-muted-foreground">{siteConfig.contact.email}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none bg-zinc-50 shadow-none">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-bold">Address</p>
                <p className="text-muted-foreground">{siteConfig.contact.address}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Business Hours</h2>
        <div className="space-y-3">
          {siteConfig.contact.timings.map((time) => (
            <div key={time.day} className="flex justify-between items-center text-muted-foreground">
              <span className="font-medium text-foreground">{time.day}</span>
              <span>{time.hours}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
