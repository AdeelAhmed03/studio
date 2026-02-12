'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Cta() {
  const container = useRef(null);

  useGSAP(() => {
    gsap.from(container.current, {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      scale: 0.9,
      duration: 1,
      ease: 'power3.out',
    });
  }, { scope: container });

  return (
    <section className="py-20 sm:py-28">
        <div ref={container} className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative text-center p-12 md:p-20 rounded-3xl overflow-hidden bg-gradient-to-br from-accent/30 to-blue-300/30 backdrop-blur-xl border border-white/20 shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]">
                <div className="absolute inset-0 bg-grid-slate-100/40 [mask-image:radial-gradient(ellipse_at_center,white,transparent_50%)]"></div>
                <div className="relative">
                    <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
                        Ready to Start a Project?
                    </h2>
                    <p className="mt-4 max-w-xl mx-auto text-lg text-foreground/80">
                        Let's collaborate to create something amazing. I'm available for freelance opportunities and exciting projects.
                    </p>
                    <div className="mt-8">
                        <Link href="/contact" passHref>
                            <Button size="lg" className="rounded-full text-lg px-8 py-6 bg-foreground text-background hover:bg-foreground/80 transition-transform hover:scale-105">
                                Let’s Work Together <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
