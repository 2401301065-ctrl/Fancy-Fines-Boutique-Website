import { motion } from "framer-motion";
import { Link } from "wouter";
import { Scissors, Ruler, Sparkles, Shirt, Gem, Pin, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Scissors,
    title: "Custom Stitching",
    desc: "Made-to-measure tailoring tailored precisely to your body and preferences."
  },
  {
    icon: Shirt,
    title: "Suit Designing",
    desc: "Bespoke designer suits crafted from premium fabrics with elegant detailing."
  },
  {
    icon: Pin,
    title: "Blouse Stitching",
    desc: "Intricately designed blouses to perfectly complement your ethnic wear."
  },
  {
    icon: Sparkles,
    title: "Bridal Outfit Customization",
    desc: "Exquisite detailing and flawless fitting for your most important day."
  },
  {
    icon: Gem,
    title: "Party Wear Styling",
    desc: "Stand out with glamorous, perfectly fitted outfits for any event."
  },
  {
    icon: Heart,
    title: "Dress Designing",
    desc: "From concept to creation, we bring your dream dress to life."
  },
  {
    icon: Ruler,
    title: "Alteration & Perfect Fitting",
    desc: "Expert adjustments to make your existing wardrobe fit flawlessly."
  },
  {
    icon: Scissors,
    title: "Fabric Guidance & Styling",
    desc: "Professional advice on fabric selection, colors, and cuts that flatter you."
  }
];

export default function Services() {
  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 mt-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif mb-6"
          >
            Bespoke Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground font-light"
          >
            Experience fashion tailored specifically to you. From concept and fabric selection to the final stitch.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="p-8 border border-border bg-card group hover:border-primary/40 hover:shadow-sm transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">{service.desc}</p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-foreground text-background p-12 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 border border-white/10 rounded-full opacity-50 pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 border border-white/10 rounded-full opacity-50 pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-white">Ready to create something beautiful?</h2>
            <p className="text-white/70 font-light mb-8 max-w-xl mx-auto">
              Book a consultation with our designers to discuss your requirements, preferences, and vision.
            </p>
            <Button asChild size="lg" className="rounded-none bg-white text-foreground hover:bg-white/90">
              <Link href="/contact">Book an Appointment</Link>
            </Button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
