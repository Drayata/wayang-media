"use client";

import { useInView } from "../hooks/useInView";
import Image from "next/image";

export default function About() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const stats = [
    { label: "Projects Completed", value: "500+" },
    { label: "Years Experience", value: "10+" },
    { label: "Happy Clients", value: "300+" },
    { label: "Industry Awards", value: "15" },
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
              src="/images/portfolio_commercial_1782889628354.png" // Using the commercial portfolio image as placeholder
              alt="Behind the scenes at Wayang Media"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Cinematic overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            <div className="absolute inset-0 border border-white/10 rounded-sm" />
            
            {/* Overlay badge */}
            <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-sm border-l-4 border-l-gold stagger-2">
              <p className="text-xl font-heading font-bold text-text-primary mb-1">
                Visual Storytellers
              </p>
              <p className="text-text-secondary text-sm">
                Based in Indonesia, serving globally.
              </p>
            </div>
          </div>

          {/* Text Column */}
          <div className="stagger-3">
            <div className="flex items-center mb-4">
              <div className="section-divider mr-4" />
              <span className="text-gold font-bold tracking-widest uppercase text-sm">
                About Wayang Media
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary leading-tight mb-8">
              Where Traditional Storytelling Meets <span className="text-gradient-gold">Modern Technology</span>
            </h2>
            
            <div className="space-y-6 text-lg text-text-secondary mb-12">
              <p>
                The name "Wayang" honors our rich heritage of shadow puppet storytelling—one of the world's oldest forms of visual narrative. At Wayang Media, we carry this legacy forward into the digital age.
              </p>
              <p>
                We don't just capture images; we craft immersive cinematic experiences. Combining state-of-the-art camera systems, heavy-lift drones, and masterful post-production, our team brings a premium cinematic quality to commercial shoots, corporate events, and documentary filmmaking.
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
