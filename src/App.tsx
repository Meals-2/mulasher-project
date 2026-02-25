import React, { useState, useEffect, useRef } from 'react';
import { Menu as MenuIcon, X, MapPin, Phone, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
  { name: 'SEASONS ROLEX', price: 'UGX 7,000', category: 'Breakfast' },
  { name: 'SEASONS BREAKFAST', price: 'UGX 17,000', category: 'Breakfast' },
  { name: 'SEASONS FULL BREAKFAST', price: 'UGX 20,000', category: 'Breakfast' },
  { name: 'SEASONS COMBO BREAKFAST', price: 'UGX 8,000', category: 'Breakfast' },
  { name: 'FISH FINGERS', price: 'UGX 10,000', category: 'Snacks' },
  { name: 'FISH FILLET', price: 'UGX 10,000', category: 'Snacks' },
  { name: 'GRILLED CHICKEN', price: 'UGX 14,000', category: 'Snacks' },
  { name: "FRIED GOATS' MEAT", price: 'UGX 17,000', category: 'Snacks' },
  { name: 'Fresh Passion Juice', price: 'UGX 6,000', category: 'drink' },
  { name: 'SMOOTHIES', price: 'UGX 3,000', category: 'drink' },
  { name: 'Soda', price: 'UGX 3,000', category: 'drink' },
  { name: 'Soda', price: 'UGX 3,000', category: 'drink' },
  { name: 'Chocolate Cake', price: 'UGX 7,000', category: 'dessert' },
  { name: 'Ice Cream', price: 'UGX 9,000', category: 'dessert' },
  { name: 'Ice Cream', price: 'UGX 9,000', category: 'dessert' },
  { name: 'Ice Cream', price: 'UGX 9,000', category: 'dessert' },
];

