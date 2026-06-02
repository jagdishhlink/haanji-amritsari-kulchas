"use client";


import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Menu, X, Star, Phone, MapPin, Clock, Users, Award, ChefHat, Heart, Truck, Home as HomeIcon } from 'lucide-react';
import Link from 'next/link';

const BUSINESS_DATA = {
  name: "Haanji Amritsari Kulchas",
  category: "Punjabi restaurant",
  phone: "087805 93527",
  address: "Shakti Extol, Zydus Hospital Rd, Thaltej, Ahmedabad, Gujarat 380059",
  rating: 4.5,
  reviews: 497
};

const NAVIGATION = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" }
];

const SERVICES = [
  {
    icon: "🫓",
    title: "Signature Stuffed Kulchas",
    description: "From classic aloo to paneer masala, each kulcha is stuffed with love and cooked to golden perfection in our clay tandoor."
  },
  {
    icon: "🍛",
    title: "Authentic Punjabi Thalis",
    description: "Complete meals featuring our famous kulchas with dal makhani, raita, and pickles that taste like they're straight from Punjab."
  },
  {
    icon: "🥛",
    title: "Traditional Lassi & Chaas",
    description: "Creamy, refreshing drinks made the old-fashioned way to perfectly complement your spicy kulcha feast."
  },
  {
    icon: "🍖",
    title: "Tandoori Delights",
    description: "Succulent meats and vegetables kissed by flames in our traditional tandoor, bringing authentic smokiness to every bite."
  },
  {
    icon: "🏠",
    title: "Family Feast Platters",
    description: "Generous portions designed for sharing, because the best Punjabi meals happen when the whole family gathers around."
  },
  {
    icon: "📦",
    title: "Hot Home Delivery",
    description: "Your favorite kulchas delivered fresh and hot to your doorstep across Thaltej and surrounding areas."
  }
];

const TESTIMONIALS = [
  {
    name: "Rajesh Patel",
    role: "Regular Customer",
    text: "The aloo kulcha here reminds me of my college days in Chandigarh. Absolutely authentic taste and the staff treats you like family.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    role: "Food Enthusiast",
    text: "Finally found a place in Ahmedabad that makes kulchas the way they should be made. The tandoor flavor is incredible and portions are generous.",
    rating: 5
  },
  {
    name: "Amit Singh",
    role: "Local Resident",
    text: "Been coming here with my family every weekend. Kids love the paneer kulcha and I'm addicted to their dal makhani. Pure comfort food.",
    rating: 5
  }
];

const FAQ_DATA = [
  {
    question: "What makes your kulchas different from other places?",
    answer: "We use traditional clay tandoors and authentic Amritsari recipes passed down through generations. Every kulcha is hand-rolled and cooked to order for that perfect char and texture."
  },
  {
    question: "Do you offer home delivery in Thaltej area?",
    answer: "Yes! We deliver hot, fresh kulchas across Thaltej, Bopal, and nearby areas. Call us at 087805 93527 to place your order."
  },
  {
    question: "Are there vegetarian options available?",
    answer: "Absolutely! Most of our menu is vegetarian including our famous aloo, paneer, gobi, and mixed vegetable kulchas, along with dal makhani and other Punjabi favorites."
  },
  {
    question: "Can you accommodate large family orders?",
    answer: "Of course! We specialize in family feast platters and can handle large orders. Just give us a call in advance so we can prepare everything fresh for you."
  },
  {
    question: "What are your most popular kulcha varieties?",
    answer: "Our aloo kulcha and paneer masala kulcha are customer favorites, but the mixed vegetable and gobi kulchas are also incredibly popular among locals."
  },
  {
    question: "Do you use authentic ingredients from Punjab?",
    answer: "We source key spices and ingredients to maintain authenticity, and our cooking methods remain true to traditional Amritsari style with our clay tandoor setup."
  }
];

