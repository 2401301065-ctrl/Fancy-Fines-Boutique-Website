import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

import styleDesignerSuits from "@/assets/style-designer-suits.png";
import styleCustomStitching from "@/assets/style-custom-stitching.png";
import styleBridal from "@/assets/style-bridal.png";
import stylePartyWear from "@/assets/style-party-wear.png";
import styleBlouses from "@/assets/style-blouses.png";
import styleDresses from "@/assets/style-dresses.png";
import styleEthnic from "@/assets/style-ethnic.png";
import styleWestern from "@/assets/style-western.png";
import styleAlterations from "@/assets/style-alterations.png";

const categories = [
  {
    title: "Designer Suits",
    desc: "Exquisite hand-crafted suits featuring premium fabrics and intricate detailing.",
    img: styleDesignerSuits,
  },
  {
    title: "Custom Stitching",
    desc: "Bespoke tailoring ensuring a flawless fit and personalized design for your silhouette.",
    img: styleCustomStitching,
  },
  {
    title: "Bridal Wear",
    desc: "Breathtaking lehengas and bridal trousseau crafted for your most special moments.",
    img: styleBridal,
  },
  {
    title: "Party Wear",
    desc: "Glamorous gowns and evening wear designed to make a statement.",
    img: stylePartyWear,
  },
  {
    title: "Blouses",
    desc: "Beautifully embroidered and uniquely cut blouses to pair with your finest sarees.",
    img: styleBlouses,
  },
  {
    title: "Dresses",
    desc: "Elegant and modern dresses perfect for brunches, dinners, and everything in between.",
    img: styleDresses,
  },
  {
    title: "Ethnic Wear",
    desc: "Traditional silhouettes honoring rich cultural heritage with contemporary flair.",
    img: styleEthnic,
  },
  {
    title: "Western Wear",
    desc: "Chic, tailored modern pieces for a sophisticated everyday wardrobe.",
    img: styleWestern,
  },
  {
    title: "Alterations & Fitting",
    desc: "Expert adjustments to breathe new life into your existing wardrobe.",
    img: styleAlterations,
  },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Styles() {
  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 mt-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif mb-6"
          >
            Our Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground font-light"
          >
            Explore our diverse range of styles, from bespoke traditional ensembles to chic modern wear.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
        >
          {categories.map((cat, i) => (
            <motion.div key={i} variants={fadeUp} className="group flex flex-col h-full">
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary/30 mb-6">
                <img 
                  src={cat.img} 
                  alt={cat.title} 
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-500" />
              </div>
              <div className="flex flex-col flex-grow">
                <h3 className="text-2xl font-serif mb-3 group-hover:text-primary transition-colors">{cat.title}</h3>
                <p className="text-muted-foreground font-light mb-6 flex-grow">{cat.desc}</p>
                <Button asChild variant="outline" className="w-full sm:w-auto self-start rounded-none border-border hover:border-primary hover:bg-background hover:text-primary">
                  <Link href="/contact">Enquire Now</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
