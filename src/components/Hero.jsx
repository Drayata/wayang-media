import { Play, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col justify-center overflow-hidden bg-background">
      {/* Background Video with Fallback */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="object-cover w-full h-full"
          poster="https://images.unsplash.com/photo-1506469717960-433cebe3f181?q=80&w=2070&auto=format&fit=crop"
        >
          {/* Using a placeholder high-quality drone video from a public CDN */}
          <source
            src="https://cdn.coverr.co/videos/coverr-flying-over-a-misty-forest-2292/1080p.mp4"
            type="video/mp4"
          />
          Browser Anda tidak mendukung tag video.
        </video>
        
        {/* Dark Gradient Overlay for text readability */}
        <div className="absolute inset-0 video-overlay z-10" aria-hidden="true" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 container mx-auto px-6 md:px-12 pt-20 flex flex-col items-start justify-center h-full">
        <div className="max-w-4xl animate-[fade-in_1s_ease-out_forwards]">
          <span className="inline-block py-1 px-3 mb-6 border border-gold/30 rounded-full text-gold text-sm font-semibold tracking-wider uppercase bg-gold/10 backdrop-blur-sm">
            Production House Video Premium
          </span>
          
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-text-primary leading-tight mb-6">
            Abadikan Momen & Bisnis Anda dari <span className="text-gradient-gold">Sudut Terbaik</span>
          </h1>
          
          <p className="text-lg md:text-xl text-text-secondary mb-10 max-w-2xl leading-relaxed">
            Spesialisasi dalam Fotografi profesional, Videografi premium, serta Sinematik Drone & Udara memukau yang menggabungkan seni bercerita dengan teknologi visual modern.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="#contact"
              className="px-8 py-4 bg-gold hover:bg-gold-light text-background font-bold text-lg rounded-sm transition-all text-center flex items-center justify-center shadow-[0_0_20px_rgba(212,168,83,0.4)] hover:shadow-[0_0_30px_rgba(212,168,83,0.6)]"
              aria-label="Dapatkan konsultasi gratis untuk proyek Anda"
            >
              Konsultasi Gratis
            </a>
            
            <a
              href="#portfolio"
              className="px-8 py-4 bg-transparent border border-border-light hover:border-gold hover:bg-gold/10 text-text-primary font-bold text-lg rounded-sm transition-all text-center flex items-center justify-center group"
              aria-label="Tonton Showreel kami"
            >
              <Play className="w-5 h-5 mr-2 text-gold group-hover:animate-pulse" />
              Lihat Showreel
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center animate-[fade-in_1s_ease-out_1s_forwards] opacity-0">
        <span className="text-text-muted text-sm font-medium tracking-widest uppercase mb-2">Gulir</span>
        <ChevronDown className="w-6 h-6 text-gold animate-[scroll-hint_2s_ease-in-out_infinite]" />
      </div>
    </section>
  );
}