const luwomboItems = [
  { name: 'CHICKEN LUWOMBO', price: 'UGX 25,000' },
  { name: 'GOAT LUWOMBO', price: 'UGX 25,000' },
  { name: 'BEEF G.NUT LUWOMBO', price: 'UGX 25,000' },
];

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string; key?: React.Key }) => {
  const container = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    gsap.from(container.current, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      delay: delay,
      ease: "power2.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    });
  }, { scope: container });

  return <div ref={container} className={className}>{children}</div>;
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const heroRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(".hero-title", { y: 30, opacity: 0, duration: 0.8, ease: "power2.out" })
      .from(".hero-subtitle", { y: 30, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
      .from(".hero-btn", { scale: 0.9, opacity: 0, duration: 0.5, ease: "back.out(1.7)" }, "-=0.4");
  }, { scope: heroRef });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const filteredMenu = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const handleOrderAlert = () => {
    alert("Thank you for choosing Seasons BISTRO! Call 0701880470 to order.");
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    if (!name || !email || !message) {
      alert("Please fill all fields.");
      return;
    }
    alert("Message sent successfully!");
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 selection:bg-orange-200 selection:text-orange-900">
      {/* Navbar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div 
              className={`text-2xl font-serif font-bold tracking-tight cursor-pointer ${
                isScrolled ? 'text-orange-600' : 'text-white drop-shadow-md'
              }`}
              onClick={() => scrollToSection('home')}
            >
              Seasons BISTRO
            </div>
            
            {/* Desktop Menu */}
            <ul className="hidden md:flex space-x-8">
              {['home', 'menu', 'luwombo', 'about', 'contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => scrollToSection(item)}
                    className={`uppercase text-sm font-semibold tracking-wider transition-colors hover:text-orange-500 ${
                      isScrolled ? 'text-stone-600' : 'text-white drop-shadow-md'
                    }`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>

            {/* Mobile Menu Toggle */}
            <button 
              className={`md:hidden p-2 rounded-md ${isScrolled ? 'text-stone-800' : 'text-white'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-stone-100">
            <ul className="flex flex-col py-4">
              {['home', 'menu', 'luwombo', 'about', 'contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => scrollToSection(item)}
                    className="w-full text-left px-6 py-3 uppercase text-sm font-semibold text-stone-600 hover:bg-orange-50 hover:text-orange-600"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Restaurant interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-stone-900/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="hero-title text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-lg">
            Welcome to <span className="text-orange-400">Seasons BISTRO</span>
          </h1>
          <p className="hero-subtitle text-xl md:text-2xl text-stone-200 mb-10 font-light tracking-wide">
            Enjoy Seasons Tasty Foods
          </p>
          <button 
            onClick={() => scrollToSection('menu')}
            className="hero-btn bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-orange-600/30 hover:-translate-y-1"
          >
            View Menu
          </button>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-4 max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-stone-800 mb-4">Our Menu</h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
            {['all', 'Breakfast', 'Snacks', 'drink', 'dessert'].map((category) => (
              <button
                key={category}
                onClick={(e) => {
                  setActiveCategory(category);
                  gsap.fromTo(e.currentTarget, 
                    { scale: 0.95 },
                    { scale: 1.05, duration: 0.3, ease: "back.out(1.7)", yoyo: true, repeat: 1 }
                  );
                }}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                  activeCategory === category 
                    ? 'bg-orange-500 text-white shadow-md border-transparent' 
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {category === 'drink' ? 'Drinks' : category === 'dessert' ? 'Desserts' : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMenu.map((item, index) => (
            <FadeIn key={`${item.name}-${index}`} delay={index * 0.05}>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow h-full flex flex-col justify-between group">
                <div>
                  <div className="text-xs font-semibold text-orange-600 uppercase tracking-wider mb-2">
                    {item.category}
                  </div>
                  <h3 className="text-lg font-bold text-stone-800 mb-2 group-hover:text-orange-600 transition-colors">
                    {item.name}
                  </h3>
                </div>
                <p className="text-stone-500 font-mono mt-4 border-t border-stone-100 pt-4">
                  {item.price}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Luwombo Section */}
      <section id="luwombo" className="py-24 bg-stone-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Texture" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-orange-400 mb-4">Traditional Luwombo Special</h2>
              <p className="text-stone-300 text-lg max-w-2xl mx-auto">
                A rich traditional Ugandan dish steamed in banana leaves, preserving authentic flavors and aromas.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {luwomboItems.map((item, index) => (
              <FadeIn key={item.name} delay={index * 0.1}>
                <div className="bg-stone-700/50 backdrop-blur-sm p-8 rounded-2xl border border-stone-600 text-center hover:bg-stone-700 transition-colors">
                  <h3 className="text-xl font-bold mb-4">{item.name}</h3>
                  <p className="text-orange-400 font-mono text-lg">{item.price}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4}>
            <div className="text-center">
              <button 
                onClick={handleOrderAlert}
                className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-orange-500/30"
              >
                Order Now
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-orange-50">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-serif font-bold text-stone-800 mb-8">About Us</h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mb-8"></div>
            <p className="text-xl text-stone-600 leading-relaxed font-serif italic">
              "We are dedicated to bringing you the finest tastes of the season, blending traditional recipes with modern culinary excellence. Our signature Luwombo and diverse menu are crafted to satisfy every craving."
            </p>
            <div className="mt-12 inline-flex items-center justify-center space-x-2 text-stone-500 bg-white px-6 py-3 rounded-full shadow-sm border border-orange-100">
              <MapPin size={20} className="text-orange-500" />
              <span className="font-medium">NDUNDU COMPLEX, KISAASI-KYANJA RD, KISAASI</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-stone-800 mb-4">Contact Us</h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <FadeIn delay={0.2}>
            <div>
              <h3 className="text-2xl font-bold text-stone-800 mb-6">Get in Touch</h3>
              <p className="text-stone-600 mb-8">
                Have a question or want to place a large order? Reach out to us using the contact details below or send us a message.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-800">Location</h4>
                    <p className="text-stone-600">NDUNDU COMPLEX, KISAASI-KYANJA RD, KISAASI</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-800">Phone</h4>
                    <p className="text-stone-600">0701880470</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full text-green-600">
                    <FaWhatsapp size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-800">WhatsApp</h4>
                    <a href="https://wa.me/256701880470" target="_blank" rel="noopener noreferrer" className="text-stone-600 hover:text-green-600 transition-colors">
                      +256 701 880 470
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-800">Email</h4>
                    <p className="text-stone-600">mulashatricia44@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <form onSubmit={handleFormSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">Your Message</label>
                  <textarea 
                    id="message" 
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-stone-800 hover:bg-stone-900 text-white px-6 py-4 rounded-xl font-semibold transition-colors"
                >
                  Send Message
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-8 text-center border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 Seasons BISTRO | Enjoy Seasons Tasty Foods</p>
        </div>
      </footer>
    </div>
  );
}
