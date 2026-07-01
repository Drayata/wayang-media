"use client";

import { useInView } from "../hooks/useInView";
import Image from "next/image";

export default function About() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const stats = [
    { label: "Proyek Selesai", value: "500+" },
    { label: "Tahun Pengalaman", value: "10+" },
    { label: "Klien Puas", value: "300+" },
    { label: "Penghargaan Industri", value: "15" },
  ];

  return (
    <section id="about" className="py-24 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center animate-on-scroll ${
            isInView ? "is-visible" : ""
          }`}
        >
          {/* Image Column */}
          <div className="relative aspect-[4/5] md:aspect-square w-full rounded-sm overflow-hidden group stagger-1">
            <Image
              src="https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=2071&auto=format&fit=crop"
              alt="Di balik layar proses produksi Wayang Media"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Cinematic overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            <div className="absolute inset-0 border border-white/10 rounded-sm" />
            
            {/* Overlay badge */}
            <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-sm border-l-4 border-l-gold stagger-2">
              <p className="text-xl font-heading font-bold text-text-primary mb-1">
                Pencerita Visual
              </p>
              <p className="text-text-secondary text-sm">
                Berbasis di Indonesia, melayani secara global.
              </p>
            </div>
          </div>

          {/* Text Column */}
          <div className="stagger-3">
            <div className="flex items-center mb-4">
              <div className="section-divider mr-4" />
              <span className="text-gold font-bold tracking-widest uppercase text-sm">
                Tentang Wayang Media
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary leading-tight mb-8">
              Memadukan Seni Bercerita Tradisional dengan <span className="text-gradient-gold">Teknologi Visual Modern</span>
            </h2>
            
            <div className="space-y-6 text-lg text-text-secondary mb-12">
              <p>
                Nama "Wayang" mengadaptasi warisan penceritaan bayangan tradisional Nusantara yang kaya—salah satu bentuk narasi visual tertua di dunia. Di Wayang Media, kami membawa warisan ini ke era digital.
              </p>
              <p>
                Kami tidak hanya merekam gambar; kami menciptakan pengalaman sinematik yang mendalam. Dengan menggabungkan sistem kamera mutakhir, drone kelas berat, dan proses pasca-produksi yang detail, tim kami menghadirkan kualitas visual premium untuk iklan komersial, event korporat, hingga film dokumenter.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-8 stagger-4">
              {stats.map((stat, index) => (
                <div key={index} className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:bg-gradient-to-b before:from-gold before:to-transparent">
                  <div className="text-4xl font-heading font-bold text-text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-text-muted tracking-wide uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
