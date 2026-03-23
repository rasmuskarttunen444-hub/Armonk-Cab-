/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Plane, 
  Train, 
  Briefcase, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  Menu, 
  X,
  ShieldCheck,
  Car
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants ---
const PHONE_NUMBER = "(914) 273-2535";
const PHONE_URL = "tel:9142732535";
const SERVICE_AREAS = ["Armonk", "North Castle", "Bedford", "Chappaqua", "Pleasantville", "White Plains", "Westchester County"];
const AIRPORTS = ["JFK", "LaGuardia", "Westchester County (HPN)", "Newark (EWR)"];

// --- Components ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-yellow-400 p-1.5 rounded">
            <Car className="text-black w-6 h-6" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">ARMONK<span className="text-yellow-400">CAB</span></span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-white/90 hover:text-yellow-400 transition-colors text-sm font-medium">Services</a>
          <a href="#airports" className="text-white/90 hover:text-yellow-400 transition-colors text-sm font-medium">Airports</a>
          <a href="#about" className="text-white/90 hover:text-yellow-400 transition-colors text-sm font-medium">About</a>
          <a href={PHONE_URL} className="bg-yellow-400 text-black px-5 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-yellow-300 transition-all transform hover:scale-105 active:scale-95">
            <Phone size={18} />
            {PHONE_NUMBER}
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black border-t border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-white text-lg font-medium">Services</a>
              <a href="#airports" onClick={() => setIsMenuOpen(false)} className="text-white text-lg font-medium">Airports</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-white text-lg font-medium">About</a>
              <a href={PHONE_URL} className="bg-yellow-400 text-black py-4 rounded-xl font-bold flex justify-center items-center gap-2 text-xl">
                <Phone size={24} />
                Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const BookingForm = () => {
  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-100">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Ride Booking</h3>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="relative">
          <MapPin className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Pickup Location" 
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none transition-all"
          />
        </div>
        <div className="relative">
          <MapPin className="absolute left-3 top-3.5 text-yellow-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Drop-off Location" 
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none transition-all"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative">
            <Clock className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input 
              type="time" 
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="relative">
            <input 
              type="date" 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>
        <button className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all transform active:scale-95 shadow-lg flex items-center justify-center gap-2">
          Request Ride <ChevronRight size={20} />
        </button>
        <p className="text-center text-gray-500 text-sm">Or call <a href={PHONE_URL} className="text-black font-bold underline">{PHONE_NUMBER}</a> for instant dispatch</p>
      </form>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury car service" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white"
        >
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 text-yellow-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6 border border-yellow-400/30">
            <Clock size={16} /> Available 24/7 in Armonk & Westchester
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Reliable Cab Service in <span className="text-yellow-400">Armonk</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-xl leading-relaxed">
            Fast pickups. Professional drivers. Always on time. Whether it's a local ride or an airport transfer, we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={PHONE_URL} className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-3 hover:bg-yellow-300 transition-all shadow-xl shadow-yellow-400/20">
              <Phone size={24} /> Call Now
            </a>
            <a href="#booking" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-3 hover:bg-white/20 transition-all">
              Book Online
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          id="booking"
          className="flex justify-center lg:justify-end"
        >
          <BookingForm />
        </motion.div>
      </div>
    </section>
  );
};

