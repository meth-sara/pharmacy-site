
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  UploadCloud, 
  Smartphone, 
  ShieldCheck, 
  Truck, 
  Store,
  ChevronRight,
  Clock
} from 'lucide-react';

const HomePage: React.FC = () => {
  const [medicine, setMedicine] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?med=${encodeURIComponent(medicine)}&loc=${encodeURIComponent(location)}`);
  };

  const steps = [
    {
      icon: Search,
      title: 'Search Medicine',
      desc: 'Enter the name of the medicine you are looking for.'
    },
    {
      icon: Store,
      title: 'Choose Pharmacy',
      desc: 'Compare prices and availability at nearby pharmacies.'
    },
    {
      icon: Truck,
      title: 'Order or Visit',
      desc: 'Get it delivered to your home or pick it up in person.'
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-emerald-900 overflow-hidden py-24 sm:py-32">
        {/* Abstract background elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight heading-font">
            Finding Your Medicine <br /> 
            <span className="text-emerald-400">Has Never Been Easier.</span>
          </h1>
          <p className="text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Real-time stock updates, price comparisons, and prescription uploads – all in one place.
          </p>

          <form 
            onSubmit={handleSearch}
            className="bg-white p-2 rounded-2xl md:rounded-full shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-2"
          >
            <div className="flex-1 w-full flex items-center px-4 gap-3 border-b md:border-b-0 md:border-r border-slate-100 py-3 md:py-0">
              <Search className="text-emerald-500 h-5 w-5" />
              <input 
                type="text" 
                placeholder="Search Medicine (e.g., Paracetamol)" 
                className="w-full focus:outline-none text-slate-800 font-medium"
                value={medicine}
                onChange={(e) => setMedicine(e.target.value)}
                required
              />
            </div>
            <div className="flex-1 w-full flex items-center px-4 gap-3 py-3 md:py-0">
              <MapPin className="text-emerald-500 h-5 w-5" />
              <input 
                type="text" 
                placeholder="City or Location" 
                className="w-full focus:outline-none text-slate-800 font-medium"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <button 
              type="submit"
              className="w-full md:w-auto bg-emerald-600 text-white px-8 py-4 rounded-xl md:rounded-full font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 group shadow-lg"
            >
              Search Now
              <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-emerald-200 text-sm">
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Trusted Pharmacies</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> 24/7 Availability</span>
            <span className="flex items-center gap-2"><Truck className="h-4 w-4" /> Fast Delivery</span>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div 
              onClick={() => navigate('/upload')}
              className="group cursor-pointer bg-emerald-50 border border-emerald-100 p-8 rounded-3xl flex items-center gap-6 transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <div className="bg-emerald-600 p-5 rounded-2xl group-hover:scale-110 transition-transform">
                <UploadCloud className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1 heading-font">Upload Prescription</h3>
                <p className="text-slate-600">Quickly send your prescription to nearby pharmacies for easy ordering.</p>
              </div>
            </div>

            <div 
              onClick={() => navigate('/search')}
              className="group cursor-pointer bg-teal-50 border border-teal-100 p-8 rounded-3xl flex items-center gap-6 transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <div className="bg-teal-600 p-5 rounded-2xl group-hover:scale-110 transition-transform">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1 heading-font">Find Nearby</h3>
                <p className="text-slate-600">Locate pharmacies closest to your current location with live stock data.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 heading-font">Simple and Convenient</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-16">
            We bridge the gap between patients and pharmacies, ensuring you always have access to the medicine you need.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className="relative group">
                <div className="bg-white w-20 h-20 rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-600 transition-colors">
                  <step.icon className="h-10 w-10 text-emerald-600 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h4>
                <p className="text-slate-600 px-4">{step.desc}</p>
                {idx < 2 && (
                  <div className="hidden lg:block absolute top-10 -right-6 w-12 h-0.5 bg-slate-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Promo */}
      <section className="py-24 bg-emerald-950 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 text-left">
              <span className="bg-emerald-800 text-emerald-300 px-4 py-1 rounded-full text-sm font-bold tracking-wider mb-6 inline-block">COMING SOON</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 heading-font">Manage your health on the go.</h2>
              <p className="text-emerald-100 text-lg mb-10 opacity-80 leading-relaxed">
                Download the MedFinder app to get prescription refill alerts, medication reminders, and direct chat with pharmacists.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-emerald-50 transition-colors shadow-xl">
                  <Smartphone className="h-6 w-6" />
                  App Store
                </button>
                <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-emerald-50 transition-colors shadow-xl">
                  <Smartphone className="h-6 w-6" />
                  Google Play
                </button>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="bg-emerald-800 rounded-3xl p-4 shadow-2xl rotate-3">
                <img 
                  src="https://picsum.photos/seed/phone/600/1200" 
                  alt="App Preview" 
                  className="rounded-2xl h-[500px] w-full object-cover grayscale-[20%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
