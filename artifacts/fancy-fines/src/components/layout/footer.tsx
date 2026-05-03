import { Link } from "wouter";
import { Instagram, Facebook, PinIcon, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block text-2xl font-serif font-semibold tracking-wide mb-4">
              Fancy Fines Boutique
            </Link>
            <p className="text-muted/80 max-w-sm leading-relaxed mb-6 font-light">
              A fashion destination for women who love elegance, comfort, and style. Every outfit is designed with attention to detail, perfect fitting, and a personal touch.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
                <PinIcon size={18} />
              </a>
              <a href="https://wa.me/+919896961012" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-muted/80 hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="text-muted/80 hover:text-white transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/styles" className="text-muted/80 hover:text-white transition-colors">Our Collection</Link>
              </li>
              <li>
                <Link href="/services" className="text-muted/80 hover:text-white transition-colors">Services</Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted/80 hover:text-white transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg mb-4 text-white">Contact Us</h3>
            <address className="not-italic text-muted/80 space-y-3 font-light">
              <p>Shop No.-11 , Sector-3 (Pocket- B Market)<br />Rohtak, Haryana</p>
              <p className="pt-2">
                <a href="tel:+919896961012" className="hover:text-white transition-colors">+91 9896961012</a>
              </p>
              <p>
                <a href="mailto:hello@fancyfines.com" className="hover:text-white transition-colors">hello@fancyfines.com</a>
              </p>
            </address>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-muted/60">
          <p>&copy; {new Date().getFullYear()} Fancy Fines Boutique. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
