'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { techStack } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export default function TechStack() {
  const container = useRef(null);

  useGSAP(() => {
    gsap.from('.tech-card', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 50,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power3.out',
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-center font-semibold text-lg text-muted-foreground tracking-wider mb-10">
          POWERED BY A MODERN TECH STACK
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 max-w-6xl mx-auto">
          {techStack.map(({ name, icon: Icon }, index) => (
            <div
              key={index}
              className="tech-card flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-accent/10 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-accent/30 hover:-translate-y-2"
            >
              <Icon className="h-8 w-8 text-accent" />
              <span className="font-medium text-sm text-center">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