const UrgencyStrip = () => {
  return (
    <div className="bg-yellow-400 py-4 overflow-hidden whitespace-nowrap border-y border-black/5">
      <div className="flex animate-marquee items-center gap-12">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-12 shrink-0">
            <span className="flex items-center gap-2 font-bold text-black uppercase tracking-wider text-sm">
              <Plane size={18} /> Airport Rides to JFK, LGA, HPN
            </span>
            <span className="flex items-center gap-2 font-bold text-black uppercase tracking-wider text-sm">
              <Clock size={18} /> 24/7 Availability
            </span>
            <span className="flex items-center gap-2 font-bold text-black uppercase tracking-wider text-sm">
              <ShieldCheck size={18} /> On-Time Guarantee
            </span>
            <span className="flex items-center gap-2 font-bold text-black uppercase tracking-wider text-sm">
              <CheckCircle2 size={18} /> Professional Drivers
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      title: "Airport Transportation",
      desc: "Reliable transfers to JFK, LGA, HPN, and EWR. We track your flight for on-time pickups.",
      icon: <Plane className="w-8 h-8" />,
      highlight: true
    },
    {
      title: "Local Rides",
      desc: "Fast pickups throughout Armonk, Bedford, and Chappaqua. Your local neighborhood taxi.",
      icon: <MapPin className="w-8 h-8" />
    },
    {
      title: "Train Stations",
      desc: "Prompt pickups and drop-offs at Metro-North stations. Never miss your commute.",
      icon: <Train className="w-8 h-8" />
    },
    {
      title: "Corporate Accounts",
      desc: "Professional black car service for business meetings and corporate travel needs.",
      icon: <Briefcase className="w-8 h-8" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
          <p className="text-xl text-gray-600">We provide premium transportation solutions tailored to your specific needs in Westchester County.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className={`p-8 rounded-3xl transition-all ${s.highlight ? 'bg-black text-white shadow-2xl scale-105 z-10' : 'bg-white text-gray-900 shadow-xl border border-gray-100'}`}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${s.highlight ? 'bg-yellow-400 text-black' : 'bg-yellow-100 text-yellow-600'}`}>
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className={`mb-8 leading-relaxed ${s.highlight ? 'text-gray-300' : 'text-gray-600'}`}>{s.desc}</p>
              <a href={PHONE_URL} className={`inline-flex items-center gap-2 font-bold ${s.highlight ? 'text-yellow-400 hover:text-yellow-300' : 'text-black hover:text-gray-700'}`}>
                Book Now <ChevronRight size={18} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    { title: "Always On Time", desc: "Punctuality is our promise. We value your time." },
    { title: "Local Experts", desc: "Drivers who know Westchester like the back of their hand." },
    { title: "Clean Vehicles", desc: "Well-maintained, comfortable, and sanitized fleet." },
    { title: "Easy Booking", desc: "Call, text, or book online in seconds." }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1511702771955-42b52e1cd168?auto=format&fit=crop&q=80&w=1000" 
            alt="Professional driver" 
            className="rounded-3xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-8 -right-8 bg-yellow-400 p-8 rounded-3xl shadow-xl hidden md:block">
            <div className="text-4xl font-black text-black mb-1">20+</div>
            <div className="text-black font-bold uppercase tracking-wider text-sm">Years of Service</div>
          </div>
        </div>

        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">Why Westchester Trusts <span className="text-yellow-500">Armonk Cab</span></h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {features.map((f, i) => (
              <div key={i} className="flex gap-4">
                <div className="shrink-0">
                  <CheckCircle2 className="text-yellow-500 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 p-8 bg-gray-50 rounded-3xl border border-gray-100 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
              ))}
            </div>
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-1 text-yellow-500 mb-1">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-700 font-medium">Trusted by 5,000+ local residents</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AirportSection = () => {
  return (
    <section id="airports" className="py-24 bg-black text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
        <Plane className="w-full h-full text-white rotate-12 translate-x-1/4" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8">Stress-Free <span className="text-yellow-400">Airport</span> Transfers</h2>
          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            Don't risk missing your flight. We specialize in on-time airport transportation with professional flight tracking and curbside or meet-and-greet service.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {AIRPORTS.map((airport, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-all cursor-default group">
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold group-hover:scale-110 transition-transform">
                  {i + 1}
                </div>
                <span className="text-lg font-bold">{airport}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <a href={PHONE_URL} className="bg-yellow-400 text-black px-10 py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 hover:bg-yellow-300 transition-all">
              <Phone size={24} /> Book Airport Ride
            </a>
            <div className="flex items-center gap-3 text-gray-400">
              <CheckCircle2 className="text-yellow-400" />
              <span>Flight tracking included</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Sarah J.", location: "Armonk Resident", text: "Armonk Cab is my go-to for airport rides. They are always 5 minutes early and the cars are spotless. Highly recommend!" },
    { name: "Michael R.", location: "Commuter", text: "Dependable service for my morning train station runs. Never missed a train thanks to these guys." },
    { name: "David L.", location: "Business Traveler", text: "Professional, polite, and punctual. Their corporate account service makes my business travel seamless." }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <div className="flex justify-center gap-1 text-yellow-500">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={24} fill="currentColor" />)}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 italic relative">
              <div className="absolute -top-4 left-8 text-6xl text-yellow-400 opacity-50 font-serif">“</div>
              <p className="text-gray-700 mb-6 relative z-10 leading-relaxed">"{r.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{r.name}</div>
                  <div className="text-sm text-gray-500">{r.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-yellow-400 p-1.5 rounded">
                <Car className="text-black w-6 h-6" />
              </div>
              <span className="text-white font-bold text-2xl tracking-tight">ARMONK<span className="text-yellow-400">CAB</span></span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Providing reliable, professional transportation services to Armonk and the surrounding Westchester County area for over 20 years.
            </p>
            <div className="flex gap-4">
              <a href={PHONE_URL} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all">
                <Phone size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Service Areas</h4>
            <ul className="space-y-3 text-gray-400">
              {SERVICE_AREAS.map((area, i) => (
                <li key={i} className="flex items-center gap-2">
                  <MapPin size={14} className="text-yellow-400" /> {area}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#services" className="hover:text-yellow-400 transition-colors">Our Services</a></li>
              <li><a href="#airports" className="hover:text-yellow-400 transition-colors">Airport Transfers</a></li>
              <li><a href="#booking" className="hover:text-yellow-400 transition-colors">Book a Ride</a></li>
              <li><a href="#about" className="hover:text-yellow-400 transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Contact Us</h4>
            <div className="space-y-4">
              <a href={PHONE_URL} className="flex items-center gap-3 text-2xl font-bold text-yellow-400 hover:text-yellow-300 transition-colors">
                <Phone size={24} /> {PHONE_NUMBER}
              </a>
              <p className="text-gray-400">Available 24 Hours a Day, 7 Days a Week</p>
              <p className="text-gray-400">Armonk, NY 10504</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Armonk Cab Service. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const StickyMobileCTA = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
      <motion.a 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        href={PHONE_URL} 
        className="pointer-events-auto w-full bg-yellow-400 text-black py-4 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-2xl active:scale-95 transition-transform"
      >
        <Phone size={24} fill="currentColor" /> CALL NOW: {PHONE_NUMBER}
      </motion.a>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="font-sans text-gray-900 bg-white selection:bg-yellow-200">
      {/* SEO / Schema Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TaxiService",
          "name": "Armonk Cab",
          "description": "Reliable cab and airport transportation service in Armonk, NY and Westchester County.",
          "url": "https://armonkcabs.com",
          "telephone": "914-273-2535",
          "areaServed": SERVICE_AREAS,
          "availableService": [
            { "@type": "Service", "name": "Airport Transportation" },
            { "@type": "Service", "name": "Local Taxi Rides" },
            { "@type": "Service", "name": "Corporate Car Service" }
          ]
        })}
      </script>

      <Header />
      <main>
        <Hero />
        <UrgencyStrip />
        <Services />
        <WhyChooseUs />
        <AirportSection />
        <Testimonials />
        
        {/* Final CTA Section */}
        <section className="py-24 bg-yellow-400">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-6xl font-black text-black mb-8">Need a Ride Right Now?</h2>
            <p className="text-2xl text-black/80 mb-12 max-w-2xl mx-auto font-medium">
              Our drivers are standing by. Call us for immediate dispatch or schedule your airport ride in advance.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a href={PHONE_URL} className="bg-black text-white px-12 py-6 rounded-2xl font-black text-2xl flex items-center justify-center gap-4 hover:bg-gray-800 transition-all shadow-2xl transform hover:scale-105 active:scale-95">
                <Phone size={32} fill="currentColor" /> {PHONE_NUMBER}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyMobileCTA />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}
