'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  const container = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero-title', { opacity: 0, y: 50, duration: 1 })
      .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.8 }, '-=0.6')
      .from('.hero-cta-primary', { opacity: 0, scale: 0.9, duration: 0.7 }, '-=0.5')
      .from('.hero-cta-secondary', { opacity: 0, scale: 0.9, duration: 0.7 }, '-=0.6')
      .from('.hero-cta-tertiary', { opacity: 0, scale: 0.9, duration: 0.7 }, '-=0.5');

  }, { scope: container });

  return (
    <section ref={container} className="relative min-h-[80vh] md:min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-background to-background -z-10"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-grid-slate-100/30 [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)] -z-10"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="hero-title font-headline text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight">
          Agentic AI Engineer & <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-accent">Software Developer</span>
        </h1>
        <p className="hero-subtitle mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          I build intelligent, spec-driven systems that bridge the gap between data-driven insights and autonomous software architecture.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact" passHref className="hero-cta-primary">
            <Button size="lg" className="rounded-full text-lg px-8 py-6 w-full sm:w-auto">
              Hire Me
            </Button>
          </Link>
          <Link href="/portfolio" passHref className="hero-cta-secondary">
            <Button size="lg" variant="ghost" className="rounded-full text-lg px-8 py-6 w-full sm:w-auto">
              View Work <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <a href="/resume.pdf" download className="hero-cta-tertiary">
            <Button size="lg" variant="outline" className="rounded-full text-lg px-8 py-6 w-full sm:w-auto gap-2">
              <Download className="h-5 w-5" />
              Resume
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
