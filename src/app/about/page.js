"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X, Phone, MapPin, Mail } from "lucide-react";

const NAV = [{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Services","href":"/services"},{"label":"Gallery","href":"/gallery"},{"label":"Contact","href":"/contact"}];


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
            <h1 className="text-4xl md:text-5xl font-bold mb-8">From Amritsar's Streets to Shakti Extol</h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-8">Our journey began in the bustling lanes of Amritsar, where kulcha-making is an art passed down through generations. When we opened our doors in Shakti Extol, we brought with us the authentic recipes and the same clay tandoor that gives our kulchas their signature char. Here in Thaltej, we've created a little corner of Punjab where every meal feels like a family gathering.</p>
            
            
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8 px-4 text-center text-sm text-gray-400">
        © 2026 Haanji Amritsari Kulchas
      </footer>
    </main>
  );
}
