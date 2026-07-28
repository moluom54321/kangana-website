"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, Coffee, Leaf, Award } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2000"
            alt="Premium Coffee"
            fill
            className="object-cover brightness-[0.6]"
            priority
          />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center text-white mt-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >
            <motion.span variants={fadeIn} className="text-accent tracking-[0.2em] uppercase text-sm font-semibold mb-4 block">
              Experience the Extraordinary
            </motion.span>
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
              World-Class Coffee, <br className="hidden md:block"/> Crafted for You.
            </motion.h1>
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
              Discover the perfect blend of tradition and modern luxury. 
              Every cup is a masterpiece, every sip an unforgettable journey.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
              <Link href="/menu" className="px-8 py-4 bg-accent text-primary font-medium rounded-full hover:bg-white transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                Explore Menu <ArrowRight size={18} />
              </Link>
              <Link href="/app" className="px-8 py-4 glass text-white font-medium rounded-full hover:bg-white/20 transition-all transform hover:scale-105">
                Download App
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Coffee / Best Sellers */}
      <section className="py-24 bg-[var(--bg-color)]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Best Sellers</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 text-primary dark:text-white">Our Signature Blends</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Item 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group cursor-pointer"
            >
              <div className="relative h-96 w-full rounded-2xl overflow-hidden mb-6">
                <Image 
                  src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800" 
                  alt="OG Kenangan Latte" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2">OG Kenangan Latte</h3>
              <p className="text-[var(--fg-color)]/70 mb-4">Our classic signature latte with a perfect balance of espresso and milk.</p>
              <div className="flex items-center justify-between">
                <span className="text-accent font-semibold text-lg">From ₹179</span>
                <button className="text-sm font-medium border-b border-primary dark:border-white pb-1 hover:text-accent hover:border-accent transition-colors">
                  View Details
                </button>
              </div>
            </motion.div>
            
            {/* Item 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-96 w-full rounded-2xl overflow-hidden mb-6">
                <Image 
                  src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800" 
                  alt="Iced Spanish Latte" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2">Iced Spanish Latte</h3>
              <p className="text-[var(--fg-color)]/70 mb-4">A sweet and creamy iced delight, crafted with condensed milk.</p>
              <div className="flex items-center justify-between">
                <span className="text-accent font-semibold text-lg">From ₹229</span>
                <button className="text-sm font-medium border-b border-primary dark:border-white pb-1 hover:text-accent hover:border-accent transition-colors">
                  View Details
                </button>
              </div>
            </motion.div>

            {/* Item 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative h-96 w-full rounded-2xl overflow-hidden mb-6">
                <Image 
                  src="https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800" 
                  alt="Kenangan Thala Filter Coffee" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2">Thala Filter Coffee</h3>
              <p className="text-[var(--fg-color)]/70 mb-4">Traditional South Indian strong filter coffee with a modern twist.</p>
              <div className="flex items-center justify-between">
                <span className="text-accent font-semibold text-lg">From ₹179</span>
                <button className="text-sm font-medium border-b border-primary dark:border-white pb-1 hover:text-accent hover:border-accent transition-colors">
                  View Details
                </button>
              </div>
            </motion.div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/menu" className="inline-block px-8 py-4 border border-primary dark:border-white text-primary dark:text-white font-medium rounded-full hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-primary transition-all">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Kenangan */}
      <section className="py-24 bg-[#111] text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-accent font-semibold tracking-wider uppercase text-sm">The Kenangan Way</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 mb-6">Uncompromising Quality in Every Cup</h2>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                We believe that great coffee is an art form. From sourcing the finest beans to our meticulous roasting process, we leave no stone unturned in our pursuit of perfection.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-xl text-accent">
                    <Coffee size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Premium Beans</h4>
                    <p className="text-white/60">Ethically sourced 100% Arabica beans from the world's best farms.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-xl text-accent">
                    <Leaf size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Sustainable Practices</h4>
                    <p className="text-white/60">Committed to eco-friendly packaging and fair trade partnerships.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-xl text-accent">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Expert Baristas</h4>
                    <p className="text-white/60">Our baristas are trained artisans, dedicated to their craft.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[600px] w-full rounded-2xl overflow-hidden"
            >
              <Image 
                src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&q=80&w=1000"
                alt="Barista crafting coffee"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* App Banner */}
      <section className="py-24 bg-[var(--bg-color)]">
        <div className="container mx-auto px-6">
          <div className="bg-primary rounded-3xl overflow-hidden flex flex-col md:flex-row relative">
            <div className="p-12 md:p-20 md:w-1/2 flex flex-col justify-center text-white z-10">
              <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-2">Kenangan App</span>
              <h2 className="text-4xl font-serif font-bold mb-6">Skip the Line. <br/> Get Rewarded.</h2>
              <p className="text-white/80 mb-8 text-lg">
                Order ahead, track your loyalty points, and get exclusive access to new seasonal menus.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#" className="px-6 py-3 bg-white text-primary font-medium rounded-lg hover:bg-gray-100 transition-colors text-center">
                  Download for iOS
                </a>
                <a href="#" className="px-6 py-3 border border-white/30 text-white font-medium rounded-lg hover:bg-white/10 transition-colors text-center">
                  Download for Android
                </a>
              </div>
            </div>
            <div className="md:w-1/2 relative min-h-[400px] md:min-h-full bg-secondary overflow-hidden">
               <Image 
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800"
                alt="Mobile App"
                fill
                className="object-cover opacity-50 mix-blend-overlay"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Simulated Phone Mockup */}
                <div className="w-64 h-[500px] bg-[#111] rounded-[40px] border-8 border-black shadow-2xl overflow-hidden relative rotate-12 transform scale-110">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20"></div>
                  <div className="w-full h-full bg-gradient-to-b from-primary to-[#111] p-6 text-white pt-12">
                    <div className="text-center mb-6">
                      <div className="text-xl font-serif font-bold text-accent">Kenangan</div>
                      <div className="text-xs text-white/50">Good Morning</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 mb-4">
                      <div className="text-xs text-white/70">Loyalty Points</div>
                      <div className="text-2xl font-bold">1,450</div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-20 bg-white/5 rounded-xl"></div>
                      <div className="h-20 bg-white/5 rounded-xl"></div>
                      <div className="h-20 bg-white/5 rounded-xl"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
