'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { Button } from '@/components/ui/button';
import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ModeToggle } from './mode-toggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const container = useRef(null);

  useGSAP(() => {
    gsap.from(container.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });
  }, { scope: container });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header
      ref={container}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
        scrolled
          ? 'bg-background/80 backdrop-blur-lg shadow-md border-b border-white/10'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-2xl font-bold tracking-wider">
            Adeel Ahmed
          </Link>

          <nav className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} passHref>
                <Button
                  variant="ghost"
                  className={cn(
                    'text-foreground/70 hover:text-foreground hover:bg-accent/20 transition-colors',
                    pathname === link.href && 'text-foreground font-semibold'
                  )}
                >
                  {link.name}
                </Button>
              </Link>
            ))}
             <Link href="/contact" passHref>
                <Button className="ml-4 rounded-full bg-foreground text-background hover:bg-foreground/80">
                  Hire Me
                </Button>
              </Link>
              <div className="ml-2">
                <ModeToggle />
              </div>
          </nav>
          
          <div className="md:hidden flex items-center gap-2">
            <ModeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="sr-only">Open menu</span>
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg">
          <nav className="flex flex-col items-center space-y-4 py-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} passHref>
                <Button
                  variant="ghost"
                  className={cn(
                    'text-lg w-full',
                    pathname === link.href && 'font-bold text-primary'
                  )}
                >
                  {link.name}
                </Button>
              </Link>
            ))}
             <Link href="/contact" passHref>
                <Button className="w-4/5 rounded-full">
                  Hire Me
                </Button>
              </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
