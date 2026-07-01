"use client";

import { useState } from "react";
import Image from "next/image";
import { useInView } from "../hooks/useInView";
import { Play, ArrowRight } from "lucide-react";

export default function Portfolio() {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const projects = [
    {
      title: "Aurora Nocturne",
      category: "Komersial",
      image: "https://images.unsplash.com/photo-1580870059868-fb36eb4407ab?q=80&w=2000&auto=format&fit=crop",
      colSpan: "md:col-span-2",
      rowSpan: "md:row-span-2",
    },
    {
      title: "Dubai Twilight",
      category: "Udara",
      image: "https://images.unsplash.com/photo-1512453979436-5a50ce845e2e?q=80&w=2000&auto=format&fit=crop",
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1",
    },
    {
      title: "Neon Cyber",
      category: "Video Musik",
      image: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?q=80&w=2000&auto=format&fit=crop",
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1",
    },
    {
      title: "Tech Summit 2026",
      category: "Korporat",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2000&auto=format&fit=crop",
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1",
    },
    {
      title: "The Silent Peak",
      category: "Dokumenter",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop",
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1",
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-surface relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center mb-4">
              <div className="section-divider mr-4" />
              <span className="text-gold font-bold tracking-widest uppercase text-sm">
                Karya Terpilih
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary">
              Portofolio <span className="text-gradient-gold">Terbaru Kami</span>
            </h2>
          </div>
          <a
            href="#"
            className="hidden md:flex items-center text-text-secondary hover:text-gold transition-colors font-semibold group mt-8 md:mt-0"
          >
            Lihat Semua Proyek
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div ref={ref} className={`animate-on-scroll ${isInView ? "is-visible" : ""}`}>
          {/* Showreel Video Player */}
          <div className="relative aspect-video w-full rounded-sm overflow-hidden mb-8 group bg-background shadow-2xl stagger-1">
            {!isVideoPlaying ? (
              <>
                <Image
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
                  alt="Wayang Media Showreel 2026"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={() => setIsVideoPlaying(true)}
                    className="w-20 h-20 bg-gold/90 hover:bg-gold rounded-full flex items-center justify-center pl-1 transition-transform hover:scale-110 shadow-[0_0_30px_rgba(212,168,83,0.5)]"
                    aria-label="Putar Showreel"
                  >
                    <Play className="w-8 h-8 text-background fill-current" />
                  </button>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-heading font-bold text-white mb-2 drop-shadow-md">
                    Wayang Media Showreel 2026
                  </h3>
                  <p className="text-white/80 font-medium drop-shadow-md">2 Menit • 4K Sinematik</p>
                </div>
              </>
            ) : (
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/LXb3EKWsInQ?autoplay=1&rel=0" // Costa Rica 4K video as generic showcase
                title="Wayang Media Showreel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-[800px] md:h-[600px] stagger-2">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`relative rounded-sm overflow-hidden group cursor-pointer ${project.colSpan} ${project.rowSpan}`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="inline-block px-3 py-1 bg-gold/20 backdrop-blur-md text-gold text-xs font-bold uppercase tracking-wider mb-3 rounded-sm border border-gold/30">
                    {project.category}
                  </span>
                  <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-1">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
          
          {/* Mobile View All Link */}
          <a
            href="#"
            className="flex md:hidden items-center justify-center text-gold hover:text-gold-light transition-colors font-semibold group mt-10"
          >
            Lihat Semua Proyek
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
