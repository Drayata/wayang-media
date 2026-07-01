"use client";

import { ArrowUp } from "lucide-react";

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background pt-20 pb-10 border-t border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#" className="inline-block text-2xl font-heading font-bold tracking-wider text-text-primary mb-6">
              WAYANG<span className="text-gold">MEDIA</span>
            </a>
            <p className="text-text-secondary text-sm leading-relaxed mb-8 pr-4">
              Production house video premium yang berspesialisasi dalam penceritaan sinematik melalui fotografi, videografi, dan operasi drone mutakhir.
            </p>
            <div className="flex space-x-4">
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-text-secondary hover:text-gold hover:bg-gold/10 transition-colors">
                <InstagramIcon />
              </a>
              <a href="#" aria-label="YouTube" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-text-secondary hover:text-gold hover:bg-gold/10 transition-colors">
                <YoutubeIcon />
              </a>
              <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-text-secondary hover:text-gold hover:bg-gold/10 transition-colors">
                <TwitterIcon />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-text-secondary hover:text-gold hover:bg-gold/10 transition-colors">
                <LinkedinIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold text-text-primary mb-6">Tautan Cepat</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-text-secondary hover:text-gold transition-colors text-sm">Tentang Kami</a></li>
              <li><a href="#portfolio" className="text-text-secondary hover:text-gold transition-colors text-sm">Portofolio Kami</a></li>
              <li><a href="#services" className="text-text-secondary hover:text-gold transition-colors text-sm">Layanan</a></li>
              <li><a href="#testimonials" className="text-text-secondary hover:text-gold transition-colors text-sm">Testimoni Klien</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-bold text-text-primary mb-6">Layanan</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-text-secondary hover:text-gold transition-colors text-sm">Fotografi Komersial</a></li>
              <li><a href="#services" className="text-text-secondary hover:text-gold transition-colors text-sm">Videografi Korporat</a></li>
              <li><a href="#services" className="text-text-secondary hover:text-gold transition-colors text-sm">Pemetaan & Drone</a></li>
              <li><a href="#services" className="text-text-secondary hover:text-gold transition-colors text-sm">Dokumentasi Acara</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-heading font-bold text-text-primary mb-6">Berlangganan Info</h4>
            <p className="text-text-secondary text-sm mb-4">Berlangganan untuk mendapatkan pembaruan terbaru tentang proyek dan tips produksi kami.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Alamat email" 
                required
                className="w-full bg-surface border border-border border-r-0 rounded-l-sm px-4 py-2 text-sm text-text-primary focus:outline-none focus:border-gold focus:ring-0"
              />
              <button 
                type="submit" 
                className="bg-gold hover:bg-gold-light text-background font-bold px-4 rounded-r-sm transition-colors"
                aria-label="Berlangganan"
              >
                Daftar
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center">
          <p className="text-text-muted text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Wayang Media. Hak Cipta Dilindungi.
          </p>
          <div className="flex items-center space-x-6 text-sm text-text-muted">
            <a href="#" className="hover:text-text-secondary transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-text-secondary transition-colors">Syarat Ketentuan</a>
            
            <button 
              onClick={scrollToTop}
              className="ml-4 flex items-center justify-center w-8 h-8 rounded-full bg-surface hover:bg-gold/20 hover:text-gold transition-colors group"
              aria-label="Kembali ke atas"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
