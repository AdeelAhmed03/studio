'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { services } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
    const container = useRef(null);

    useGSAP(() => {
        gsap.fromTo('.section-header', 
        { opacity: 0, y: 50 },
        { 
            opacity: 1, 
            y: 0, 
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: container.current,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });

        gsap.fromTo('.service-card', 
        { opacity: 0, y: 50 },
        { 
            opacity: 1, 
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
                trigger: container.current,
                start: 'top 70%',
                toggleActions: 'play none none none'
            }
        });
    }, { scope: container });

  return (
    <section ref={container} className="py-20 sm:py-28 bg-background/70">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 section-header">
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight">
            Core Services
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From concept to deployment, I offer a comprehensive suite of services.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(({icon: Icon, title, description}, index) => (
            <div
              key={index}
              className="service-card group p-8 rounded-3xl bg-card/50 backdrop-blur-sm border border-accent/10 shadow-sm transition-all duration-300 hover:shadow-2xl hover:border-accent/30 hover:-translate-y-2 hover:bg-card"
            >
              <div className="mb-6 inline-block p-4 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-primary-foreground transition-colors duration-300">
                <Icon className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{title}</h3>
              <p className="text-muted-foreground">{description}</p>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
