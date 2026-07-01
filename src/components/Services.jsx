"use client";

import { useInView } from "../hooks/useInView";
import { Camera, Film, Plane } from "lucide-react";

export default function Services() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  const services = [
    {
      icon: <Camera className="w-10 h-10 text-gold mb-6 group-hover:scale-110 transition-transform duration-500" />,
      title: "Professional Photography",
      description: "High-end commercial, corporate, and event photography with meticulous attention to lighting, composition, and detail.",
      features: [
        "Commercial & Product Photography",
        "Corporate Headshots & Events",
        "Architectural & Real Estate",
        "Editorial & Fashion"
      ]
    },
    {
      icon: <Film className="w-10 h-10 text-gold mb-6 group-hover:scale-110 transition-transform duration-500" />,
      title: "Premium Videography",
      description: "Cinematic films, compelling advertisements, and documentaries shot on industry-standard cinema cameras.",
      features: [
        "Brand Films & Commercials",
        "Documentary Production",
        "Event Highlight Reels",
        "Music Videos"
      ]
    },
    {
      icon: <Plane className="w-10 h-10 text-gold mb-6 group-hover:scale-110 transition-transform duration-500" />,
      title: "Drone & Aerial",
      description: "Breathtaking aerial cinematography and FPV drone operations pushing the boundaries of visual perspective.",
      features: [
        "Cinematic Aerial Landscapes",
        "FPV Action Tracking",
        "Aerial Mapping & Survey",
        "Real Estate Fly-throughs"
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
              Our Expertise
            </span>
            <div className="section-divider ml-4" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-6">
            Comprehensive <span className="text-gradient-gold">Production Services</span>
          </h2>
          <p className="text-lg text-text-secondary">
            From concept to final grade, we deliver end-to-end visual solutions tailored to elevate your brand's narrative.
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
