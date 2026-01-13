
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Filter, 
  Map as MapIcon, 
  List, 
  Star, 
  MapPin, 
  CheckCircle, 
  XCircle, 
  Truck, 
  ChevronRight,
  Search
} from 'lucide-react';
import { PHARMACIES, MEDICINES } from '../mockData';
import { Pharmacy, SearchFilters } from '../types';

const SearchResultsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [filters, setFilters] = useState<SearchFilters>({
    distance: 10,
    openNow: false,
    delivery: false
  });

  const medQuery = searchParams.get('med') || '';
  const matchedMed = MEDICINES.find(m => m.name.toLowerCase().includes(medQuery.toLowerCase())) || MEDICINES[0];

  const filteredPharmacies = PHARMACIES.filter(p => {
    if (filters.openNow && !p.isOpen) return false;
    if (filters.delivery && !p.deliveryAvailable) return false;
    if (p.distance > filters.distance) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Search Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 heading-font">
              {medQuery ? `Search for "${medQuery}"` : 'Nearby Pharmacies'}
            </h1>
            <p className="text-slate-500 mt-1">Found {filteredPharmacies.length} pharmacies matching your criteria</p>
          </div>

          <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200">
            <button 
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all ${viewMode === 'list' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <List className="h-4 w-4" />
              List
            </button>
            <button 
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all ${viewMode === 'map' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <MapIcon className="h-4 w-4" />
              Map
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-72 space-y-8 flex-shrink-0">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-6 text-slate-900 font-bold border-b border-slate-100 pb-4">
                <Filter className="h-5 w-5 text-emerald-600" />
                Filters
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Distance (km)</label>
                  <input 
                    type="range" 
                    min="1" 
                    max="20" 
                    value={filters.distance}
                    onChange={(e) => setFilters({...filters, distance: parseInt(e.target.value)})}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-2">
                    <span>1km</span>
                    <span className="font-bold text-emerald-600">{filters.distance}km</span>
                    <span>20km</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-slate-700 group-hover:text-emerald-600 transition-colors">Open Now</span>
                    <input 
                      type="checkbox" 
                      checked={filters.openNow}
                      onChange={() => setFilters({...filters, openNow: !filters.openNow})}
                      className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                  </label>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm font-medium text-slate-700 group-hover:text-emerald-600 transition-colors">Delivery Available</span>
                    <input 
                      type="checkbox" 
                      checked={filters.delivery}
                      onChange={() => setFilters({...filters, delivery: !filters.delivery})}
                      className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                  </label>
                </div>
              </div>
              
              <button 
                onClick={() => setFilters({ distance: 10, openNow: false, delivery: false })}
                className="w-full mt-8 text-sm font-semibold text-emerald-600 hover:text-emerald-700 underline"
              >
                Reset All Filters
              </button>
            </div>

            {/* Support Widget */}
            <div className="bg-emerald-900 text-emerald-100 p-6 rounded-3xl shadow-sm border border-emerald-800">
              <h4 className="font-bold text-white mb-2 heading-font">Need Help?</h4>
              <p className="text-sm opacity-80 mb-4">Chat with our online medical assistant for help finding the right medicine.</p>
              <button className="w-full bg-emerald-600 text-white py-2 rounded-xl font-bold hover:bg-emerald-500 transition-colors">
                Start Chat
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {viewMode === 'list' ? (
              <div className="grid grid-cols-1 gap-6">
                {filteredPharmacies.length > 0 ? (
                  filteredPharmacies.map((pharmacy) => {
                    const stockInfo = pharmacy.medicines.find(m => m.medicineId === matchedMed.id);
                    return (
                      <div key={pharmacy.id} className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-6 hover:shadow-md transition-shadow group">
                        <div className="w-full sm:w-48 h-48 sm:h-auto rounded-2xl overflow-hidden flex-shrink-0 relative">
                          <img src={pharmacy.image} alt={pharmacy.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-slate-900 shadow-sm">
                            <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                            {pharmacy.rating}
                          </div>
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="text-xl font-bold text-slate-900 heading-font">{pharmacy.name}</h3>
                              <div className="text-right">
                                <span className="text-2xl font-bold text-emerald-600">LKR {stockInfo?.price.toFixed(2)}</span>
                                <p className="text-xs text-slate-400">approx. price</p>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-y-2 gap-x-4 mb-4 text-sm text-slate-500">
                              <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-emerald-600" /> {pharmacy.distance} km away</span>
                              <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-slate-300" /> {pharmacy.address}</span>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {stockInfo?.inStock ? (
                                <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                  <CheckCircle className="h-3 w-3" /> In Stock
                                </span>
                              ) : (
                                <span className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                  <XCircle className="h-3 w-3" /> Out of Stock
                                </span>
                              )}
                              {pharmacy.deliveryAvailable && (
                                <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                  <Truck className="h-3 w-3" /> Delivery
                                </span>
                              )}
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${pharmacy.isOpen ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                                {pharmacy.isOpen ? 'Open Now' : 'Closed'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between border-t border-slate-50 pt-4">
                            <span className="text-sm font-medium text-slate-500 italic">
                              Updated 2 hours ago
                            </span>
                            <Link 
                              to={`/pharmacy/${pharmacy.id}`} 
                              className="bg-slate-100 text-slate-900 px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-600 hover:text-white transition-all flex items-center gap-2 group/btn shadow-sm"
                            >
                              View Details
                              <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="bg-white rounded-3xl p-12 text-center border border-slate-100">
                    <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Search className="h-10 w-10 text-slate-400" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 heading-font">No Results Found</h3>
                    <p className="text-slate-500 mb-8 max-w-sm mx-auto">Try adjusting your filters or searching for a different medicine or location.</p>
                    <button 
                      onClick={() => setFilters({ distance: 10, openNow: false, delivery: false })}
                      className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700"
                    >
                      Clear All Filters
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-3xl h-[600px] shadow-sm border border-slate-100 overflow-hidden relative">
                {/* Placeholder for Map */}
                <img 
                  src="https://picsum.photos/seed/map/1200/800" 
                  alt="Static Map Placeholder" 
                  className="w-full h-full object-cover opacity-60 grayscale-[40%]" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none"></div>
                
                {/* Map Markers (Visual Simulation) */}
                {filteredPharmacies.map((p, idx) => (
                  <div 
                    key={p.id}
                    className="absolute"
                    style={{ 
                      top: `${20 + (idx * 15)}%`, 
                      left: `${30 + (idx * 20)}%` 
                    }}
                  >
                    <div className="group relative">
                      <div className="bg-emerald-600 p-2 rounded-full text-white shadow-lg cursor-pointer hover:scale-125 transition-transform">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white p-3 rounded-xl shadow-xl border border-slate-100 w-40 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <p className="font-bold text-xs mb-1">{p.name}</p>
                        <p className="text-[10px] text-slate-500">{p.distance} km away</p>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-2xl border border-white/50 text-center">
                  <p className="font-bold text-slate-900 text-sm">Interactive Map View</p>
                  <p className="text-xs text-slate-500">Showing {filteredPharmacies.length} pharmacies near you</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResultsPage;
