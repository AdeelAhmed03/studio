'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedProjects() {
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

        gsap.fromTo('.project-card', 
        { opacity: 0, scale: 0.95, y: 50 },
        { 
            opacity: 1, 
            scale: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.2,
            scrollTrigger: {
                trigger: '.projects-grid',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });

    }, { scope: container });

    return (
        <section ref={container} className="py-20 sm:py-28 bg-background/70">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 section-header">
                    <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight">
                        Featured Projects
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        A selection of my work that showcases my skills and creativity.
                    </p>
                </div>
                <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PlaceHolderImages.slice(0, 6).map((project, index) => (
                        <Link href="/portfolio" key={project.id} className="project-card group block">
                            <div className="relative overflow-hidden rounded-3xl bg-card border border-accent/10 shadow-sm transition-all duration-300 hover:shadow-2xl hover:border-accent/30 group-hover:-translate-y-2">
                                <Image
                                    src={project.imageUrl}
                                    alt={project.description}
                                    width={600}
                                    height={400}
                                    data-ai-hint={project.imageHint}
                                    className="w-full h-60 object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                                />
                                <div className="p-6 bg-card">
                                    <h3 className="text-xl font-bold mb-2">Project {index + 1}</h3>
                                    <p className="text-muted-foreground line-clamp-2">{project.description}</p>
                                </div>
                                <div className="absolute top-4 right-4 p-2 bg-card/50 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                    <ArrowUpRight className="text-foreground" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
