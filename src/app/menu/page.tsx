"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const coffeeMenu = [
  { name: "Espresso", desc: "Pure, intense coffee shot", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&h=600&fit=crop", prices: [{ size: "Solo", price: "₹99" }, { size: "Doppio", price: "₹159" }] },
  { name: "Americano", desc: "Espresso with hot water", image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=600&h=600&fit=crop", prices: [{ size: "R", price: "₹129" }, { size: "M", price: "₹159" }, { size: "L", price: "₹189" }] },
  { name: "Iced Americano", desc: "Chilled espresso and water", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹169" }, { size: "L", price: "₹199" }] },
  { name: "Cappuccino", desc: "Espresso, steamed milk & deep foam", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=600&fit=crop", prices: [{ size: "R", price: "₹149" }, { size: "M", price: "₹179" }, { size: "L", price: "₹209" }] },
  { name: "Kenangan Cappuccino", desc: "Our signature blend cappuccino", image: "https://images.unsplash.com/photo-1534687941688-60dcb3707d33?w=600&h=600&fit=crop", prices: [{ size: "R", price: "₹179" }, { size: "M", price: "₹209" }, { size: "L", price: "₹239" }] },
  { name: "Latte", desc: "Espresso with steamed milk", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&h=600&fit=crop", prices: [{ size: "R", price: "₹149" }, { size: "M", price: "₹179" }, { size: "L", price: "₹209" }] },
  { name: "Iced Latte", desc: "Chilled espresso over milk", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹189" }, { size: "L", price: "₹219" }] },
  { name: "OG Kenangan Latte", desc: "Signature latte with palm sugar", image: "https://images.unsplash.com/photo-1557006021-b85faa2bc5e2?w=600&h=600&fit=crop", prices: [{ size: "R", price: "₹179" }, { size: "M", price: "₹209" }, { size: "L", price: "₹239" }] },
  { name: "Iced OG Kenangan Latte", desc: "Signature iced latte with palm sugar", image: "https://images.unsplash.com/photo-1558402431-7e822003cff9?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹219" }, { size: "L", price: "₹249" }] },
  { name: "Flat White", desc: "Espresso with microfoam", image: "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?w=600&h=600&fit=crop", prices: [{ size: "R", price: "₹169" }, { size: "M", price: "₹199" }, { size: "L", price: "₹229" }] },
  { name: "Oho Orange Cappuccino", desc: "Zesty orange infused cappuccino", image: "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=600&h=600&fit=crop", prices: [{ size: "R", price: "₹199" }, { size: "M", price: "₹229" }, { size: "L", price: "₹259" }] },
  { name: "Spanish Latte", desc: "Sweet condensed milk espresso", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=600&fit=crop", prices: [{ size: "R", price: "₹189" }, { size: "M", price: "₹219" }, { size: "L", price: "₹249" }] },
  { name: "Iced Spanish Latte", desc: "Sweet condensed milk iced espresso", image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹229" }, { size: "L", price: "₹259" }] },
  { name: "Mocha", desc: "Espresso with chocolate and milk", image: "https://images.unsplash.com/photo-1596078841242-12f73dc697c6?w=600&h=600&fit=crop", prices: [{ size: "R", price: "₹189" }, { size: "M", price: "₹219" }, { size: "L", price: "₹249" }] },
  { name: "Iced Mocha", desc: "Chilled espresso with chocolate", image: "https://images.unsplash.com/photo-1572283995801-447551fa0d7a?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹229" }, { size: "L", price: "₹259" }] },
  { name: "Iced Avocado Latte", desc: "Unique avocado blended iced latte", image: "https://images.unsplash.com/photo-1601397753177-33671ce99482?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹299" }, { size: "L", price: "₹349" }] },
  { name: "Kenangan Thala Filter Coffee", desc: "Traditional strong filter coffee", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&h=600&fit=crop", prices: [{ size: "R", price: "₹179" }] },
  { name: "Cold Brew", desc: "Slow-steeped cold coffee", image: "https://images.unsplash.com/photo-1499539827014-998dbfc60a45?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹229" }, { size: "L", price: "₹259" }] },
  { name: "Hot Chocolate", desc: "Rich and creamy hot chocolate (Coffee Free)", image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&h=600&fit=crop", prices: [{ size: "R", price: "₹179" }, { size: "M", price: "₹209" }, { size: "L", price: "₹239" }] },
];

const frappeMenu = [
  { name: "Kenangan Cold Coffee", desc: "Classic blended cold coffee", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹249" }, { size: "L", price: "₹289" }] },
  { name: "Double Choco Chip Frappe", desc: "Chocolate chip blended ice frappe", image: "https://images.unsplash.com/photo-1572283995801-447551fa0d7a?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹299" }, { size: "L", price: "₹349" }] },
  { name: "Roasted Hazelnut Coffee Frappe", desc: "Hazelnut flavored coffee frappe", image: "https://images.unsplash.com/photo-1558402431-7e822003cff9?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹299" }, { size: "L", price: "₹349" }] },
  { name: "Titanic Avocado Ice Berg", desc: "Massive avocado blended delight", image: "https://images.unsplash.com/photo-1601397753177-33671ce99482?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹329" }, { size: "L", price: "₹379" }] },
];

const manualBrews = [
  { name: "French Press", desc: "Full-bodied immersion brew", prices: [{ size: "R", price: "₹229" }] },
  { name: "Pour Over", desc: "Clean and vibrant filter brew", prices: [{ size: "R", price: "₹229" }] },
];

