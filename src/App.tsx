import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Bug, 
  MousePointer2, 
  CheckCircle2, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  ArrowRight, 
  Zap, 
  Leaf, 
  Award, 
  Users, 
  Calendar,
  Search,
  Camera,
  MessageSquare,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Smartphone,
  Monitor,
  AlertCircle,
  Navigation
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PEST_TYPES, BLOG_POSTS, PestType, REVIEWS } from './constants';

// --- Types ---
type View = 'home' | 'services' | 'booking' | 'confirmation' | 'about' | 'blog' | 'contact';

// --- Components ---

const Header = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className={`glass-header transition-all duration-300 ${isScrolled ? 'py-3 shadow-md' : 'py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Shield size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tight text-blue-gray">Capital <span className="text-primary">Wildlife Control</span></span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <button 
              key={item.id}
              onClick={() => setView(item.id as View)}
              className={`text-sm font-bold transition-colors hover:text-primary ${currentView === item.id ? 'text-primary' : 'text-blue-gray/70'}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 text-blue-gray/70">
            <Phone size={18} className="text-primary" />
            <span className="text-sm font-bold">613-606-4877</span>
          </div>
          <button onClick={() => setView('booking')} className="btn-primary">Get Free Quote</button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2 text-blue-gray" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navItems.map(item => (
                <button 
                  key={item.id}
                  onClick={() => { setView(item.id as View); setIsMenuOpen(false); }}
                  className={`text-lg font-bold text-left ${currentView === item.id ? 'text-primary' : 'text-blue-gray'}`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-6 border-t border-gray-100 flex flex-col gap-4">
                <div className="flex items-center gap-3 text-blue-gray font-bold">
                  <Phone size={20} className="text-primary" />
                  <span>613-606-4877</span>
                </div>
                <button onClick={() => { setView('booking'); setIsMenuOpen(false); }} className="btn-primary w-full">Get Free Quote</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Footer = ({ setView }: { setView: (v: View) => void }) => (
  <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
      <div className="col-span-1 lg:col-span-1">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <Shield size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight text-blue-gray">Capital Wildlife Control</span>
        </div>
        <p className="text-blue-gray/60 text-sm leading-relaxed mb-6">
          Providing safe, effective, and professional wildlife and pest control solutions for homes and businesses. Licensed, insured, and 100% guaranteed.
        </p>
        <div className="flex gap-4">
          {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
            <button key={i} className="w-10 h-10 bg-bg-soft rounded-xl flex items-center justify-center text-blue-gray/40 hover:text-primary hover:bg-primary/10 transition-all">
              <Icon size={20} />
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-bold text-blue-gray mb-6">Quick Links</h4>
        <ul className="space-y-4">
          {['Home', 'Services', 'About Us', 'Blog', 'Contact'].map(link => (
            <li key={link}>
              <button onClick={() => setView(link.toLowerCase().replace(' ', '') as View)} className="text-sm text-blue-gray/60 hover:text-primary transition-colors">{link}</button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-bold text-blue-gray mb-6">Our Services</h4>
        <ul className="space-y-4">
          {['Residential Control', 'Commercial Control', 'Termite Protection', 'Rodent Exclusion', 'Emergency Service'].map(link => (
            <li key={link}>
              <button onClick={() => setView('services')} className="text-sm text-blue-gray/60 hover:text-primary transition-colors">{link}</button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-bold text-blue-gray mb-6">Contact Us</h4>
        <ul className="space-y-4">
          <li className="flex items-start gap-3">
            <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
            <span className="text-sm text-blue-gray/60">195 Rue Beaulac<br />Gatineau, QC J9H 5G8</span>
          </li>
          <li className="flex items-center gap-3">
            <Phone size={18} className="text-primary flex-shrink-0" />
            <span className="text-sm text-blue-gray/60">613-606-4877</span>
          </li>
          <li className="flex items-center gap-3">
            <Mail size={18} className="text-primary flex-shrink-0" />
            <span className="text-sm text-blue-gray/60">capitalwildlifecontrol@gmail.com</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-gray-50 flex flex-col md:flex-row items-center justify-between gap-6">
      <p className="text-xs text-blue-gray/40">© 2026 Capital Wildlife Control. All rights reserved.</p>
      <div className="flex gap-8">
        <button className="text-xs text-blue-gray/40 hover:text-primary">Privacy Policy</button>
        <button className="text-xs text-blue-gray/40 hover:text-primary">Terms of Service</button>
        <button className="text-xs text-blue-gray/40 hover:text-primary">Sitemap</button>
      </div>
    </div>
  </footer>
);

const HomeView = ({ setView }: { setView: (v: View) => void }) => (
  <div className="flex flex-col">
    {/* Hero Section */}
    <section className="relative pt-20 pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-soft-teal/50 to-white -z-10" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-10 -z-10 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-8">
            <Award size={16} />
            <span>#1 Rated Wildlife Control in Gatineau & Ottawa</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-blue-gray leading-[1.1] mb-8">
            Fast, Safe & Effective <span className="text-primary">Wildlife & Pest Control</span> in Your Area
          </h1>
          <p className="text-xl text-blue-gray/60 mb-10 max-w-lg">
            Ants, Rodents, Bed Bugs, Termites & More. Licensed experts protecting your home and family with eco-friendly solutions.
          </p>
          
          <div className="bg-white p-2 rounded-2xl shadow-xl shadow-black/5 flex flex-col sm:flex-row gap-2 max-w-md">
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
              <input 
                type="text" 
                placeholder="Enter Zip Code" 
                className="w-full py-4 pl-12 pr-4 bg-bg-soft border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <button onClick={() => setView('booking')} className="btn-primary whitespace-nowrap">Get Free Quote</button>
          </div>
          
          <div className="mt-10 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 rounded-full border-2 border-white" alt="User" />
              ))}
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-warning">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-xs font-bold text-blue-gray">500+ Local 5-Star Reviews</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800" alt="Happy Family" className="w-full" />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-xl z-20 flex items-center gap-4 border border-gray-100">
            <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-white">
              <Shield size={32} />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Protection Status</p>
              <p className="text-lg font-bold text-blue-gray">Home Fully Protected</p>
            </div>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full -z-10 animate-pulse" />
        </motion.div>
      </div>
    </section>

    {/* Pest Grid */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-gray mb-4">What's Bugging You?</h2>
          <p className="text-blue-gray/60 max-w-2xl mx-auto">Select your pest problem below to learn more about our specialized treatment plans and get an instant estimate.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {PEST_TYPES.map((pest, i) => (
            <motion.button 
              key={pest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setView('services')}
              className="group p-6 bg-bg-soft rounded-3xl border border-gray-100 card-hover flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                <pest.icon size={32} />
              </div>
              <h4 className="font-bold text-blue-gray mb-1">{pest.name}</h4>
              <p className="text-[10px] text-blue-gray/40 uppercase font-bold tracking-wider">Starting at {pest.priceRange.split(' - ')[0]}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>

    {/* Trust Row */}
    <section className="py-12 bg-primary">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-12">
        {[
          { label: 'Licensed & Insured', icon: Award },
          { label: '100% Guaranteed', icon: CheckCircle2 },
          { label: 'Eco-Friendly Options', icon: Leaf },
          { label: 'Licensed Experts', icon: Users },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-white">
            <item.icon size={24} className="text-accent" />
            <span className="font-bold tracking-tight">{item.label}</span>
          </div>
        ))}
      </div>
    </section>

    {/* How It Works */}
    <section className="py-24 bg-bg-soft">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-bold text-blue-gray mb-8">Professional Wildlife Control Made Simple</h2>
            <p className="text-lg text-blue-gray/60 mb-12">We've streamlined our process to ensure you get the help you need without the hassle. From quote to completion, we're with you every step of the way.</p>
            
            <div className="space-y-10">
              {[
                { title: 'Describe Problem', desc: 'Tell us what pests you are seeing and where. You can even upload photos for a more accurate quote.', icon: MessageSquare },
                { title: 'Get Instant Quote', desc: 'Receive a transparent price estimate based on your property size and pest type.', icon: Zap },
                { title: 'Schedule & Relax', desc: 'Choose a time that works for you. Our uniformed experts arrive on time and get to work.', icon: Calendar },
              ].map((step, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm font-bold text-xl">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-blue-gray mb-2">{step.title}</h4>
                    <p className="text-blue-gray/60 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-white p-8 rounded-[40px] shadow-2xl border border-gray-100 relative z-10">
              <img src="https://images.unsplash.com/photo-1591955506264-3f5a6834570a?auto=format&fit=crop&q=80&w=800" alt="Capital Wildlife Control Team and Truck" className="rounded-3xl mb-8" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-soft-teal rounded-full flex items-center justify-center text-primary">
                    <CheckCircle2 />
                  </div>
                  <div>
                    <p className="font-bold text-blue-gray">Licensed Expert</p>
                    <p className="text-xs text-gray-400">Verified & Background Checked</p>
                  </div>
                </div>
                <button onClick={() => setView('booking')} className="btn-primary py-2 px-4 text-sm">Book Now</button>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/10 rounded-full -z-10" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary/10 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>

    {/* Reviews Section */}
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-gray mb-4">What Our Clients Say</h2>
          <p className="text-blue-gray/60 max-w-2xl mx-auto">Real feedback from homeowners in Gatineau and Ottawa who trusted us with their wildlife and pest problems.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review, i) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-soft p-8 rounded-[32px] border border-gray-100 flex flex-col"
            >
              <div className="flex items-center gap-1 text-warning mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-blue-gray/70 text-sm leading-relaxed mb-6 flex-1 italic">"{review.text}"</p>
              <div className="pt-6 border-t border-gray-200 flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xs">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-blue-gray text-sm">{review.name}</p>
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA Banner */}
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary rounded-[40px] p-12 lg:p-20 text-center text-white relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold mb-8">Ready to reclaim your home from pests?</h2>
            <p className="text-xl text-white/70 mb-12">Join 10,000+ happy homeowners who trust Capital Wildlife Control for their peace of mind.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button onClick={() => setView('booking')} className="btn-accent text-lg px-10">Get Your Free Quote</button>
              <button className="bg-white/10 backdrop-blur-md text-white px-10 py-4 rounded-xl font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                <Phone size={20} />
                Call 613-606-4877
              </button>
            </div>
          </div>
          <Shield className="absolute -right-20 -bottom-20 w-96 h-96 text-white/5 rotate-12" />
          <Bug className="absolute -left-10 top-10 w-32 h-32 text-white/5 -rotate-12" />
        </div>
      </div>
    </section>
  </div>
);

const ServicesView = ({ setView }: { setView: (v: View) => void }) => (
  <div className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-bold text-blue-gray mb-6">Our Specialized Services</h1>
        <p className="text-xl text-blue-gray/60 max-w-2xl mx-auto">From residential protection to complex commercial solutions, we have the expertise to handle any pest challenge.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PEST_TYPES.map(pest => (
          <div key={pest.id} className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 card-hover flex flex-col">
            <div className="w-16 h-16 bg-soft-teal rounded-2xl flex items-center justify-center text-primary mb-6">
              <pest.icon size={32} />
            </div>
            <h3 className="text-2xl font-bold text-blue-gray mb-4">{pest.name} Control</h3>
            <p className="text-blue-gray/60 mb-8 flex-1">{pest.description}</p>
            
            <div className="space-y-3 mb-8">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Common Signs</p>
              {pest.signs.map(sign => (
                <div key={sign} className="flex items-center gap-2 text-sm text-blue-gray/70">
                  <CheckCircle2 size={14} className="text-primary" />
                  <span>{sign}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase">Starting at</p>
                <p className="text-xl font-bold text-primary">{pest.priceRange.split(' - ')[0]}</p>
              </div>
              <button onClick={() => setView('booking')} className="btn-primary py-2 px-6 text-sm">Get Quote</button>
            </div>
          </div>
        ))}

        {/* Commercial Card */}
        <div className="bg-blue-gray p-8 rounded-[32px] shadow-xl text-white flex flex-col">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-accent mb-6">
            <Monitor size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Commercial Solutions</h3>
          <p className="text-white/60 mb-8 flex-1">Customized pest management programs for restaurants, warehouses, offices, and retail spaces.</p>
          <ul className="space-y-3 mb-8">
            {['Discreet Service', 'Compliance Reporting', '24/7 Support'].map(item => (
              <li key={item} className="flex items-center gap-2 text-sm text-white/80">
                <CheckCircle2 size={14} className="text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button onClick={() => setView('contact')} className="w-full bg-white text-blue-gray py-4 rounded-xl font-bold hover:bg-accent hover:text-white transition-all">Contact Commercial Team</button>
        </div>
      </div>
    </div>
  </div>
);

const BookingView = ({ setView }: { setView: (v: View) => void }) => {
  const [step, setStep] = useState(1);
  const [selectedPests, setSelectedPests] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    address: '',
    propertyType: 'House',
    size: 'Medium',
    urgency: 'Standard',
    hasPets: false,
    hasKids: true
  });

  const togglePest = (id: string) => {
    setSelectedPests(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-2xl font-bold text-blue-gray mb-6">What pests are you seeing?</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {PEST_TYPES.map(pest => (
                <button 
                  key={pest.id}
                  onClick={() => togglePest(pest.id)}
                  className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center text-center gap-2 ${
                    selectedPests.includes(pest.id) ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 hover:border-primary/30'
                  }`}
                >
                  <pest.icon size={24} />
                  <span className="text-sm font-bold">{pest.name}</span>
                </button>
              ))}
            </div>
            <div className="mb-8">
              <h4 className="font-bold text-blue-gray mb-4">Upload Evidence (Optional)</h4>
              <button className="w-full border-2 border-dashed border-gray-200 py-8 rounded-2xl flex flex-col items-center gap-2 text-gray-400 hover:border-primary/30 hover:text-primary transition-all">
                <Camera size={32} />
                <span className="text-sm font-medium">Click to upload or drag photo</span>
              </button>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-2xl font-bold text-blue-gray mb-6">Property Details</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-blue-gray mb-2">Service Address</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                  <input type="text" placeholder="Start typing address..." className="w-full py-4 pl-12 pr-4 bg-bg-soft border-none rounded-xl text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-blue-gray mb-2">Property Type</label>
                  <select className="w-full py-4 px-4 bg-bg-soft border-none rounded-xl text-sm appearance-none">
                    <option>House</option>
                    <option>Apartment</option>
                    <option>Condo</option>
                    <option>Commercial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-blue-gray mb-2">Approx. Size</label>
                  <select className="w-full py-4 px-4 bg-bg-soft border-none rounded-xl text-sm appearance-none">
                    <option>Small (&lt;1000 sq ft)</option>
                    <option>Medium (1000-2500 sq ft)</option>
                    <option>Large (2500+ sq ft)</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setFormData({...formData, hasPets: !formData.hasPets})}
                  className={`flex-1 p-4 rounded-xl border-2 font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                    formData.hasPets ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 text-gray-400'
                  }`}
                >
                  <Star size={18} /> Pets at home
                </button>
                <button 
                  onClick={() => setFormData({...formData, hasKids: !formData.hasKids})}
                  className={`flex-1 p-4 rounded-xl border-2 font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                    formData.hasKids ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 text-gray-400'
                  }`}
                >
                  <Users size={18} /> Kids present
                </button>
              </div>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-2xl font-bold text-blue-gray mb-6">Describe the Issue</h3>
            <textarea 
              placeholder="Tell us more about what you've seen, where, and for how long..."
              className="w-full h-40 p-4 bg-bg-soft border-none rounded-2xl text-sm mb-6 focus:ring-2 focus:ring-primary/20"
            />
            <div className="space-y-4">
              <label className="block text-sm font-bold text-blue-gray">Urgency Level</label>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setFormData({...formData, urgency: 'Standard'})}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    formData.urgency === 'Standard' ? 'border-primary bg-primary/5' : 'border-gray-100'
                  }`}
                >
                  <div className="font-bold text-blue-gray mb-1">Standard</div>
                  <div className="text-xs text-gray-400">Response within 24h</div>
                </button>
                <button 
                  onClick={() => setFormData({...formData, urgency: 'Emergency'})}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    formData.urgency === 'Emergency' ? 'border-alert bg-alert/5' : 'border-gray-100'
                  }`}
                >
                  <div className="font-bold text-alert mb-1">Emergency</div>
                  <div className="text-xs text-gray-400">Response within 2h</div>
                </button>
              </div>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-2xl font-bold text-blue-gray mb-6">Preferred Schedule</h3>
            <div className="bg-bg-soft p-6 rounded-2xl mb-8">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-bold text-blue-gray">March 2026</h4>
                <div className="flex gap-2">
                  <button className="p-1 hover:bg-white rounded-lg"><ChevronRight size={20} className="rotate-180" /></button>
                  <button className="p-1 hover:bg-white rounded-lg"><ChevronRight size={20} /></button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-2 text-center mb-4">
                {['S','M','T','W','T','F','S'].map(d => <span key={d} className="text-[10px] font-bold text-gray-400">{d}</span>)}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 31 }).map((_, i) => (
                  <button 
                    key={i} 
                    className={`aspect-square rounded-xl flex items-center justify-center text-sm font-bold transition-all ${
                      i+1 === 15 ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-white'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'].map(time => (
                <button key={time} className="py-3 rounded-xl border-2 border-gray-100 font-bold text-sm text-blue-gray hover:border-primary/30">
                  {time}
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 5:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-2xl font-bold text-blue-gray mb-6">Review & Submit</h3>
            <div className="bg-bg-soft p-6 rounded-3xl mb-8">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Pests</span>
                  <span className="text-sm font-bold text-blue-gray">{selectedPests.join(', ') || 'None selected'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Property</span>
                  <span className="text-sm font-bold text-blue-gray">{formData.size} {formData.propertyType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Urgency</span>
                  <span className={`text-sm font-bold ${formData.urgency === 'Emergency' ? 'text-alert' : 'text-primary'}`}>{formData.urgency}</span>
                </div>
                <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                  <span className="font-bold text-blue-gray">Estimated Quote</span>
                  <span className="text-2xl font-bold text-primary">$129 - $189</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <input type="text" placeholder="Full Name" className="w-full py-4 px-4 bg-bg-soft border-none rounded-xl text-sm" />
              <input type="email" placeholder="Email Address" className="w-full py-4 px-4 bg-bg-soft border-none rounded-xl text-sm" />
              <input type="tel" placeholder="Phone Number" className="w-full py-4 px-4 bg-bg-soft border-none rounded-xl text-sm" />
            </div>
          </motion.div>
        );
      default: return null;
    }
  };

  return (
    <div className="py-24 bg-bg-soft min-h-[80vh]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-xl border border-gray-100">
          <div className="flex items-center justify-between mb-12">
            <div className="flex gap-2">
              {[1,2,3,4,5].map(i => (
                <div key={i} className={`h-2 rounded-full transition-all duration-300 ${step >= i ? 'w-8 bg-primary' : 'w-4 bg-gray-100'}`} />
              ))}
            </div>
            <span className="text-xs font-bold text-gray-400">Step {step} of 5</span>
          </div>

          {renderStep()}

          <div className="mt-12 pt-8 border-t border-gray-50 flex justify-between gap-4">
            {step > 1 && (
              <button onClick={() => setStep(step - 1)} className="px-8 py-4 rounded-xl font-bold text-blue-gray hover:bg-bg-soft transition-all">Back</button>
            )}
            <button 
              onClick={() => step < 5 ? setStep(step + 1) : setView('confirmation')} 
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {step === 5 ? 'Submit & Get Quote' : 'Continue'}
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ConfirmationView = ({ setView }: { setView: (v: View) => void }) => (
  <div className="py-24 bg-bg-soft min-h-[80vh] flex items-center">
    <div className="max-w-2xl mx-auto px-6 text-center">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-24 h-24 bg-primary rounded-[32px] flex items-center justify-center text-white mx-auto mb-8 shadow-xl shadow-primary/20"
      >
        <CheckCircle2 size={48} />
      </motion.div>
      <h1 className="text-4xl font-bold text-blue-gray mb-6">Quote Request Received!</h1>
      <p className="text-lg text-blue-gray/60 mb-12">
        Thank you for choosing Capital Wildlife Control. Your quote ID is <span className="font-bold text-primary">#CWC-2026-8821</span>. 
        An expert will review your details and contact you within <span className="font-bold text-blue-gray">2 hours</span>.
      </p>
      
      <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 text-left mb-12">
        <h4 className="font-bold text-blue-gray mb-6 flex items-center gap-2">
          <Clock size={18} className="text-primary" /> Next Steps
        </h4>
        <div className="space-y-6">
          {[
            { title: 'Review', desc: 'Our local technician is reviewing your photos and details.' },
            { title: 'Contact', desc: 'We will call or text you to confirm the price and arrival window.' },
            { title: 'Service', desc: 'A uniformed expert will arrive with all necessary equipment.' },
          ].map((item, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-8 h-8 bg-soft-teal rounded-lg flex items-center justify-center text-primary font-bold text-sm">
                {i + 1}
              </div>
              <div>
                <p className="font-bold text-blue-gray text-sm">{item.title}</p>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <button onClick={() => setView('home')} className="btn-primary px-10">Back to Home</button>
        <button className="bg-white text-blue-gray px-10 py-4 rounded-xl font-bold border border-gray-100 hover:bg-bg-soft transition-all">Track Status</button>
      </div>
    </div>
  </div>
);

const AboutView = () => (
  <div className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h1 className="text-5xl font-bold text-blue-gray mb-8">Protecting Gatineau & Ottawa Since 2010</h1>
          <p className="text-lg text-blue-gray/60 leading-relaxed mb-8">
            Capital Wildlife Control started with a simple mission: to provide high-quality, eco-friendly wildlife and pest control that families can trust. What began as a small local service has grown into a leading platform connecting thousands of homeowners with licensed experts in the National Capital Region.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">15k+</p>
              <p className="text-sm text-gray-400 font-bold uppercase">Homes Protected</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">120+</p>
              <p className="text-sm text-gray-400 font-bold uppercase">Expert Techs</p>
            </div>
          </div>
        </motion.div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800" alt="Capital Wildlife Control Team" className="rounded-[40px] shadow-2xl" />
          <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-white">
                <Leaf size={24} />
              </div>
              <p className="font-bold text-blue-gray">Eco-Friendly<br />Certified</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-blue-gray mb-4">Our Core Values</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'Transparency', desc: 'No hidden fees. We provide clear quotes and detailed service reports.', icon: Shield },
          { title: 'Safety First', desc: 'We use pet and kid-friendly treatments that are effective yet safe.', icon: Leaf },
          { title: 'Expertise', desc: 'Every technician is licensed, insured, and undergoes regular training.', icon: Award },
        ].map((value, i) => (
          <div key={i} className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-50 text-center">
            <div className="w-16 h-16 bg-soft-teal rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
              <value.icon size={32} />
            </div>
            <h4 className="text-xl font-bold text-blue-gray mb-4">{value.title}</h4>
            <p className="text-blue-gray/60 leading-relaxed">{value.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const BlogView = () => (
  <div className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-bold text-blue-gray mb-6">Wildlife & Pest Control Resources</h1>
        <p className="text-xl text-blue-gray/60 max-w-2xl mx-auto">Expert advice, prevention tips, and guides to keep your home pest-free year-round.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {BLOG_POSTS.map(post => (
          <div key={post.id} className="group cursor-pointer">
            <div className="rounded-[40px] overflow-hidden mb-8 relative">
              <img src={post.image} alt={post.title} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-6 left-6 bg-white px-4 py-2 rounded-xl text-xs font-bold text-primary shadow-lg">
                {post.category}
              </div>
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">{post.date}</p>
            <h3 className="text-3xl font-bold text-blue-gray mb-4 group-hover:text-primary transition-colors">{post.title}</h3>
            <p className="text-blue-gray/60 leading-relaxed mb-6">{post.excerpt}</p>
            <button className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
              Read Article <ArrowRight size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ContactView = () => (
  <div className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h1 className="text-5xl font-bold text-blue-gray mb-8">Get in Touch</h1>
          <p className="text-lg text-blue-gray/60 mb-12">Have questions about our services or need emergency assistance? Our team is here to help you 24/7.</p>
          
          <div className="space-y-8 mb-12">
            {[
              { icon: Phone, title: 'Call Us', detail: '613-606-4877' },
              { icon: Mail, title: 'Email Us', detail: 'capitalwildlifecontrol@gmail.com' },
              { icon: MapPin, title: 'Visit Us', detail: '195 Rue Beaulac, Gatineau, QC J9H 5G8' },
              { icon: Clock, title: 'Working Hours', detail: 'Mon-Sun: 24/7 Emergency Service' },
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                  <item.icon size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">{item.title}</p>
                  <p className="text-lg font-bold text-blue-gray">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-10 md:p-12 rounded-[40px] shadow-xl border border-gray-100">
          <h3 className="text-2xl font-bold text-blue-gray mb-8">Send us a Message</h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-blue-gray mb-2">First Name</label>
                <input type="text" className="w-full py-4 px-4 bg-bg-soft border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="block text-sm font-bold text-blue-gray mb-2">Last Name</label>
                <input type="text" className="w-full py-4 px-4 bg-bg-soft border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-gray mb-2">Email Address</label>
              <input type="email" className="w-full py-4 px-4 bg-bg-soft border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20" />
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-gray mb-2">Subject</label>
              <select className="w-full py-4 px-4 bg-bg-soft border-none rounded-xl text-sm appearance-none focus:ring-2 focus:ring-primary/20">
                <option>General Inquiry</option>
                <option>Quote Request</option>
                <option>Commercial Service</option>
                <option>Feedback</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-blue-gray mb-2">Message</label>
              <textarea className="w-full h-32 py-4 px-4 bg-bg-soft border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20" />
            </div>
            <button type="button" className="btn-primary w-full">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [view, setView] = useState<View>('home');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [showPreview, setShowPreview] = useState(false);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const renderView = () => {
    switch(view) {
      case 'home': return <HomeView setView={setView} />;
      case 'services': return <ServicesView setView={setView} />;
      case 'booking': return <BookingView setView={setView} />;
      case 'confirmation': return <ConfirmationView setView={setView} />;
      case 'about': return <AboutView />;
      case 'blog': return <BlogView />;
      case 'contact': return <ContactView />;
      default: return <HomeView setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Design Preview Controls (Meta-UI) */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-3">
        <button 
          onClick={() => setShowPreview(!showPreview)}
          className="bg-blue-gray text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 font-bold hover:scale-105 transition-all"
        >
          {showPreview ? <X size={20} /> : <Monitor size={20} />}
          <span>{showPreview ? 'Close Preview' : 'Design Preview'}</span>
        </button>
        
        {showPreview && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-2 rounded-2xl shadow-2xl border border-gray-100 flex gap-2"
          >
            <button 
              onClick={() => setDevice('desktop')}
              className={`p-3 rounded-xl transition-all ${device === 'desktop' ? 'bg-primary text-white' : 'text-gray-400 hover:bg-bg-soft'}`}
            >
              <Monitor size={20} />
            </button>
            <button 
              onClick={() => setDevice('mobile')}
              className={`p-3 rounded-xl transition-all ${device === 'mobile' ? 'bg-primary text-white' : 'text-gray-400 hover:bg-bg-soft'}`}
            >
              <Smartphone size={20} />
            </button>
          </motion.div>
        )}
      </div>

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-500 ${showPreview ? (device === 'mobile' ? 'max-w-[375px] mx-auto border-[8px] border-blue-gray rounded-[40px] my-10 h-[812px] overflow-y-auto custom-scrollbar shadow-2xl relative' : 'max-w-[1440px] mx-auto shadow-2xl my-10 rounded-[40px] overflow-hidden border border-gray-100') : ''}`}>
        <Header currentView={view} setView={setView} />
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer setView={setView} />
        
        {/* Floating CTA */}
        <button 
          onClick={() => setView('booking')}
          className="fixed bottom-8 left-8 bg-accent text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 font-bold hover:scale-105 transition-all z-50"
        >
          <Zap size={20} />
          <span className="hidden sm:inline">Get Instant Quote</span>
        </button>
      </div>

      {/* Background for Preview Mode */}
      {showPreview && (
        <div className="fixed inset-0 bg-bg-soft -z-50" />
      )}
    </div>
  );
}
