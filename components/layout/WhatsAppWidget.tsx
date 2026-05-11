"use client";

import * as React from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

const quickReplies = [
  { label: "Book Appointment", msg: "I want to book an appointment." },
  { label: "Skin Consultation", msg: "I'm interested in a skin consultation." },
  { label: "Dental Care", msg: "I have a question about dental treatments." },
  { label: "Contact Clinic", msg: "I'd like to speak with someone from the clinic." },
];

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = React.useState(false);

  const openWhatsApp = (msg: string) => {
    const encodedMsg = encodeURIComponent(msg);
    window.open(`${siteConfig.links.whatsapp}?text=${encodedMsg}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-80 overflow-hidden rounded-2xl bg-white shadow-2xl border"
          >
            {/* Header */}
            <div className="bg-primary p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{siteConfig.name}</h3>
                    <p className="text-xs text-white/80">Typically replies in 15 mins</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="hover:text-white/60">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4 bg-zinc-50">
              <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm text-sm border">
                <p>Hi 👋 Welcome to {siteConfig.name}!</p>
                <p className="mt-1">How can we help you today?</p>
              </div>

              <div className="space-y-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply.label}
                    onClick={() => openWhatsApp(reply.msg)}
                    className="flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 text-sm font-medium transition-all hover:border-primary hover:text-primary hover:shadow-sm"
                  >
                    {reply.label}
                    <Send className="h-3 w-3" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        size="icon"
        className="h-14 w-14 rounded-full shadow-2xl bg-[#25D366] hover:bg-[#20ba59]"
        onClick={() => setIsOpen(!isOpen)}
      >
        <MessageCircle className="h-7 w-7 text-white" />
      </Button>
    </div>
  );
}
