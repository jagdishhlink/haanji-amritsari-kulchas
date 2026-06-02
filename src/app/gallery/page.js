"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Services","href":"/services"},{"label":"Gallery","href":"/gallery"},{"label":"Contact","href":"/contact"}];
const IMAGES = ["/images/gmap_1780373069876_1.jpg","/images/gmap_1780373070126_2.jpg","/images/gmap_1780373070511_3.jpg","/images/gmap_1780373070752_4.jpg","/images/gmap_1780373071042_5.jpg","/images/gmap_1780373071357_6.jpg","/images/gmap_1780373071657_7.jpg","/images/gmap_1780373071932_8.jpg","/images/gmap_1780373072148_9.jpg","/images/gmap_1780373072377_10.jpg","/images/gmap_1780373072671_11.jpg","/images/gmap_1780373072887_12.jpg","/images/gmap_1780373073102_13.jpg","/images/gmap_1780373073314_14.jpg","/images/gmap_1780373073533_15.jpg","/images/gmap_1780373073792_16.jpg","/images/gmap_1780373069529_0.jpg"];

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[var(--color-bg)]">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-4">
          <Link href="/" className="text-xl font-bold text-[var(--color-primary)]">Haanji Amritsari Kulchas</Link>
          <div className="hidden md:flex gap-6">
            {NAV.map(n => <Link key={n.href} href={n.href} className="text-sm text-gray-600 hover:text-[var(--color-primary)] transition">{n.label}</Link>)}
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-[var(--color-primary)]">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <section className="pt-28 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold mb-12 text-center">Gallery</motion.h1>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {IMAGES.map((img, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="aspect-square rounded-2xl overflow-hidden group">
                <img src={img} alt={`Haanji Amritsari Kulchas photo ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8 px-4 text-center text-sm text-gray-400">
        © 2026 Haanji Amritsari Kulchas
      </footer>
    </main>
  );
}
