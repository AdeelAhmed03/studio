'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processSteps } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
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

    gsap.fromTo('.process-step',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, { scope: container });

  return (
    <section ref={container} className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 section-header">
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight">
            How I Work
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A structured and collaborative approach to ensure project success.
          </p>
        </div>
        <div className="process-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step) => (
            <div key={step.step} className="process-step text-center p-8 rounded-3xl bg-card/50 backdrop-blur-sm border border-accent/10 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-1">
              <div className="flex items-center justify-center mb-5">
                <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center text-3xl font-bold">
                  {step.step}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
