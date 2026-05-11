export const siteConfig = {
  name: "AuraCare Clinic",
  description: "Premium Dental & Skin Care Clinic providing world-class healthcare services in Tamil Nadu.",
  url: "https://auracareclinic.com",
  ogImage: "https://auracareclinic.com/og.jpg",
  links: {
    whatsapp: "https://wa.me/919876543210",
    instagram: "https://instagram.com/auracare",
    facebook: "https://facebook.com/auracare",
  },
  contact: {
    phone: "+91 98765 43210",
    email: "info@auracareclinic.com",
    address: "123, Medical Square, Anna Nagar, Chennai, Tamil Nadu 600040",
    googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.284617186!2d80.20967!3d13.0853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52642055555555%3A0x5555555555555555!2sAnna%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    timings: [
      { day: "Mon - Sat", hours: "10:00 AM - 08:00 PM" },
      { day: "Sunday", hours: "10:00 AM - 02:00 PM (By Appointment)" },
    ],
  },
  theme: {
    primary: "teal", // teal, blue, indigo, rose
    accent: "blue",
  },
  services: [
    {
      id: "dental-care",
      title: "Dental Care",
      description: "Comprehensive oral health solutions from routine checkups to advanced surgeries.",
      icon: "Stethoscope",
      details: ["Teeth Whitening", "Root Canal Treatment", "Dental Implants", "Braces & Invisalign"],
      price: "Starts from ₹500",
    },
    {
      id: "skin-treatment",
      title: "Skin Treatment",
      description: "Expert dermatological care for glowing, healthy skin and acne-free confidence.",
      icon: "Sparkles",
      details: ["Acne Treatment", "Chemical Peels", "Laser Therapy", "Anti-Aging"],
      price: "Starts from ₹1,200",
    },
    {
      id: "hair-restoration",
      title: "Hair Restoration",
      description: "Advanced hair fall control and restoration treatments using modern medical techniques.",
      icon: "Zap",
      details: ["PRP Therapy", "Hair Transplant", "Scalp Treatment", "Mesotherapy"],
      price: "Starts from ₹2,500",
    },
    {
      id: "cosmetic-surgery",
      title: "Cosmetic Surgery",
      description: "Enhance your natural beauty with our safe and professional cosmetic procedures.",
      icon: "Heart",
      details: ["Fillers & Botox", "Face Lift", "Skin Tightening", "Scar Removal"],
      price: "Starts from ₹5,000",
    },
  ],
  doctors: [
    {
      name: "Dr. Aravind Swamy",
      role: "Senior Dentist (MDS)",
      experience: "12+ Years Experience",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400",
      description: "Specialist in Implantology and Cosmetic Dentistry with a focus on patient comfort.",
    },
    {
      name: "Dr. Meera Krishnan",
      role: "Dermatologist (MD)",
      experience: "8+ Years Experience",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=400",
      description: "Expert in clinical dermatology and advanced laser skin rejuvenation treatments.",
    },
  ],
  faqs: [
    {
      question: "How do I book an appointment?",
      answer: "You can book an appointment by clicking the 'Book Appointment' button, calling us directly, or via our WhatsApp widget.",
    },
    {
      question: "Do you offer emergency dental services?",
      answer: "Yes, we provide emergency dental care. Please call our emergency number for immediate assistance.",
    },
    {
      question: "What are your consultation charges?",
      answer: "General consultation starts from ₹500. Specific treatment costs vary based on the procedure.",
    },
  ],
  stats: [
    { label: "Happy Patients", value: "15,000+" },
    { label: "Expert Doctors", value: "10+" },
    { label: "Years Experience", value: "15+" },
    { label: "Awards Won", value: "25+" },
  ],
  testimonials: [
    {
      name: "Suresh Kumar",
      comment: "Best dental experience I've ever had. Dr. Aravind is extremely professional and the clinic is very hygienic.",
      rating: 5,
    },
    {
      name: "Priya Rajan",
      comment: "I've been coming here for skin treatment for 6 months. My acne is completely gone. Highly recommend Dr. Meera!",
      rating: 5,
    },
  ],
};

export type SiteConfig = typeof siteConfig;
