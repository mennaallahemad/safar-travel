import React, { useState } from 'react';
import { MapPin, Calendar, Users, Search, Star, Heart, Menu, X, Plane, Compass, Sun, Umbrella } from 'lucide-react';

const App = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  
  const categories = [
    { name: 'All', icon: <Compass className="w-4 h-4" /> },
    { name: 'Beaches', icon: <Umbrella className="w-4 h-4" /> },
    { name: 'Mountains', icon: <Sun className="w-4 h-4" /> },
    { name: 'Cities', icon: <MapPin className="w-4 h-4" /> },
  ];

  const destinations = [
    {
      id: 1,
      title: "Paradise Island Resort",
      location: "Maldives",
      type: "Beaches",
      price: 1200,
      rating: 4.9,
      reviews: 128,
      image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&auto=format&fit=crop&q=60",
      duration: "5 Days"
    },
    {
      id: 2,
      title: "Swiss Alps Adventure",
      location: "Switzerland",
      type: "Mountains",
      price: 1850,
      rating: 4.8,
      reviews: 84,
      image: "https://images.unsplash.com/photo-1491557345352-5929e343eb89?w=600&auto=format&fit=crop&q=60",
      duration: "7 Days"
    },
    {
      id: 3,
      title: "Ancient Kyoto Tour",
      location: "Japan",
      type: "Cities",
      price: 950,
      rating: 4.7,
      reviews: 215,
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&auto=format&fit=crop&q=60",
      duration: "6 Days"
    },
    {
      id: 4,
      title: "Santorini Getaway",
      location: "Greece",
      type: "Beaches",
      price: 1100,
      rating: 4.9,
      reviews: 320,
      image: "https://images.unsplash.com/photo-1613395877344-13d4c79e4284?w=600&auto=format&fit=crop&q=60",
      duration: "4 Days"
    },
    {
      id: 5,
      title: "New York City Break",
      location: "USA",
      type: "Cities",
      price: 1400,
      rating: 4.6,
      reviews: 190,
      image: "https://images.unsplash.com/photo-1496442226666-8d4a0e62e6e9?w=600&auto=format&fit=crop&q=60",
      duration: "5 Days"
    },
    {
      id: 6,
      title: "Machu Picchu Hike",
      location: "Peru",
      type: "Mountains",
      price: 2100,
      rating: 5.0,
      reviews: 64,
      image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600&auto=format&fit=crop&q=60",
      duration: "8 Days"
    }
  ];

  const filteredDestinations = activeCategory === 'All' 
    ? destinations 
    : destinations.filter(item => item.type === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-teal-200">
      
      {/* Navbar */}
      <nav className="absolute w-full z-50 px-6 py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 text-white font-bold text-2xl drop-shadow-md">
            <Plane className="w-8 h-8 text-teal-400" />
            Safar.
          </div>
          
          <div className="hidden md:flex space-x-8 text-white/90 font-medium drop-shadow-sm">
            {['Home', 'Destinations', 'Tours', 'About'].map(item => (
              <a key={item} href="#" className="hover:text-teal-300 transition-colors">{item}</a>
            ))}
          </div>

          <div className="hidden md:block">
            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-2 rounded-full hover:bg-white hover:text-teal-900 transition-all font-semibold shadow-lg">
              Sign In
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover brightness-[0.85] scale-105 animate-pulse-slow" // animate-pulse-slow requires custom CSS or just assume it's static for now
            alt="Hero Background"
          />
        </div>
        
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-10">
          <span className="inline-block py-1 px-3 rounded-full bg-teal-500/20 backdrop-blur border border-teal-400/30 text-teal-200 font-bold tracking-widest uppercase text-xs mb-6">
            Explore the World with Us
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight drop-shadow-2xl">
            Discover Your Next <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-cyan-200">
              Great Adventure
            </span>
          </h1>

          {/* Search Box - Glassmorphism */}
          <div className="bg-white/90 backdrop-blur-xl p-2 rounded-[2rem] shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-2 md:pl-8 border border-white/50">
            {/* Location */}
            <div className="flex items-center gap-3 w-full md:w-[35%] px-4 py-3 md:py-2 border-b md:border-b-0 md:border-r border-gray-200">
              <div className="bg-teal-50 p-2 rounded-full text-teal-600"><MapPin className="w-5 h-5" /></div>
              <div className="text-left w-full">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Location</label>
                <input type="text" placeholder="Where to?" className="w-full outline-none text-sm font-bold text-slate-800 placeholder:text-slate-400 bg-transparent" />
              </div>
            </div>
            
            {/* Date */}
            <div className="flex items-center gap-3 w-full md:w-[30%] px-4 py-3 md:py-2 border-b md:border-b-0 md:border-r border-gray-200">
              <div className="bg-teal-50 p-2 rounded-full text-teal-600"><Calendar className="w-5 h-5" /></div>
              <div className="text-left w-full">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Date</label>
                <input type="text" placeholder="Select Date" className="w-full outline-none text-sm font-bold text-slate-800 placeholder:text-slate-400 bg-transparent" />
              </div>
            </div>

            {/* Guests */}
            <div className="flex items-center gap-3 w-full md:w-[25%] px-4 py-3 md:py-2">
              <div className="bg-teal-50 p-2 rounded-full text-teal-600"><Users className="w-5 h-5" /></div>
              <div className="text-left w-full">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Guests</label>
                <input type="text" placeholder="How many?" className="w-full outline-none text-sm font-bold text-slate-800 placeholder:text-slate-400 bg-transparent" />
              </div>
            </div>

            <button className="w-full md:w-auto bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white p-5 rounded-[1.5rem] transition-all shadow-lg shadow-teal-500/30 transform hover:scale-105 active:scale-95">
              <Search className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        
        {/* Categories Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Popular Destinations</h2>
            <p className="text-slate-500 text-lg">Curated lists of the world's most beautiful places.</p>
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all whitespace-nowrap border ${
                  activeCategory === cat.name 
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xl' 
                  : 'bg-white text-slate-600 hover:bg-gray-50 border-gray-200'
                }`}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((item) => (
            <div key={item.id} className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 cursor-pointer">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <button className="absolute top-4 right-4 p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-rose-500 transition-colors shadow-lg">
                  <Heart className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4 flex gap-2">
                   <span className="px-3 py-1 bg-white/90 backdrop-blur text-teal-800 text-xs font-bold rounded-lg uppercase tracking-wider shadow-sm">
                     {item.type}
                   </span>
                   <span className="px-3 py-1 bg-slate-900/80 backdrop-blur text-white text-xs font-bold rounded-lg flex items-center gap-1 shadow-sm">
                     <Star className="w-3 h-3 text-yellow-400 fill-current" /> {item.rating}
                   </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors line-clamp-1">{item.title}</h3>
                    <div className="flex items-center text-slate-400 text-sm font-medium">
                      <MapPin className="w-4 h-4 mr-1 text-teal-500" />
                      {item.location} <span className="mx-2 text-gray-300">|</span> {item.duration}
                    </div>
                  </div>
                </div>
                
                <div className="border-t border-dashed border-gray-200 pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Starting from</p>
                    <div className="flex items-baseline gap-1">
                        <p className="text-2xl font-bold text-slate-900">${item.price}</p>
                        <span className="text-xs text-slate-400">/ person</span>
                    </div>
                  </div>
                  <button className="px-6 py-3 bg-slate-900 text-white font-bold rounded-2xl hover:bg-teal-500 hover:shadow-lg hover:shadow-teal-500/30 transition-all active:scale-95">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-teal-500 to-cyan-600 rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-teal-500/20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready for your next trip?</h2>
            <p className="text-teal-50 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Subscribe to our newsletter to receive exclusive offers, travel tips, and <span className="font-bold text-white underline decoration-wavy decoration-yellow-300">20% off</span> your first booking.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto bg-white/10 p-2 rounded-full border border-white/20 backdrop-blur-sm">
              <input type="email" placeholder="Enter your email address" className="w-full px-6 py-4 rounded-full outline-none text-white placeholder:text-teal-100 bg-transparent font-medium" />
              <button className="px-8 py-4 bg-white text-teal-700 font-bold rounded-full hover:bg-teal-50 transition-colors shadow-lg whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-24 pb-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-2xl mb-6 text-white">
              <Plane className="w-6 h-6 text-teal-400" /> Safar.
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
              We make your travel dreams come true. Best destinations, best prices, best memories. Start your journey today.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-teal-50">Company</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-teal-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-teal-50">Support</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-teal-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Legal</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6 text-teal-50">Contact</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>info@safar.com</li>
              <li>+1 (555) 123-4567</li>
              <li>Cairo, Egypt</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-slate-600 text-sm">
          <p>&copy; 2026 Safar Travel Inc. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-colors cursor-pointer">FB</div>
             <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-colors cursor-pointer">IG</div>
             <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-colors cursor-pointer">TW</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;