import React, { useState, useEffect, useRef } from 'react';
import { SERVICES_CATALOG } from '../data/services';
import { ServiceItem } from '../types';
import { Wrench, CheckCircle, Clock, Shield, Search, Sparkles, ChevronRight, Filter, AlertCircle, Info } from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string, estimatedCost: number) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [peugeotOnly, setPeugeotOnly] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(4); // Initial batch for lazy loading
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const loaderRef = useRef<HTMLDivElement>(null);

  const categories = ['All', 'Diagnostic', 'Engine', 'Routine', 'European Spec', 'Brakes', 'Electrical', 'Emergency'];

  // Filter services based on category, search, and peugeot toggle
  const filteredServices = SERVICES_CATALOG.filter(service => {
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.includes.some(inc => inc.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesPeugeot = !peugeotOnly || service.peugeotSpecial;

    return matchesCategory && matchesSearch && matchesPeugeot;
  });

  // Services to display based on lazy-loaded visibleCount
  const displayedServices = filteredServices.slice(0, visibleCount);
  const hasMore = visibleCount < filteredServices.length;

  // Infinite Scroll / Intersection Observer for Lazy Loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
          loadMore();
        }
      },
      { threshold: 0.2 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoadingMore, visibleCount, filteredServices]);

  const loadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + 3);
      setIsLoadingMore(false);
    }, 400); // Simulate smooth lazy chunk loading
  };

  return (
    <section id="services" className="py-16 bg-neutral-900 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" />
            Full Auto Maintenance Catalogue
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Expert Auto Services & Diagnostics
          </h2>
          <p className="text-sm sm:text-base text-neutral-400">
            From specialized Peugeot DPF / ECU diagnostics to routine synthetic oil changes and emergency road recovery along Thika Road.
          </p>
        </div>

        {/* Search, Filter Bar & Peugeot Special Toggle */}
        <div className="clay-card p-4 mb-8 space-y-4 shadow-lg">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(4); // Reset lazy load count on search
                }}
                placeholder="Search services (e.g. Brake, DPF, Oil, Scan)..."
                className="clay-input w-full pl-10 pr-4 py-2.5 text-xs placeholder-neutral-500"
              />
            </div>

            {/* Peugeot / European Filter Toggle */}
            <button
              onClick={() => {
                setPeugeotOnly(!peugeotOnly);
                setVisibleCount(4);
              }}
              className={`clay-btn-secondary flex items-center gap-2 px-4 py-2 text-xs font-bold ${
                peugeotOnly ? '!bg-amber-500 !text-neutral-950 font-black' : '!text-amber-400'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              {peugeotOnly ? 'Showing Peugeot & European Specials Only' : 'Filter Peugeot & European Specials'}
            </button>
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-neutral-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(4); // Reset pagination batch
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-neutral-950 shadow'
                    : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800 hover:text-white border border-neutral-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Service Cards Grid (Lazy Loaded Batches) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedServices.map((service) => (
            <div
              key={service.id}
              className="clay-card clay-card-hover overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Image & Badges */}
                <div className="relative h-48 overflow-hidden bg-neutral-900">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 rounded-md bg-neutral-900/90 text-amber-400 text-[10px] font-bold border border-amber-500/30 backdrop-blur-md">
                      {service.category}
                    </span>
                    {service.peugeotSpecial && (
                      <span className="px-2.5 py-1 rounded-md bg-blue-950/90 text-blue-300 text-[10px] font-bold border border-blue-500/40 backdrop-blur-md">
                        🦁 Peugeot Specialist
                      </span>
                    )}
                  </div>

                  {service.popular && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-amber-500 text-neutral-950 text-[10px] font-extrabold shadow-md">
                      Popular Choice
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                    {service.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">
                    {service.shortDesc}
                  </p>

                  {/* Key Info row */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-neutral-800/80">
                    <div className="flex items-center gap-1.5 text-neutral-300">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>{service.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-neutral-300">
                      <Shield className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{service.warranty}</span>
                    </div>
                  </div>

                  {/* Highlights checklist */}
                  <ul className="space-y-1 pt-1">
                    {service.includes.slice(0, 2).map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                        <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Price & Action Footer */}
              <div className="p-5 pt-0 border-t border-neutral-800/50 mt-4 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] uppercase font-bold text-neutral-400">Est. Price Range</p>
                  <p className="text-base font-extrabold text-amber-400">
                    KSh {service.priceMinKsh.toLocaleString()} - {service.priceMaxKsh.toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveModalService(service)}
                    className="p-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 transition-colors"
                    title="View Full Details"
                  >
                    <Info className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onSelectServiceForBooking(service.title, Math.round((service.priceMinKsh + service.priceMaxKsh) / 2))}
                    className="clay-btn-primary px-3.5 py-2 text-xs flex items-center gap-1"
                  >
                    Book
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Empty state if search returns nothing */}
        {filteredServices.length === 0 && (
          <div className="text-center py-12 bg-neutral-950 rounded-2xl border border-neutral-800 space-y-3">
            <AlertCircle className="w-10 h-10 text-amber-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">No services found for "{searchQuery}"</h3>
            <p className="text-xs text-neutral-400 max-w-md mx-auto">
              We offer all custom mechanical and electrical repairs for cars in Nairobi. Please call our master technician directly at 0703 906608.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setPeugeotOnly(false);
              }}
              className="px-4 py-2 rounded-xl bg-neutral-800 text-amber-400 text-xs font-bold hover:bg-neutral-700"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Lazy Loading Trigger & Skeleton Indicator */}
        <div ref={loaderRef} className="py-8 text-center">
          {isLoadingMore && (
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-neutral-950 border border-neutral-800 text-amber-400 text-xs font-medium animate-pulse">
              <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
              Lazy loading additional services...
            </div>
          )}

          {hasMore && !isLoadingMore && (
            <button
              id="load-more-services-btn"
              onClick={loadMore}
              className="px-6 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-amber-400 border border-neutral-700 text-xs font-bold transition-all shadow-md"
            >
              Load More Services ({filteredServices.length - visibleCount} remaining)
            </button>
          )}

          {!hasMore && filteredServices.length > 0 && (
            <p className="text-xs text-neutral-500 font-medium">
              ✓ Showing all {filteredServices.length} specialized service packages for French Lion Garage
            </p>
          )}
        </div>

      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 text-white relative shadow-2xl animate-in fade-in zoom-in duration-200">
            
            <button
              onClick={() => setActiveModalService(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors"
            >
              ✕
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">
                  {activeModalService.category} Package
                </span>
                <h3 className="text-xl font-black text-white">{activeModalService.title}</h3>
              </div>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed">
              {activeModalService.fullDesc}
            </p>

            <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-3">
              <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Service Includes:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeModalService.includes.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-neutral-200">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800">
                <p className="text-neutral-500 font-medium">Estimated Time</p>
                <p className="font-bold text-white mt-1">{activeModalService.duration}</p>
              </div>
              <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800">
                <p className="text-neutral-500 font-medium">Warranty</p>
                <p className="font-bold text-emerald-400 mt-1">{activeModalService.warranty}</p>
              </div>
              <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800 col-span-2 sm:col-span-1">
                <p className="text-neutral-500 font-medium">Est. Price</p>
                <p className="font-bold text-amber-400 mt-1">
                  KSh {activeModalService.priceMinKsh.toLocaleString()} - {activeModalService.priceMaxKsh.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  const service = activeModalService;
                  setActiveModalService(null);
                  onSelectServiceForBooking(service.title, Math.round((service.priceMinKsh + service.priceMaxKsh) / 2));
                }}
                className="flex-1 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-extrabold text-xs shadow-lg transition-all"
              >
                Book This Service Now
              </button>
              <a
                href={`https://wa.me/254703906608?text=Hello%20French%20Lion%20Garage%2C%20I%20have%20a%20question%20about%20${encodeURIComponent(activeModalService.title)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 text-xs font-bold transition-colors"
              >
                Ask via WhatsApp
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
