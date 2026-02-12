'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { navLinks, socialLinks } from '@/lib/data';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-background/80 backdrop-blur-lg border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <Link href="/" className="text-3xl font-bold tracking-wider mb-2 block">
              Adeel Ahmed
            </Link>
            <p className="text-muted-foreground">Agentic AI Engineer & Software Developer</p>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-4">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} passHref>
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                  {link.name}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {socialLinks.map(({ name, href, icon: Icon }) => (
                <Link key={name} href={href} target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="icon" aria-label={name}>
                        <Icon />
                    </Button>
                </Link>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/50 text-center text-muted-foreground text-sm">
          <p>&copy; {year} Adeel Ahmed. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
