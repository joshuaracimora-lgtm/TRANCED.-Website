import React, { useState } from 'react';
import { Search, Filter, Info } from 'lucide-react';
import type { Equipment } from '../types';

const INITIAL_EQUIPMENT: Equipment[] = [
  {
    id: 'xdj-xz',
    name: 'Pioneer XDJ-XZ',
    category: 'Audio',
    description:
      'The definitive all-in-one DJ system. Features the layout of the NXS2 club standard setup, 4 channels, and high-performance jog wheels.',
    specs: [
      'Qty: 1 Unit',
      'Club Standard NXS2 Layout',
      '16 Performance Pads',
      '3 USB Inputs',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb1?q=80&w=800&auto=format&fit=crop&grayscale=true',
  },
  {
    id: 'ev-zlx',
    name: 'EV ZLX BT Speakers',
    category: 'Audio',
    description:
      'High-efficiency 12" powered speakers with integrated Bluetooth. Renowned for crisp high-end and punchy low-end response.',
    specs: [
      'Qty: 2 Speakers',
      '12" High-Output Driver',
      'DSP Control',
      'Bluetooth Enabled',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1545453338-ed89ce16af81?q=80&w=800&auto=format&fit=crop&grayscale=true',
  },
  {
    id: 'harbinger-v3412',
    name: 'Harbinger V3412 BT',
    category: 'Audio',
    description:
      'Powerful 12-inch loudspeakers with high-headroom Class-D amplification and Smart Stereo pairing capability.',
    specs: [
      'Qty: 2 Speakers',
      '2000W Peak Power',
      '5-Band EQ',
      'Versatile Floor Monitor Use',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1583244482325-274a10ecda23?q=80&w=800&auto=format&fit=crop&grayscale=true',
  },
  {
    id: 'shehds-180w',
    name: 'SHEHDS 180W Moving Heads',
    category: 'Lighting',
    description:
      'Professional spot moving head fixtures with a high-power 180W LED source. Delivers sharp gobos and brilliant color washes.',
    specs: [
      'Qty: 2 Fixtures',
      'Motorized Focus',
      '8 Colors + White',
      'Rotating Gobo Wheel',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop&grayscale=true',
  },
  {
    id: 'shehds-laser',
    name: 'SHEHDS 3W RGB Laser',
    category: 'Lighting',
    description:
      'A powerful 3-watt RGB laser system capable of rendering intense atmospheric beams and complex geometric animations.',
    specs: [
      'Qty: 2 Units',
      '3000mW Total Power',
      'ILDA PC Control',
      'High-Speed Scanner',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=800&auto=format&fit=crop&grayscale=true',
  },
  {
    id: 'basic-rgb',
    name: 'Basic RGB Uplights',
    category: 'Lighting',
    description:
      'Compact and reliable LED wash lights. Perfect for room highlighting, stage washing, and ambient atmosphere.',
    specs: [
      'RGB Color Mixing',
      'DMX & Standalone',
      'Flicker-Free Operation',
      'Mounting Bracket',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop&grayscale=true',
  },
  {
    id: 'prox-truss',
    name: '8ft ProX Trusses',
    category: 'Staging',
    description:
      'Professional F34 square trussing sections. Engineered for maximum weight capacity and structural integrity.',
    specs: [
      'Qty: 2 Sections',
      '8ft / 2.5m Height',
      'Global Standard F34',
      'Aluminum Alloy',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop&grayscale=true',
  },
  {
    id: 'rockville-table',
    name: 'Rockville RTBL4 Table',
    category: 'Staging',
    description:
      'Heavy-duty 4-foot DJ table designed for stability and professional presentation in any environment.',
    specs: [
      'Qty: 1 Table',
      'Steel Construction',
      'Foldable Portability',
      'Wire Management Ports',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1514525253361-b83f859b73c0?q=80&w=800&auto=format&fit=crop&grayscale=true',
  },
];

const Rentals: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Lighting', 'Audio', 'Staging'];

  const filteredItems = INITIAL_EQUIPMENT.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === 'All' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 pt-48 pb-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24">
        <div className="space-y-0">
          <span className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase mb-6 block">
            INVENTORY_GATEWAY
          </span>
          <h1 className="text-6xl md:text-[5.5rem] font-black tracking-tighter uppercase leading-[0.85] mb-5 text-white">
            THE ROSTER.
          </h1>
          <p className="text-lg text-zinc-400 max-w-xl font-light leading-relaxed">
            High-specification technical assets curated for elite performance.
            Deployment-ready and meticulously maintained.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-white transition-colors" />
            <input
              type="text"
              placeholder="SEARCH ASSETS"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-zinc-950 border border-white/10 px-12 py-5 text-[10px] font-black tracking-[0.2em] w-full sm:w-72 focus:outline-none focus:border-white transition-all uppercase"
            />
          </div>
          <div className="flex items-center space-x-3 bg-zinc-950 border border-white/10 px-6 py-5">
            <Filter className="w-4 h-4 text-zinc-600" />
            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="bg-transparent text-[10px] font-black tracking-[0.2em] focus:outline-none cursor-pointer uppercase"
            >
              {categories.map((c) => (
                <option key={c} value={c} className="bg-black">
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="border border-white/5 bg-zinc-950/50 flex flex-col group hover:border-white/10 transition-all p-2"
          >
            <div className="aspect-[16/9] relative overflow-hidden bg-zinc-900 grayscale group-hover:grayscale-0 transition-all duration-700">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute top-6 left-6 bg-black border border-white/10 px-3 py-1 text-[9px] font-black tracking-widest uppercase">
                {item.category}
              </div>
            </div>
            <div className="p-10 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-black tracking-tight uppercase">
                  {item.name}
                </h3>
                <div className="text-right">
                  <div className="text-[9px] text-zinc-600 font-black tracking-widest mb-1 uppercase">
                    Price Status
                  </div>
                  <div className="text-xl font-black tracking-tighter uppercase text-zinc-400">
                    INQUIRE
                  </div>
                </div>
              </div>
              <p className="text-zinc-500 text-sm font-light mb-8 line-clamp-2 leading-relaxed min-h-[40px]">
                {item.description}
              </p>
              <div className="grid grid-cols-2 gap-4 mb-10 flex-1">
                {item.specs.map((spec, i) => (
                  <div
                    key={i}
                    className="flex items-center space-x-2 text-[10px] text-zinc-400 font-mono border-l border-white/10 pl-3"
                  >
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-5 border border-white/10 text-[10px] font-black tracking-[0.3em] hover:bg-white hover:text-black transition-all uppercase">
                Request Quote
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="py-32 text-center border border-dashed border-white/5 bg-zinc-950/20">
          <Info className="w-16 h-16 text-zinc-800 mx-auto mb-6" />
          <h3 className="text-2xl font-black mb-2 uppercase">
            Zero Records Match
          </h3>
          <p className="text-zinc-600 text-sm font-light">
            Refine search criteria to locate specific deployment assets.
          </p>
        </div>
      )}
    </div>
  );
};

export default Rentals;
