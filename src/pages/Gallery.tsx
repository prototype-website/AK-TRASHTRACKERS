import React, { useState, useEffect } from 'react';
import { initialGallery } from '../data/mockData';
import { GalleryItem } from '../types';
import CTABanner from '../components/CTABanner';
import { X } from 'lucide-react';

const categories = ['All', 'Residential', 'Commercial', 'Cleanout', 'Construction', 'Yard'];

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>(initialGallery);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetch('/api/gallery')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length) {
          setItems(data);
        }
      })
      .catch(() => {});
  }, []);

  const filteredItems =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="pt-28">
      {/* Header */}
      <section className="bg-black py-16 md:py-24 border-b border-white/10 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3 font-mono">
            Proof of work
          </p>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl tracking-[0.06em] text-white max-w-3xl leading-[0.95]">
            RECENT HAULS & TRANSFORMATIONS.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed">
            Real jobs across Houston, Katy, Sugar Land, and The Woodlands. From single-item pickups to massive multi-truck cleanouts.
          </p>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.2em] transition border ${
                  selectedCategory === cat
                    ? 'bg-white text-black border-white font-medium'
                    : 'bg-transparent text-white/70 border-white/20 hover:border-white/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-[#0b0b0b] py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className="group border border-white/10 bg-black overflow-hidden cursor-pointer relative"
            >
              <div className="img-zoom h-72 sm:h-80">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80';
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex items-center justify-between border-t border-white/10">
                <h3 className="font-display text-lg tracking-wide text-white group-hover:text-yellow-400 transition">
                  {item.title}
                </h3>
                <span className="text-[10px] uppercase tracking-[0.2em] border border-white/20 px-2.5 py-1 text-white/60">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full border border-white/20 bg-black p-4"
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 z-10 text-white bg-black/80 border border-white/30 p-2 rounded hover:bg-white hover:text-black transition"
            >
              <X size={20} />
            </button>
            <img
              src={activeImage.image}
              alt={activeImage.title}
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80';
              }}
              className="w-full max-h-[75vh] object-contain"
            />
            <div className="mt-4 flex items-center justify-between px-2">
              <div className="font-display text-xl text-white tracking-wider">
                {activeImage.title}
              </div>
              <span className="text-xs uppercase tracking-widest text-white/50 border border-white/20 px-3 py-1">
                {activeImage.category}
              </span>
            </div>
          </div>
        </div>
      )}

      <CTABanner />
    </div>
  );
}
