/**
 * Single source of truth for clinic content.
 * Shaped so each collection can later be swapped for a Spring Boot REST payload
 * without touching any component.
 */

export const clinic = {
  name: "Lumina Dental Studio",
  tagline: "Creating Beautiful Smiles with Advanced Dental Care",
  city: "Chennai, Tamil Nadu",
  address: "No. 25, Anna Salai, Nungambakkam, Chennai – 600034",
  phone: "+91 98765 43210",
  emergency: "+91 98765 40000",
  email: "hello@luminadental.com",
  website: "www.luminadental.com",
  whatsapp: "919876543210",

  hours: [
    {
      days: "Monday – Saturday",
      time: "9:00 AM – 8:00 PM",
    },
    {
      days: "Sunday",
      time: "Emergency appointments only",
    },
  ],

  social: {
    instagram: "@luminadental",
    facebook: "Lumina Dental Studio",
    linkedin: "Lumina Dental Studio",
  },
};

export const services = [
  {
    id: "general",
    name: "General Dentistry",
    description:
      "Preventive check-ups, cleaning and gum care with digital diagnostics.",
    duration: "30 min",
    price: "₹800",
    category: "Care",
  },

  {
    id: "cosmetic",
    name: "Cosmetic Dentistry",
    description:
      "Veneers, bonding and contouring designed around your facial harmony.",
    duration: "60 min",
    price: "₹6,500",
    category: "Aesthetics",
  },

  {
    id: "implants",
    name: "Dental Implants",
    description:
      "Guided, single-visit implant placement with lifetime-grade titanium.",
    duration: "90 min",
    price: "₹24,000",
    category: "Restore",
  },

  {
    id: "root-canal",
    name: "Root Canal",
    description: "Single-sitting, microscope-assisted and virtually painless.",
    duration: "60 min",
    price: "₹4,500",
    category: "Restore",
  },

  {
    id: "braces",
    name: "Braces",
    description:
      "Ceramic and self-ligating systems for precise, comfortable movement.",
    duration: "45 min",
    price: "₹28,000",
    category: "Align",
  },

  {
    id: "aligners",
    name: "Clear Aligners",
    description:
      "Invisible 3D-planned trays with a preview of your final smile.",
    duration: "45 min",
    price: "₹85,000",
    category: "Align",
  },

  {
    id: "whitening",
    name: "Teeth Whitening",
    description: "Enamel-safe laser whitening — up to 6 shades in one session.",
    duration: "45 min",
    price: "₹7,500",
    category: "Aesthetics",
  },

  {
    id: "makeover",
    name: "Smile Makeover",
    description: "A full digital smile design led by our cosmetic team.",
    duration: "120 min",
    price: "₹45,000",
    category: "Aesthetics",
  },

  {
    id: "emergency",
    name: "Emergency Care",
    description:
      "Same-day relief for pain, trauma and swelling. Seven days a week.",
    duration: "30 min",
    price: "₹1,200",
    category: "Care",
  },

  {
    id: "pediatric",
    name: "Pediatric Dentistry",
    description:
      "Gentle, playful visits that build lifelong dental confidence.",
    duration: "30 min",
    price: "₹1,000",
    category: "Care",
  },
];

export const technologies = [
  {
    name: "3D CBCT Scanner",
    description:
      "Full-jaw volumetric imaging in nine seconds for millimetre-accurate planning.",
    metric: "9 sec scan",
  },

  {
    name: "Digital X-Ray",
    description:
      "Instant sensors that cut radiation exposure dramatically versus film.",
    metric: "90% less radiation",
  },

  {
    name: "Laser Dentistry",
    description:
      "Soft-tissue lasers for suture-free procedures and faster healing.",
    metric: "Zero-scalpel",
  },

  {
    name: "CAD/CAM Milling",
    description: "Crowns designed and milled in-house while you wait.",
    metric: "Same-day crowns",
  },

  {
    name: "Intraoral Scanner",
    description:
      "Digital impressions replace putty trays — no gagging, no re-dos.",
    metric: "Putty-free",
  },
];

export const whyChooseUs = [
  {
    title: "Digital Dentistry",
    body: "Every treatment is planned in 3D before it ever touches your teeth.",
  },

  {
    title: "Pain-Free Treatment",
    body: "Computer-controlled anaesthesia and sedation options for anxious patients.",
  },

  {
    title: "Modern Equipment",
    body: "European operatories, replaced and recalibrated on a three-year cycle.",
  },

  {
    title: "Certified Specialists",
    body: "Board-certified in implantology, endodontics and orthodontics.",
  },

  {
    title: "Same-Day Appointments",
    body: "Reserved daily slots so urgent cases are never left waiting.",
  },

  {
    title: "Insurance Support",
    body: "Cashless tie-ups and a dedicated coordinator for your paperwork.",
  },
];

export const testimonials = [
  {
    name: "Ananya Ramesh",
    role: "Smile Makeover",
    quote:
      "I had hidden my teeth in photographs for fifteen years. Six weeks with Dr. Meera and I cannot stop smiling. The 3D preview meant I knew exactly what I was getting.",
    rating: 5,
    initials: "AR",
  },

  {
    name: "Karthik Subramanian",
    role: "Dental Implants",
    quote:
      "Two implants placed in a single morning, back at work the next day. Not one moment of pain. The team called me every evening for a week to check in.",
    rating: 5,
    initials: "KS",
  },

  {
    name: "Fathima Noor",
    role: "Clear Aligners",
    quote:
      "The scanner replaced the horrible putty trays and the aligner tracking app kept me honest. Eleven months, completely invisible, perfectly straight.",
    rating: 5,
    initials: "FN",
  },

  {
    name: "Rohan Iyer",
    role: "Pediatric Care",
    quote:
      "My daughter asks when she can go back to the dentist. That sentence alone tells you everything about how this clinic treats children.",
    rating: 5,
    initials: "RI",
  },
];

export const faqs = [
  {
    q: "Do you accept dental insurance?",
    a: "Yes. We have cashless arrangements with most major Indian insurers and TPAs. Our insurance coordinator verifies your eligibility before treatment and handles the entire claim on your behalf.",
  },

  {
    q: "Is a root canal painful?",
    a: "Modern endodontics is performed under profound local anaesthesia with a surgical microscope. Nearly all of our patients report the procedure feels comparable to a routine filling, and most are completed in a single sitting.",
  },

  {
    q: "How long do dental implants last?",
    a: "With good hygiene and regular reviews, implants routinely last 20 years or more. We use only premium titanium systems that carry a manufacturer lifetime warranty on the fixture.",
  },

  {
    q: "What should I do in a dental emergency?",
    a: "Call our emergency line on +91 98765 40000 at any hour. We hold same-day slots every day for trauma, severe pain and swelling, including Sundays.",
  },

  {
    q: "How much does a smile makeover cost?",
    a: "A makeover is fully bespoke, typically starting from ₹45,000 depending on the number of teeth and materials involved. Your first digital consultation includes a written, itemised plan with no obligation.",
  },

  {
    q: "Are clear aligners as effective as braces?",
    a: "For the large majority of crowding, spacing and bite corrections, aligners achieve the same result. Complex skeletal cases may still be best treated with fixed appliances — we will tell you honestly at your assessment.",
  },

  {
    q: "How often should I visit for a check-up?",
    a: "Every six months for most adults. Patients with gum disease, implants or orthodontic appliances are usually reviewed every three to four months.",
  },
];
export const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:30 AM",
  "01:00 PM",
  "02:30 PM",
  "04:00 PM",
  "05:30 PM",
  "07:00 PM",
];
