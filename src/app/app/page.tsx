"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Smartphone, Star, Gift, Zap, Shield, CreditCard } from "lucide-react";

export default function AppDownloadPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-[var(--bg-color)]">
      
      {/* Hero / Mockup Section */}
      <section className="container mx-auto px-6 mb-24">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-2 block">Kenangan App</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary dark:text-white mb-6 leading-tight">
              Premium Coffee, <br/> at Your Fingertips.
            </h1>
            <p className="text-lg text-[var(--fg-color)]/80 leading-relaxed mb-8">
              Order ahead, earn exclusive rewards, and track your coffee journey. The Kenangan App brings the luxury cafe experience directly to your device.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://apps.apple.com/in/app/kenangan-coffee-india/id6739993285" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 rounded-xl hover:bg-[#2A1910] transition-transform transform hover:scale-105"
              >
                <div className="flex flex-col items-start">
                  <span className="text-xs">Download on the</span>
                  <span className="text-lg font-bold">App Store</span>
                </div>
              </a>
              <a 
                href="https://play.google.com/store" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#111] border border-white/10 text-white px-8 py-4 rounded-xl hover:bg-black transition-transform transform hover:scale-105"
              >
                <div className="flex flex-col items-start">
                  <span className="text-xs">GET IT ON</span>
                  <span className="text-lg font-bold">Google Play</span>
                </div>
              </a>
            </div>
            
            <div className="flex items-center gap-2 mt-8 text-sm font-medium text-[var(--fg-color)]/70">
              <div className="flex text-accent">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              4.9/5 Rating from 10k+ users
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 relative h-[700px] w-full flex items-center justify-center"
          >
            {/* Background elements */}
            <div className="absolute w-[120%] h-[120%] bg-accent/10 rounded-full blur-3xl z-0 -z-10"></div>
            
            {/* Phone Mockup 1 */}
            <div className="relative w-72 h-[600px] bg-[#111] rounded-[48px] border-[12px] border-[#222] shadow-2xl overflow-hidden z-20 transform -rotate-6 group">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#222] rounded-b-3xl z-30"></div>
              <Image 
                src="https://images.unsplash.com/photo-1601397753177-33671ce99482?auto=format&fit=crop&q=80&w=600"
                alt="App Interface"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 mix-blend-screen"
              />
              <div className="absolute inset-0 p-6 flex flex-col pt-16 z-20 bg-gradient-to-b from-primary/90 to-[#111]">
                <div className="text-white text-2xl font-serif font-bold mb-6">Menu</div>
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="bg-white/10 p-4 rounded-2xl flex items-center gap-4 backdrop-blur-md">
                      <div className="w-12 h-12 bg-white/20 rounded-lg"></div>
                      <div className="flex-1">
                        <div className="w-24 h-4 bg-white/30 rounded mb-2"></div>
                        <div className="w-16 h-3 bg-accent/60 rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Phone Mockup 2 (Background) */}
            <div className="absolute right-0 bottom-10 w-64 h-[500px] bg-white rounded-[40px] border-8 border-gray-200 shadow-xl overflow-hidden z-10 transform rotate-12 blur-[1px]">
              <div className="w-full h-full bg-gradient-to-tr from-accent/20 to-primary/10"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-[#111] text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Why Download the App?</h2>
            <p className="text-white/70 max-w-2xl mx-auto">Enhance your Kenangan experience with these exclusive digital features.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Order Ahead", desc: "Skip the queue. Pre-order your favorite drinks and pick them up fresh." },
              { icon: Gift, title: "Loyalty Rewards", desc: "Earn Kenangan Points with every purchase and redeem them for free drinks." },
              { icon: Smartphone, title: "Track Orders", desc: "Get real-time updates on your order status from brewing to pickup." },
              { icon: CreditCard, title: "Secure Payments", desc: "Save your preferred payment methods for quick, 1-tap checkout." },
              { icon: Star, title: "Exclusive Offers", desc: "Unlock members-only discounts and early access to seasonal menus." },
              { icon: Shield, title: "Personalized", desc: "Save your custom drink modifications for instant re-ordering." }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-accent/50 transition-colors group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-6 group-hover:bg-accent transition-colors">
                  <feature.icon className="text-white group-hover:text-primary" size={28} />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
