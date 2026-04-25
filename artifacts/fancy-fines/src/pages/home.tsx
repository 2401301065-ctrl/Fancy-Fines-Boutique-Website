import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";

// Assets
import heroImg from "@/assets/hero.png";
import styleEthnic from "@/assets/style-ethnic.png";
import styleWestern from "@/assets/style-western.png";
import styleBridal from "@/assets/style-bridal.png";
import gallery1 from "@/assets/gallery-1.png";
import gallery2 from "@/assets/gallery-2.png";
import gallery3 from "@/assets/gallery-3.png";
import gallery4 from "@/assets/gallery-4.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/40 z-10"></div>
          <img 
            src={heroImg} 
            alt="Fancy Fines Boutique Interior" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-2xl bg-background/80 backdrop-blur-md p-8 md:p-12 border border-white/20 shadow-xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.span variants={fadeIn} className="block text-primary uppercase tracking-[0.2em] text-sm font-semibold mb-4">
                Fancy Fines Boutique
              </motion.span>
              <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl lg:text-7xl font-serif mb-6 leading-[1.1]">
                Where Elegance<br />Meets Style
              </motion.h1>
              <motion.p variants={fadeIn} className="text-lg md:text-xl text-foreground/80 mb-8 font-light max-w-lg leading-relaxed">
                Discover beautifully crafted outfits, custom stitching, and premium fashion designed to make every occasion special.
              </motion.p>
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="rounded-none bg-foreground text-background hover:bg-foreground/90 h-14 px-8 text-sm uppercase tracking-widest">
                  <Link href="/styles">Explore Styles</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-none border-foreground hover:bg-foreground hover:text-background h-14 px-8 text-sm uppercase tracking-widest">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-6">Crafted For You</h2>
            <p className="text-muted-foreground text-lg font-light">Experience the luxury of perfect fit and impeccable design. Our bespoke services ensure you look and feel your best.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Custom Stitching", desc: "Made-to-measure outfits that flatter your unique silhouette perfectly." },
              { title: "Designer Wear", desc: "Exclusive ready-to-wear collections curated for elegance and sophistication." },
              { title: "Bridal Trousseau", desc: "Breathtaking ensembles for your most special day, crafted with devotion." }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="p-8 border border-border bg-card text-center group hover:border-primary/50 transition-colors duration-500"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <h3 className="text-xl font-serif mb-4">{service.title}</h3>
                <p className="text-muted-foreground font-light mb-6">{service.desc}</p>
                <Link href="/services" className="inline-flex items-center text-sm font-medium tracking-wide uppercase text-primary hover:text-foreground transition-colors">
                  Learn More <ArrowRight size={14} className="ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST COLLECTIONS */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-primary uppercase tracking-[0.2em] text-xs font-semibold mb-2 block">Curated</span>
              <h2 className="text-3xl md:text-5xl font-serif">Latest Collections</h2>
            </div>
            <Link href="/styles" className="hidden md:inline-flex items-center uppercase tracking-widest text-sm border-b border-foreground pb-1 hover:text-primary hover:border-primary transition-colors mt-6 md:mt-0">
              View All Styles
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            {[
              { img: styleEthnic, title: "Ethnic Grace", cat: "Traditional" },
              { img: styleWestern, title: "Modern Western", cat: "Contemporary" },
              { img: styleBridal, title: "Bridal Dreams", cat: "Couture" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-6">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
                <div className="text-center">
                  <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-2">{item.cat}</span>
                  <h3 className="text-xl font-serif group-hover:text-primary transition-colors">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Link href="/styles" className="inline-flex items-center uppercase tracking-widest text-sm border-b border-foreground pb-1 hover:text-primary hover:border-primary transition-colors">
              View All Styles
            </Link>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-4">Inside The Atelier</h2>
            <p className="text-muted-foreground">A glimpse into our world of craftsmanship and beauty.</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[gallery1, gallery2, gallery3, gallery4].map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`aspect-square overflow-hidden bg-muted ${i % 2 === 0 ? 'md:mt-10' : ''}`}
              >
                <img 
                  src={img} 
                  alt="Gallery image" 
                  className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif mb-4 text-white">Client Love</h2>
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-primary text-primary" />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Priya S.", text: "Fancy Fines transformed my vision into reality. The custom bridal lehenga was impeccable, and the attention to detail was beyond anything I expected." },
              { name: "Emily R.", text: "The perfect fit every time. Their alteration service saved my vintage gown, and the new pieces I bought get compliments wherever I go." },
              { name: "Aisha K.", text: "Stepping into this boutique is a serene experience. The fabrics are luxurious, and the staff truly understands personal style and elegance." }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="bg-white/5 p-8 border border-white/10 relative"
              >
                <p className="font-serif text-lg leading-relaxed text-white/90 mb-6 italic">"{review.text}"</p>
                <p className="text-sm uppercase tracking-widest text-primary font-medium">— {review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
