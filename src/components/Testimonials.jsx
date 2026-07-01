"use client";

import { useState, useEffect } from "react";
import { useInView } from "../hooks/useInView";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote: "Wayang Media mewujudkan visi brand kami menjadi karya sinematik yang luar biasa. Operasi drone dan perhatian mereka pada detail pencahayaan tidak ada tandingannya di industri ini. Hasil akhir komersial melebihi semua harapan kami.",
      author: "Sarah Jenkins",
      title: "CMO, Aurora Cosmetics",
      rating: 5,
    },
    {
      quote: "Profesional, kreatif, dan brilian secara teknis. Mereka menangani summit korporat multi-hari kami dengan mudah, memberikan video highlight yang dengan sempurna menangkap energi dan skala acara tersebut.",
      author: "Michael Chang",
      title: "Direktur Acara, TechFlow Inc.",
      rating: 5,
    },
    {
      quote: "Sinematografi udara yang disediakan oleh tim Wayang memberikan portofolio real estat kami keunggulan premium. Kemampuan mereka menceritakan sebuah kisah melalui arsitektur dan lanskap benar-benar fenomenal.",
      author: "David Alamsyah",
      title: "Arsitek Utama, Zenith Developments",
      rating: 5,
    },
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((current) => (current === 0 ? testimonials.length - 1 : current - 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div ref={ref} className={`animate-on-scroll ${isInView ? "is-visible" : ""}`}>
          
          <div className="flex flex-col items-center text-center mb-16 stagger-1">
            <div className="flex items-center mb-4">
              <div className="section-divider mr-4" />
              <span className="text-gold font-bold tracking-widest uppercase text-sm">
                Cerita Klien
              </span>
              <div className="section-divider ml-4" />
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary">
              Apa Kata <span className="text-gradient-gold">Klien Kami</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto relative stagger-2">
            {/* Large background quote icon */}
            <Quote className="absolute -top-10 -left-6 md:-left-12 w-32 h-32 text-surface-hover opacity-50 z-0 pointer-events-none" />

            <div className="relative z-10 glass p-8 md:p-12 rounded-sm border-t-4 border-t-gold">
              <div className="relative min-h-[250px] md:min-h-[160px]">
                {testimonials.map((test, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                      index === activeIndex
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 translate-y-8 pointer-events-none"
                    }`}
                  >
                    <div className="flex mb-6">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-gold fill-gold mr-1" />
                      ))}
                    </div>
                    
                    <p className="text-xl md:text-2xl text-text-primary font-heading font-medium leading-relaxed mb-8 italic">
                      "{test.quote}"
                    </p>
                    
                    <div>
                      <p className="font-bold text-lg text-text-primary">{test.author}</p>
                      <p className="text-text-secondary text-sm">{test.title}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveIndex(index)}
                      className={`h-2 transition-all duration-300 rounded-full ${
                        index === activeIndex ? "w-8 bg-gold" : "w-2 bg-border-light hover:bg-text-muted"
                      }`}
                      aria-label={`Lihat testimoni ${index + 1}`}
                    />
                  ))}
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={prevTestimonial}
                    className="p-2 rounded-sm bg-surface border border-border hover:border-gold hover:text-gold transition-colors"
                    aria-label="Testimoni sebelumnya"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-2 rounded-sm bg-surface border border-border hover:border-gold hover:text-gold transition-colors"
                    aria-label="Testimoni selanjutnya"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
