"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X, Phone, MapPin, Mail } from "lucide-react";

const NAV = [{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Services","href":"/services"},{"label":"Gallery","href":"/gallery"},{"label":"Contact","href":"/contact"}];
const ITEMS = [{"icon":"🫓","title":"Signature Stuffed Kulchas","description":"From classic aloo to paneer masala, each kulcha is stuffed with love and cooked to golden perfection in our clay tandoor."},{"icon":"🍛","title":"Authentic Punjabi Thalis","description":"Complete meals featuring our famous kulchas with dal makhani, raita, and pickles that taste like they're straight from Punjab."},{"icon":"🥛","title":"Traditional Lassi & Chaas","description":"Creamy, refreshing drinks made the old-fashioned way to perfectly complement your spicy kulcha feast."},{"icon":"🍖","title":"Tandoori Delights","description":"Succulent meats and vegetables kissed by flames in our traditional tandoor, bringing authentic smokiness to every bite."},{"icon":"🏠","title":"Family Feast Platters","description":"Generous portions designed for sharing, because the best Punjabi meals happen when the whole family gathers around."},{"icon":"📦","title":"Hot Home Delivery","description":"Your favorite kulchas delivered fresh and hot to your doorstep across Thaltej and surrounding areas."}];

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
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-8">Taste Punjab's Heart on Your Plate</h1>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {ITEMS.map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition">
                  <h3 className="font-semibold text-lg mb-2">{item.title || item.question || item.name || ""}</h3>
                  <p className="text-sm text-gray-500">{item.description || item.answer || item.text || ""}</p>
                </motion.div>
              ))}
            </div>
            
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8 px-4 text-center text-sm text-gray-400">
        © 2026 Haanji Amritsari Kulchas
      </footer>
    </main>
  );
}
