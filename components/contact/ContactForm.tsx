"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { sendContactForm } from "@/lib/api";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  service: z.string().min(1, "Please select a service"),
  date: z.string().min(1, "Please select a preferred date"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      await sendContactForm(data);
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error: any) {
      alert(error.message || "Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="border shadow-xl">
      <CardContent className="p-8">
        <h2 className="text-2xl font-bold mb-8">Book an Appointment</h2>
        
        {isSuccess ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-4">
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto" />
            <h3 className="text-2xl font-bold text-green-900">Success!</h3>
            <p className="text-green-700">
              Your appointment inquiry has been sent. We will contact you shortly to confirm your booking.
            </p>
            <Button variant="outline" onClick={() => setIsSuccess(false)}>Send another message</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Full Name</label>
                <input
                  {...register("name")}
                  className="w-full rounded-xl border bg-zinc-50 px-4 py-3 outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all"
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Email Address</label>
                <input
                  {...register("email")}
                  className="w-full rounded-xl border bg-zinc-50 px-4 py-3 outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all"
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Phone Number</label>
                <input
                  {...register("phone")}
                  className="w-full rounded-xl border bg-zinc-50 px-4 py-3 outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all"
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Select Service</label>
                <select
                  {...register("service")}
                  className="w-full rounded-xl border bg-zinc-50 px-4 py-3 outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all appearance-none"
                >
                  <option value="">Choose a service...</option>
                  {siteConfig.services.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </select>
                {errors.service && <p className="text-xs text-destructive">{errors.service.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Preferred Date</label>
              <input
                type="date"
                {...register("date")}
                className="w-full rounded-xl border bg-zinc-50 px-4 py-3 outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all"
              />
              {errors.date && <p className="text-xs text-destructive">{errors.date.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Message (Optional)</label>
              <textarea
                {...register("message")}
                rows={4}
                className="w-full rounded-xl border bg-zinc-50 px-4 py-3 outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all"
                placeholder="Tell us about your concern..."
              />
            </div>

            <Button type="submit" className="w-full h-14 text-lg gap-2" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  Request Appointment
                </>
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
