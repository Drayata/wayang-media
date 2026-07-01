"use client";

import { useState } from "react";
import { useInView } from "../hooks/useInView";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";

export default function Contact() {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      e.target.reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-surface relative">
      <div className="container mx-auto px-6 md:px-12">
        <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 animate-on-scroll ${isInView ? "is-visible" : ""}`}>
          
          {/* Contact Info Column */}
          <div className="stagger-1">
            <div className="flex items-center mb-4">
              <div className="section-divider mr-4" />
              <span className="text-gold font-bold tracking-widest uppercase text-sm">
                Hubungi Kami
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-6">
              Mari Diskusikan Proyek <span className="text-gradient-gold">Anda Selanjutnya</span>
            </h2>
            
            <p className="text-lg text-text-secondary mb-12 max-w-md">
              Siap untuk mengangkat level visual cerita Anda? Hubungi kami untuk pemesanan, pertanyaan, atau paket produksi khusus.
            </p>

            <div className="space-y-8">
              <div className="flex items-start group">
                <div className="p-4 bg-background rounded-sm border border-border group-hover:border-gold transition-colors mr-6">
                  <Mail className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-1">Email Kami</h4>
                  <a href="mailto:hello@wayangmedia.com" className="text-xl text-text-primary hover:text-gold transition-colors font-medium">
                    hello@wayangmedia.com
                  </a>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="p-4 bg-background rounded-sm border border-border group-hover:border-gold transition-colors mr-6">
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-1">Telepon Kami</h4>
                  <a href="tel:+6281234567890" className="text-xl text-text-primary hover:text-gold transition-colors font-medium">
                    +62 812 3456 7890
                  </a>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="p-4 bg-background rounded-sm border border-border group-hover:border-gold transition-colors mr-6">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-1">Lokasi Studio</h4>
                  <p className="text-xl text-text-primary font-medium">
                    Jl. Cinematic No. 1<br />
                    Jakarta Selatan, 12000
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="stagger-2">
            <div className="glass p-8 md:p-10 rounded-sm border-t-4 border-t-blue">
              <h3 className="text-2xl font-heading font-bold text-text-primary mb-6">Dapatkan Penawaran</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-text-secondary">Nama Lengkap</label>
                    <input 
                      type="text" 
                      id="name" 
                      required 
                      className="w-full bg-background border border-border rounded-sm px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                      placeholder="Budi Santoso"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-text-secondary">Alamat Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      required 
                      className="w-full bg-background border border-border rounded-sm px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                      placeholder="budi@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-medium text-text-secondary">Layanan yang Dibutuhkan</label>
                  <select 
                    id="service" 
                    required
                    defaultValue=""
                    className="w-full bg-background border border-border rounded-sm px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors appearance-none"
                  >
                    <option value="" disabled>Pilih layanan...</option>
                    <option value="photography">Fotografi Profesional</option>
                    <option value="videography">Videografi Premium</option>
                    <option value="drone">Sinematik Drone & Udara</option>
                    <option value="full-package">Paket Produksi Lengkap</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-text-secondary">Detail Proyek</label>
                  <textarea 
                    id="message" 
                    required 
                    rows={4}
                    className="w-full bg-background border border-border rounded-sm px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors resize-none"
                    placeholder="Ceritakan tentang visi, tenggat waktu, dan anggaran proyek Anda..."
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gold hover:bg-gold-light text-background font-bold text-lg rounded-sm transition-all flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Kirim Pesan
                    </>
                  )}
                </button>
                
                {isSubmitted && (
                  <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-sm text-green-400 text-sm text-center animate-[fade-in_0.3s_ease-out]">
                    Terima kasih! Pesan Anda telah kami terima. Kami akan segera menghubungi Anda.
                  </div>
                )}
              </form>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
