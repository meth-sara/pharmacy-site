
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, 
  MapPin, 
  Clock, 
  Phone, 
  MessageCircle, 
  ShieldCheck, 
  ChevronLeft,
  Info,
  ExternalLink,
  Share2,
  Calendar,
  Package,
  Truck // Added missing Truck icon import
} from 'lucide-react';
import { PHARMACIES, MEDICINES } from '../mockData';

const PharmacyDetailsPage: React.FC = () => {
  const { id } = useParams();
  const pharmacy = PHARMACIES.find(p => p.id === id);

  if (!pharmacy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Pharmacy not found</h2>
          <Link to="/search" className="text-emerald-600 underline">Back to Search</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Header */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link to="/search" className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-emerald-600 mb-6 transition-colors">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Results
          </Link>

          <div className="flex flex-col lg:flex-row gap-10">
            {/* Gallery/Image */}
            <div className="lg:w-2/5 flex-shrink-0">
              <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] group relative">
                <img src={pharmacy.image} alt={pharmacy.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4">
                   <span className={`px-4 py-1.5 rounded-full text-xs font-bold backdrop-blur-md shadow-lg ${pharmacy.isOpen ? 'bg-green-500/90 text-white' : 'bg-slate-500/90 text-white'}`}>
                    {pharmacy.isOpen ? 'OPEN NOW' : 'CLOSED'}
                  </span>
                </div>
                <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg text-slate-900 hover:bg-emerald-600 hover:text-white transition-all">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Main Info */}
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-slate-900 mb-2 heading-font">{pharmacy.name}</h1>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center text-yellow-500 font-bold">
                      <Star className="h-4 w-4 fill-yellow-500 mr-1" />
                      {pharmacy.rating}
                    </div>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500">120+ reviews</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-emerald-600 font-bold">Verified Partner</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <a 
                    href={`tel:${pharmacy.phone}`} 
                    className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                  >
                    <Phone className="h-6 w-6" />
                  </a>
                  <a 
                    href={`https://wa.me/${pharmacy.whatsapp}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-3 bg-teal-50 text-teal-600 rounded-2xl hover:bg-teal-600 hover:text-white transition-all shadow-sm"
                  >
                    <MessageCircle className="h-6 w-6" />
                  </a>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <p className="flex items-center gap-3 text-slate-600">
                  <MapPin className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                  {pharmacy.address}, {pharmacy.city}
                </p>
                <p className="flex items-center gap-3 text-slate-600">
                  <Clock className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                  {pharmacy.hours} (Today)
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <span className="flex items-center gap-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm">
                    <Package className="h-4 w-4 text-emerald-600" />
                    Pickup Ready in 15m
                  </span>
                  <span className="flex items-center gap-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm">
                    <Truck className="h-4 w-4 text-emerald-600" />
                    Express Delivery Available
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <button className="col-span-2 bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg active:scale-95">
                  Order Now
                </button>
                <button className="bg-white border-2 border-slate-200 text-slate-900 py-4 rounded-2xl font-bold hover:border-emerald-600 hover:text-emerald-600 transition-all flex flex-col items-center justify-center gap-1">
                  <Calendar className="h-5 w-5" />
                  <span className="text-xs">Schedule</span>
                </button>
                <button className="bg-white border-2 border-slate-200 text-slate-900 py-4 rounded-2xl font-bold hover:border-emerald-600 hover:text-emerald-600 transition-all flex flex-col items-center justify-center gap-1">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="text-xs">Insurance</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Inventory */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 heading-font">Available Medicines</h2>
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                    <Info className="h-4 w-4" />
                    Live inventory tracking
                  </div>
                  <button className="text-xs font-bold text-emerald-600 hover:underline">View All</button>
                </div>
                <div className="divide-y divide-slate-50">
                  {pharmacy.medicines.map((item) => {
                    const med = MEDICINES.find(m => m.id === item.medicineId);
                    if (!med) return null;
                    return (
                      <div key={item.medicineId} className="p-6 flex items-center justify-between group hover:bg-emerald-50/30 transition-colors">
                        <div>
                          <h4 className="font-bold text-slate-900 mb-1">{med.name}</h4>
                          <p className="text-xs text-slate-500">{med.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-emerald-600 text-lg">LKR {item.price.toFixed(2)}</p>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {item.inStock ? 'IN STOCK' : 'OUT OF STOCK'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 heading-font">Store Location & Reviews</h2>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <div className="aspect-video w-full bg-slate-100 rounded-2xl mb-6 relative overflow-hidden">
                  <img src="https://picsum.photos/seed/location/1000/600" alt="Map Location" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white p-4 rounded-2xl shadow-2xl animate-bounce">
                      <MapPin className="h-8 w-8 text-emerald-600" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center font-bold text-emerald-700">4.8</div>
                    <div>
                      <p className="font-bold text-slate-900">Excellent Service</p>
                      <p className="text-xs text-slate-500">Based on 1,245 reviews</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-1 text-sm font-bold text-emerald-600 hover:underline">
                    Read Reviews <ExternalLink className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6 heading-font">Opening Hours</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between items-center text-slate-900 font-medium">
                  <span>Monday - Friday</span>
                  <span>8:00 AM - 10:00 PM</span>
                </li>
                <li className="flex justify-between items-center text-slate-900 font-medium">
                  <span>Saturday</span>
                  <span>9:00 AM - 10:00 PM</span>
                </li>
                <li className="flex justify-between items-center text-slate-900 font-medium">
                  <span>Sunday</span>
                  <span className="text-emerald-600">10:00 AM - 6:00 PM</span>
                </li>
              </ul>
              <div className="mt-8 p-4 bg-orange-50 rounded-2xl border border-orange-100 flex gap-3">
                <Info className="h-5 w-5 text-orange-500 flex-shrink-0" />
                <p className="text-xs text-orange-700 font-medium leading-relaxed">
                  Hours may vary on public holidays. Please call ahead to confirm availability.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-8 rounded-3xl shadow-xl text-white">
              <h3 className="text-xl font-bold mb-4 heading-font">Partner with Us</h3>
              <p className="text-sm opacity-80 mb-8 leading-relaxed">
                Are you a pharmacy owner? Join our network to reach more customers and manage your stock digitally.
              </p>
              <button className="w-full bg-white text-emerald-900 py-4 rounded-2xl font-bold shadow-lg hover:bg-emerald-50 transition-colors">
                Register Pharmacy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PharmacyDetailsPage;
