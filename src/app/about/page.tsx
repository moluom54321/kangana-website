"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Target, Award, Heart, ShieldCheck, Clock } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-[var(--bg-color)]">
      
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-24">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="md:w-1/2"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-2 block">Our Story</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary dark:text-white mb-6 leading-tight">
              Crafting Memories, <br/> One Cup at a Time.
            </h1>
            <p className="text-lg text-[var(--fg-color)]/80 leading-relaxed mb-6">
              Kenangan Coffee India started with a simple belief: that everyone deserves access to world-class, premium coffee without compromising on quality. 
            </p>
            <p className="text-lg text-[var(--fg-color)]/80 leading-relaxed">
              We bridge the gap between traditional coffee craftsmanship and modern lifestyle, offering a luxurious experience in every sip.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:w-1/2 w-full h-[500px] relative rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image 
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1000"
              alt="Coffee Beans"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Values & Philosophy */}
      <section className="py-24 bg-[#111] text-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-2 block">Core Principles</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Philosophy</h2>
            <p className="text-white/70 text-lg">
              We are driven by passion, sustainability, and an unwavering commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: Target, title: "Our Mission", desc: "To elevate the daily coffee ritual into an accessible, premium experience." },
              { icon: ShieldCheck, title: "Quality Promise", desc: "Every bean is hand-selected and roasted to absolute perfection." },
              { icon: Leaf, title: "Fresh Ingredients", desc: "We use only 100% natural, locally sourced fresh ingredients." },
              { icon: Heart, title: "Community First", desc: "Empowering local farmers through fair trade and sustainable practices." },
              { icon: Award, title: "Excellence", desc: "Our baristas are masters of their craft, delivering consistent perfection." },
              { icon: Clock, title: "Heritage", desc: "Honoring traditional brewing methods with a modern, innovative twist." }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
              >
                <item.icon className="text-accent mb-6" size={32} />
                <h3 className="text-2xl font-serif font-bold mb-3">{item.title}</h3>
                <p className="text-white/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-2 block">Our Journey</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary dark:text-white mb-6">The Kenangan Legacy</h2>
        </div>
        
        <div className="max-w-4xl mx-auto relative border-l-2 border-accent/30 pl-8 ml-4 md:ml-auto md:pl-0 md:border-l-0">
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-0.5 bg-accent/30 -translate-x-1/2"></div>
          
          {[
            { year: "2018", title: "The Beginning", desc: "Started as a small passion project with a vision to redefine coffee." },
            { year: "2020", title: "Expansion", desc: "Opened our first flagship store in the heart of the city." },
            { year: "2023", title: "Digital Innovation", desc: "Launched the Kenangan App, transforming how people order coffee." },
            { year: "2026", title: "Premium Evolution", desc: "Elevating the brand to an international luxury standard." }
          ].map((item, index) => (
            <motion.div 
              key={item.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative mb-12 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:ml-0 md:text-right" : "md:pl-12 md:ml-auto md:text-left"}`}
            >
              <div className="absolute top-0 -left-10 md:left-auto md:right-0 md:translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-[var(--bg-color)] z-10"
                   style={{ [index % 2 === 0 ? 'right' : 'left']: index % 2 === 0 ? '-8px' : '-8px' }}
              />
              <span className="text-accent font-bold text-xl mb-1 block">{item.year}</span>
              <h3 className="text-2xl font-serif font-bold text-primary dark:text-white mb-2">{item.title}</h3>
              <p className="text-[var(--fg-color)]/70">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-primary text-white overflow-hidden">
        <div className="container mx-auto px-6 mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Life at Kenangan</h2>
          <p className="text-white/70">Follow us on Instagram for daily inspiration.</p>
        </div>
        
        <div className="flex gap-4 px-4 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
          {[
            "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=500",
            "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=500",
            "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=500",
            "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=500",
            "https://images.unsplash.com/photo-1507133750076-057d383b4b57?auto=format&fit=crop&q=80&w=500"
          ].map((src, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05 }}
              className="min-w-[280px] md:min-w-[350px] h-[350px] relative rounded-2xl overflow-hidden snap-center flex-shrink-0 cursor-pointer"
            >
              <Image src={src} alt="Gallery image" fill className="object-cover" />
              <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Heart className="text-white w-10 h-10" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary dark:text-white mb-4">Frequently Asked Questions</h2>
        </div>
        
        <div className="space-y-6">
          {[
            { q: "Where do you source your coffee beans?", a: "We source our 100% Arabica beans ethically from the finest high-altitude farms across the globe, ensuring fair trade practices." },
            { q: "Do you offer plant-based milk alternatives?", a: "Yes, we offer oat, almond, and soy milk options for all our handcrafted beverages." },
            { q: "Is the Kenangan App available on all devices?", a: "Our app is available for both iOS and Android devices via the Apple App Store and Google Play Store." },
            { q: "Can I book a table at your stores?", a: "Currently, our stores operate on a walk-in basis to ensure a lively, spontaneous coffee house atmosphere." }
          ].map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-[#1A1A1A] p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] dark:shadow-none dark:border dark:border-white/5"
            >
              <h4 className="text-xl font-bold font-serif mb-2 text-primary dark:text-white">{faq.q}</h4>
              <p className="text-[var(--fg-color)]/70">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
