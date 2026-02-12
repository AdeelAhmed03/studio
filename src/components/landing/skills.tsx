'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Progress } from '@/components/ui/progress';
import { skills } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

const AnimatedProgress = ({ value }: { value: number }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => setProgress(value), 300);
        return () => clearTimeout(timer);
    }, [value]);

    return <Progress value={progress} className="h-2 w-full transition-all duration-1000 ease-out" />;
};


export default function Skills() {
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

        const skillItems = gsap.utils.toArray('.skill-item');
        skillItems.forEach((item, index) => {
            const el = item as HTMLElement;
            const progress = el.querySelector('.skill-progress-bar') as HTMLElement;
            const level = el.querySelector('.skill-level') as HTMLElement;
            const targetLevel = parseInt(level.dataset.level || '0');
            
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    toggleActions: 'play none none none',
                }
            });

            tl.from(el, { opacity: 0, y: 30, duration: 0.5, ease: 'power2.out' })
              .fromTo(progress, { width: '0%' }, { width: `${targetLevel}%`, duration: 1.2, ease: 'power3.inOut' }, '-=0.2')
              .fromTo(level, { textContent: '0%' }, { textContent: `${targetLevel}%`, duration: 1.2, ease: 'power3.inOut', snap: { textContent: 1 } }, '<');
        });

    }, { scope: container });

    return (
        <section ref={container} className="py-20 sm:py-28">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 section-header">
                    <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight">
                        Skills & Expertise
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        A snapshot of my technical capabilities and proficiency.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-8">
                    {skills.map((skill, index) => (
                        <div key={index} className="skill-item">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="text-lg font-semibold">{skill.name}</h3>
                                <span className="skill-level font-mono text-lg font-medium text-accent" data-level={skill.level}>0%</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                                <div className="skill-progress-bar bg-accent h-2 rounded-full" style={{ width: '0%' }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
