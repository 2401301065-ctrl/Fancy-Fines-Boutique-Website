import { motion } from "framer-motion";
import gallery2 from "@/assets/gallery-2.png";
import styleCustomStitching from "@/assets/style-custom-stitching.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function About() {
  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 mt-10">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary uppercase tracking-[0.2em] text-sm font-semibold mb-4 block"
          >
            Our Story
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif mb-6"
          >
            About Fancy Fines Boutique
          </motion.h1>
        </div>

        {/* Content Section 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-24">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="order-2 lg:order-1 relative"
          >
            <div className="absolute inset-0 bg-secondary/50 -translate-x-4 translate-y-4 md:-translate-x-8 md:translate-y-8 -z-10" />
            <img 
              src={styleCustomStitching} 
              alt="Atelier interior" 
              className="w-full aspect-[4/5] object-cover"
            />
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="order-1 lg:order-2"
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">A Destination for Elegance</h2>
            <div className="prose prose-lg prose-p:font-light prose-p:text-muted-foreground prose-p:leading-relaxed">
              <p>
                Fancy Fines Boutique is a fashion destination for women who love elegance, comfort, and style. We specialize in custom stitching, designer suits, blouses, dresses, bridal wear, party wear, and everyday fashion.
              </p>
              <p>
                Every outfit is designed with attention to detail, perfect fitting, and a personal touch. We believe that clothing is an expression of self, and our atelier is dedicated to bringing your personal vision to life with uncompromising quality.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Content Section 2 (Mission) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center bg-secondary/30 p-8 md:p-16 lg:p-24 border border-border">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Our Mission</h2>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-foreground/90 italic border-l-2 border-primary pl-6 py-2">
              "Our mission is to make every woman feel confident, beautiful, and special through outfits made with love and perfection."
            </p>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="relative"
          >
            <img 
              src={gallery2} 
              alt="Luxurious fabrics" 
              className="w-full aspect-square object-cover rounded-full p-4 border border-border border-dashed"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
