"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Clock, Phone, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-[var(--bg-color)]">
      
      {/* Header */}
      <section className="container mx-auto px-6 mb-16 text-center">
        <motion.span 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-accent font-semibold tracking-wider uppercase text-sm mb-2 block"
        >
          Get In Touch
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-serif font-bold text-primary dark:text-white mb-6"
        >
          Contact Us
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-[var(--fg-color)]/70 max-w-2xl mx-auto"
        >
          Have a question, feedback, or just want to say hello? We'd love to hear from you. 
          Reach out to our corporate office or send us a message directly.
        </motion.p>
      </section>

      <section className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info & Map */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3 space-y-8"
          >
            <div className="bg-white dark:bg-[#1A1A1A] p-8 rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] dark:shadow-none dark:border dark:border-white/5">
              <h3 className="text-2xl font-serif font-bold mb-6 text-primary dark:text-white">Corporate Office</h3>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4 text-[var(--fg-color)]/80">
                  <div className="p-3 bg-accent/10 rounded-xl text-accent shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <strong className="block text-[var(--fg-color)] mb-1">Address</strong>
                    Kenangan Coffee Private Limited<br />
                    India Accelerator, 1st Floor,<br />
                    MGF Metropolis Mall,<br />
                    Gurgaon, Haryana 122002
                  </div>
                </li>
                
                <li className="flex items-start gap-4 text-[var(--fg-color)]/80">
                  <div className="p-3 bg-accent/10 rounded-xl text-accent shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <strong className="block text-[var(--fg-color)] mb-1">Email</strong>
                    <a href="mailto:care@kenangancoffee.in" className="hover:text-accent transition-colors">
                      care@kenangancoffee.in
                    </a>
                  </div>
                </li>
                
                <li className="flex items-start gap-4 text-[var(--fg-color)]/80">
                  <div className="p-3 bg-accent/10 rounded-xl text-accent shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <strong className="block text-[var(--fg-color)] mb-1">Business Hours</strong>
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday - Sunday: Closed
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-2/3"
          >
            <div className="bg-white dark:bg-[#1A1A1A] p-8 md:p-12 rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] dark:shadow-none dark:border dark:border-white/5 h-full">
              <h3 className="text-3xl font-serif font-bold mb-8 text-primary dark:text-white">Send us a Message</h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[var(--fg-color)]/70 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg-color)] dark:bg-black/50 border border-[var(--fg-color)]/10 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[var(--fg-color)]/70 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg-color)] dark:bg-black/50 border border-[var(--fg-color)]/10 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[var(--fg-color)]/70 mb-2">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-color)] dark:bg-black/50 border border-[var(--fg-color)]/10 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    placeholder="How can we help you?"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--fg-color)]/70 mb-2">Message</label>
                  <textarea 
                    id="message" 
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-color)] dark:bg-black/50 border border-[var(--fg-color)]/10 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                
                <button 
                  type="button" 
                  className="px-8 py-4 bg-primary text-white font-medium rounded-xl hover:bg-[#2A1910] transition-colors flex items-center justify-center gap-2 w-full md:w-auto"
                >
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
          
        </div>
      </section>

      {/* Embedded Map */}
      <section className="container mx-auto px-6 mt-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full h-[400px] rounded-3xl overflow-hidden shadow-xl border border-[var(--fg-color)]/5 bg-[#eaeaea] dark:bg-[#222]"
        >
          {/* We use an iframe for Google Maps based on the address */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.039019623547!2d77.07894541508688!3d28.47837778247926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1921319c5c2d%3A0xc31245050ef77732!2sMGF%20Metropolis%20Mall!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Kenangan Coffee Corporate Office Map"
          ></iframe>
        </motion.div>
      </section>

    </div>
  );
}
