import Link from "next/link";
import { Coffee, MapPin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-[#F8F5F2] pt-20 pb-10 mt-auto">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        
        {/* Brand */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-accent text-primary p-2 rounded-full transition-transform group-hover:scale-110">
              <Coffee size={24} />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight">
              Kenangan
            </span>
          </Link>
          <p className="text-white/80 max-w-sm leading-relaxed">
            Experience world-class, premium coffee crafted with passion. 
            Elevating your daily ritual into a luxurious moment.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent hover:text-primary transition-colors flex items-center justify-center w-9 h-9 font-serif font-bold italic">
              in
            </a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent hover:text-primary transition-colors flex items-center justify-center w-9 h-9 font-serif font-bold italic">
              x
            </a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent hover:text-primary transition-colors flex items-center justify-center w-9 h-9 font-serif font-bold italic">
              f
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-serif font-semibold text-lg mb-6 text-accent">Quick Links</h3>
          <ul className="space-y-4">
            <li><Link href="/" className="text-white/80 hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/menu" className="text-white/80 hover:text-white transition-colors">Our Menu</Link></li>
            <li><Link href="/about" className="text-white/80 hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/app" className="text-white/80 hover:text-white transition-colors">Download App</Link></li>
            <li><Link href="/contact" className="text-white/80 hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif font-semibold text-lg mb-6 text-accent">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-white/80">
              <Mail className="shrink-0 mt-1" size={18} />
              <a href="mailto:care@kenangancoffee.in" className="hover:text-white transition-colors">
                care@kenangancoffee.in
              </a>
            </li>
            <li className="flex items-start gap-3 text-white/80">
              <MapPin className="shrink-0 mt-1" size={18} />
              <span>
                Kenangan Coffee Private Limited<br />
                India Accelerator, 1st Floor,<br />
                MGF Metropolis Mall,<br />
                Gurgaon, Haryana 122002
              </span>
            </li>
          </ul>
        </div>



      </div>

      <div className="container mx-auto px-6 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
        <p>&copy; {new Date().getFullYear()} Kenangan Coffee India. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
