
import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Activity, 
  Search, 
  UploadCloud, 
  MapPin, 
  Menu, 
  X, 
  Home, 
  ClipboardList,
  PhoneCall,
  User
} from 'lucide-react';
import HomePage from './pages/HomePage';
import SearchResultsPage from './pages/SearchResultsPage';
import PharmacyDetailsPage from './pages/PharmacyDetailsPage';
import PrescriptionUploadPage from './pages/PrescriptionUploadPage';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Find Pharmacy', path: '/search', icon: Search },
    { name: 'Upload Prescription', path: '/upload', icon: UploadCloud },
  ];

  return (
    <nav className="bg-white border-b border-emerald-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
              <div className="bg-emerald-600 p-2 rounded-lg group-hover:bg-emerald-500 transition-colors">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-emerald-900 heading-font hidden sm:block">MedFinder</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  location.pathname === link.path 
                    ? 'text-emerald-600' 
                    : 'text-slate-600 hover:text-emerald-600'
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.name}
              </Link>
            ))}
            <button className="bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-700 transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95">
              <User className="h-4 w-4" />
              Sign In
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-emerald-600 focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-emerald-50 py-4 px-4 space-y-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 text-base font-medium text-slate-700 hover:text-emerald-600"
            >
              <link.icon className="h-5 w-5" />
              {link.name}
            </Link>
          ))}
          <button className="w-full bg-emerald-600 text-white px-5 py-3 rounded-xl font-semibold flex items-center justify-center gap-2">
            <User className="h-5 w-5" />
            Sign In
          </button>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="h-8 w-8 text-emerald-500" />
            <span className="text-2xl font-bold text-white heading-font">MedFinder</span>
          </div>
          <p className="text-sm leading-relaxed">
            Your trusted partner in health. Find medications across top pharmacies in seconds and get them delivered to your doorstep.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-emerald-400">Home</Link></li>
            <li><Link to="/search" className="hover:text-emerald-400">Find Pharmacy</Link></li>
            <li><Link to="/upload" className="hover:text-emerald-400">Upload Prescription</Link></li>
            <li><Link to="/" className="hover:text-emerald-400">Mobile App</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Support</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-emerald-400">Contact Us</a></li>
            <li><a href="#" className="hover:text-emerald-400">FAQs</a></li>
            <li><a href="#" className="hover:text-emerald-400">Pharmacy Partners</a></li>
            <li><a href="#" className="hover:text-emerald-400">Emergency Services</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Newsletter</h4>
          <p className="text-sm mb-4">Get health tips and pharmacy updates directly.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-slate-800 border-none rounded-l-lg px-4 py-2 w-full focus:ring-1 focus:ring-emerald-500 text-white text-sm"
            />
            <button className="bg-emerald-600 text-white px-4 py-2 rounded-r-lg font-semibold hover:bg-emerald-500 transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>&copy; 2024 MedFinder Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/pharmacy/:id" element={<PharmacyDetailsPage />} />
          <Route path="/upload" element={<PrescriptionUploadPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