const IMAGES = [
  "/images/gmap_1780373069876_1.jpg",
  "/images/gmap_1780373070126_2.jpg",
  "/images/gmap_1780373070511_3.jpg",
  "/images/gmap_1780373070752_4.jpg",
  "/images/gmap_1780373071042_5.jpg",
  "/images/gmap_1780373071357_6.jpg",
  "/images/gmap_1780373071657_7.jpg",
  "/images/gmap_1780373071932_8.jpg",
  "/images/gmap_1780373072148_9.jpg",
  "/images/gmap_1780373072377_10.jpg",
  "/images/gmap_1780373072671_11.jpg",
  "/images/gmap_1780373072887_12.jpg",
  "/images/gmap_1780373073102_13.jpg",
  "/images/gmap_1780373073314_14.jpg",
  "/images/gmap_1780373073533_15.jpg",
  "/images/gmap_1780373073792_16.jpg",
  "/images/gmap_1780373069529_0.jpg"
];

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-full flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Haanji Amritsari Kulchas</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-[var(--color-primary)] font-medium transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:${BUSINESS_DATA.phone}`}
              className="bg-[var(--color-primary)] text-white px-6 py-2 rounded-full font-medium hover:bg-[var(--color-secondary)] transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Order Now
            </a>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t"
            >
              <div className="px-4 py-4 space-y-3">
                {NAVIGATION.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block py-2 text-gray-700 hover:text-[var(--color-primary)] font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href={`tel:${BUSINESS_DATA.phone}`}
                  className="block w-full bg-[var(--color-primary)] text-white px-6 py-3 rounded-full font-medium text-center hover:bg-[var(--color-secondary)] transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Order Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

function HeroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES[0]}
          alt="Haanji Amritsari Kulchas"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <div className="inline-flex items-center bg-[var(--color-accent)]/20 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
            <Star className="w-5 h-5 text-[var(--color-accent)] mr-2 fill-current" />
            <span className="text-[var(--color-accent)] font-semibold">{BUSINESS_DATA.rating}</span>
            <span className="text-white/80 ml-2">• {BUSINESS_DATA.reviews} Reviews</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          Amritsar's Soul Lives in{" "}
          <span className="text-[var(--color-accent)]">Thaltej</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl sm:text-2xl text-white/90 mb-10 max-w-4xl mx-auto leading-relaxed"
        >
          Every kulcha tells a story of Punjab's heart, hand-rolled with love and stuffed with authentic flavors. Right here in Shakti Extol, we bring you the warmth of Amritsari kitchens where every bite feels like home.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href={`tel:${BUSINESS_DATA.phone}`}
            className="group bg-[var(--color-primary)] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[var(--color-secondary)] transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center"
          >
            <Phone className="w-5 h-5 mr-2 group-hover:animate-pulse" />
            Order Now
          </a>
          <Link
            href="/gallery"
            className="group bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300 hover:scale-105 border-2 border-white/30 hover:border-white/50"
          >
            View Menu
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  );
}

function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const trustItems = [
    { icon: Award, label: "Authentic Recipe", value: "Since 1995" },
    { icon: Users, label: "Happy Customers", value: "10,000+" },
    { icon: ChefHat, label: "Expert Chefs", value: "Traditional" },
    { icon: Clock, label: "Fresh Daily", value: "Made to Order" }
  ];

  return (
    <section ref={ref} className="py-16 bg-gradient-to-r from-[var(--color-primary)]/5 to-[var(--color-secondary)]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Thaltej Families
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Where authentic flavors meet modern convenience
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg mb-4 group-hover:shadow-xl transition-shadow duration-300">
                <item.icon className="w-8 h-8 text-[var(--color-primary)]" />
              </div>
              <h3 className="font-bold text-2xl text-gray-900 mb-2">{item.value}</h3>
              <p className="text-gray-600 font-medium">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-[var(--color-primary)]">Specialties</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From our traditional clay tandoor to your table, every dish is crafted with authentic Amritsari techniques and the finest ingredients
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[var(--color-primary)] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-secondary)]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            What Our <span className="text-[var(--color-primary)]">Family</span> Says
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real stories from real customers who've made us part of their food journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[var(--color-accent)] fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Hungry for Authentic Flavors?
          </h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Don't wait! Our tandoor is hot, kulchas are fresh, and your taste buds are calling. Order now and experience the magic of Amritsar right at your doorstep.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={`tel:${BUSINESS_DATA.phone}`}
              className="group bg-white text-[var(--color-primary)] px-10 py-4 rounded-full font-bold text-xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center"
            >
              <Phone className="w-6 h-6 mr-3 group-hover:animate-pulse" />
              Call {BUSINESS_DATA.phone}
            </a>
            <Link
              href="/contact"
              className="group bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold text-xl hover:bg-white hover:text-[var(--color-primary)] transition-all duration-300 hover:scale-105"
            >
              Visit Us Today
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-full flex items-center justify-center">
                <ChefHat className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold">{BUSINESS_DATA.name}</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Bringing the authentic taste of Amritsar to Thaltej with traditional recipes, fresh ingredients, and the warmth of Punjabi hospitality.
            </p>
            <div className="flex items-center text-[var(--color-accent)] mb-2">
              <Star className="w-5 h-5 fill-current mr-2" />
              <span className="font-semibold">{BUSINESS_DATA.rating} Stars</span>
              <span className="text-gray-400 ml-2">({BUSINESS_DATA.reviews} Reviews)</span>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-[var(--color-primary)] mr-3 mt-1 flex-shrink-0" />
                <p className="text-gray-400">
                  {BUSINESS_DATA.address}
                </p>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-[var(--color-primary)] mr-3" />
                <a
                  href={`tel:${BUSINESS_DATA.phone}`}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {BUSINESS_DATA.phone}
                </a>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-[var(--color-primary)] mr-3" />
                <p className="text-gray-400">Daily: 11:00 AM - 10:00 PM</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <div className="grid grid-cols-2 gap-3">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-8">
              <h4 className="font-semibold mb-3">Delivery Areas</h4>
              <p className="text-gray-400 text-sm">
                Thaltej, Bopal, Prahlad Nagar, Satellite, and surrounding areas
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 {BUSINESS_DATA.name}. All rights reserved. Made with{" "}
            <Heart className="w-4 h-4 text-red-500 inline fill-current" /> for authentic food lovers.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <div style={{
      '--color-primary': '#e67e22',
      '--color-secondary': '#f39c12',
      '--color-accent': '#d4af37'
    }}>
      <Navigation />
      <main>
        <HeroSection />
        <TrustSection />
        <ServicesSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}