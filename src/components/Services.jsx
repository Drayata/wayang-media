"use client";

import { useInView } from "../hooks/useInView";
import { Camera, Film, Plane } from "lucide-react";

export default function Services() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  const services = [
    {
      icon: <Camera className="w-10 h-10 text-gold mb-6 group-hover:scale-110 transition-transform duration-500" />,
      title: "Fotografi Profesional",
      description: "Fotografi komersial, korporat, dan acara premium dengan perhatian mendetail terhadap pencahayaan, komposisi, dan detail.",
      features: [
        "Fotografi Komersial & Produk",
        "Headshot Korporat & Event",
        "Arsitektur & Real Estat",
        "Editorial & Fashion"
      ]
    },
    {
      icon: <Film className="w-10 h-10 text-gold mb-6 group-hover:scale-110 transition-transform duration-500" />,
      title: "Videografi Premium",
      description: "Film sinematik, iklan yang memukau, dan dokumenter yang direkam menggunakan kamera sinema berstandar industri.",
      features: [
        "Iklan & Company Profile",
        "Produksi Film Dokumenter",
        "Video Highlight Event",
        "Video Musik"
      ]
    },
    {
      icon: <Plane className="w-10 h-10 text-gold mb-6 group-hover:scale-110 transition-transform duration-500" />,
      title: "Sinematik Drone & Udara",
      description: "Sinematografi udara yang menakjubkan dan operasi drone FPV yang mendorong batas perspektif visual.",
      features: [
        "Lanskap Sinematik Udara",
        "FPV Action Tracking",
        "Pemetaan & Survei Udara",
        "Video Tur Real Estat"
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-blue/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center mb-4">
            <div className="section-divider mr-4" />
            <span className="text-gold font-bold tracking-widest uppercase text-sm">
              Keahlian Kami
            </span>
            <div className="section-divider ml-4" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-6">
            Layanan <span className="text-gradient-gold">Produksi Komprehensif</span>
          </h2>
          <p className="text-lg text-text-secondary">
            Dari konsep hingga color grading akhir, kami menghadirkan solusi visual menyeluruh yang dirancang untuk mengangkat narasi brand Anda.
          </p>
        </div>

        <div 
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-on-scroll ${isInView ? 'is-visible' : ''}`}
        >
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`glass glass-hover p-10 rounded-sm group transition-all duration-500 hover:-translate-y-2 stagger-${index + 1}`}
            >
              {service.icon}
              <h3 className="text-2xl font-heading font-bold text-text-primary mb-4">
                {service.title}
              </h3>
              <p className="text-text-secondary mb-8 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-3">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center text-sm font-medium text-text-primary/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold mr-3 group-hover:shadow-[0_0_8px_rgba(212,168,83,0.8)] transition-shadow" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