const teasAndRefreshers = [
  { name: "Sunshine Yuzu Ice Tea", desc: "Refreshing citrus iced tea", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹199" }, { size: "L", price: "₹229" }] },
  { name: "Iced Hibiscus Lemon Tea", desc: "Tart and floral lemon tea", image: "https://images.unsplash.com/photo-1499539827014-998dbfc60a45?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹199" }, { size: "L", price: "₹229" }] },
  { name: "Lemony Mint Ginger Fizz", desc: "Zesty and cooling mocktail", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹199" }, { size: "L", price: "₹229" }] },
  { name: "Masala Kala Khatta Lemonade", desc: "Spiced Indian sweet and sour cooler", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹209" }, { size: "L", price: "₹239" }] },
];

const shakes = [
  { name: "Chocolate Rush Shake", desc: "Thick and creamy chocolate milk shake", image: "https://images.unsplash.com/photo-1572283995801-447551fa0d7a?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹209" }, { size: "L", price: "₹239" }] },
  { name: "Strawberry Blush Shake", desc: "Sweet strawberry blended shake", image: "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹209" }, { size: "L", price: "₹239" }] },
  { name: "Forest Berry Shake", desc: "Mixed berries creamy shake", image: "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹229" }, { size: "L", price: "₹259" }] },
  { name: "NRI Avocado Shake", desc: "Rich avocado milk shake", image: "https://images.unsplash.com/photo-1601397753177-33671ce99482?w=600&h=600&fit=crop", prices: [{ size: "M", price: "₹269" }, { size: "L", price: "₹319" }] },
];

const hotTeas = [
  { name: "Masala Chai", desc: "Traditional Indian spiced milk tea", prices: [{ size: "R", price: "₹139" }] },
  { name: "Zesty Earl Grey Tea", desc: "Classic black tea with bergamot", prices: [{ size: "R", price: "₹149" }, { size: "M", price: "₹179" }, { size: "L", price: "₹209" }] },
  { name: "Moroccan Mint Green Tea", desc: "Refreshing minty green tea", prices: [{ size: "R", price: "₹159" }, { size: "M", price: "₹189" }, { size: "L", price: "₹219" }] },
];

export default function MenuPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-[var(--bg-color)]">
      
      {/* Menu Header */}
      <div className="container mx-auto px-6 text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-serif font-bold text-primary dark:text-white mb-4"
        >
          Our Menu
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-[var(--fg-color)]/70 max-w-2xl mx-auto"
        >
          Explore our wide selection of premium coffees, signature blends, and refreshing beverages crafted to perfection.
        </motion.p>
      </div>

      {/* Categories */}
      <MenuSection title="Coffee" description="Premium espresso-based beverages" items={coffeeMenu} />
      <MenuSection title="Frappe" description="Ice blended luxurious drinks" items={frappeMenu} />
      
      {/* Clean Layout for Manual Brews */}
      <CleanMenuSection title="Manual Brews" description="Handcrafted filter coffees" items={manualBrews} />
      
      <MenuSection title="Iced Teas & Refreshers" description="Cool and vibrant beverages" items={teasAndRefreshers} />
      <MenuSection title="Shakes" description="Rich and creamy milkshakes" items={shakes} />
      
      {/* Clean Layout for Hot Teas */}
      <CleanMenuSection title="Hot Tea" description="Soothing loose leaf and spiced teas" items={hotTeas} />

    </div>
  );
}

function MenuSection({ title, description, items }: { title: string, description: string, items: any[] }) {
  return (
    <section className="container mx-auto px-6 mb-24">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-serif font-bold text-primary dark:text-white">{title}</h2>
        <p className="text-[var(--fg-color)]/70 mt-2">{description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {items.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group bg-white dark:bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.1)] dark:shadow-none dark:border dark:border-white/5 transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full"
          >
            <div className="relative h-64 w-full overflow-hidden">
              <Image 
                src={item.image} 
                alt={item.name} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-serif font-bold mb-1 group-hover:text-accent transition-colors">{item.name}</h3>
              <p className="text-sm text-[var(--fg-color)]/70 mb-6 flex-1">{item.desc}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {item.prices.map((p: any) => (
                  <div key={p.size} className="flex-1 min-w-[80px] bg-[var(--bg-color)] dark:bg-black/50 py-2 px-3 rounded-lg flex flex-col items-center justify-center border border-[var(--fg-color)]/5 transition-colors group-hover:border-accent/30">
                    <span className="text-xs text-[var(--fg-color)]/60 font-semibold">{p.size}</span>
                    <span className="font-bold text-accent">{p.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function CleanMenuSection({ title, description, items }: { title: string, description: string, items: any[] }) {
  return (
    <section className="container mx-auto px-6 mb-24 max-w-4xl">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-serif font-bold text-primary dark:text-white">{title}</h2>
        <p className="text-[var(--fg-color)]/70 mt-2">{description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-between p-6 bg-white dark:bg-[#1A1A1A] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] dark:shadow-none dark:border dark:border-white/5"
          >
            <div>
              <h3 className="text-xl font-serif font-bold">{item.name}</h3>
              <p className="text-sm text-[var(--fg-color)]/70">{item.desc}</p>
            </div>
            <div className="flex gap-2">
              {item.prices.map((p: any) => (
                <div key={p.size} className="text-right ml-4">
                  <div className="text-xs text-[var(--fg-color)]/60 font-semibold">{p.size}</div>
                  <div className="font-bold text-accent">{p.price}</div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
