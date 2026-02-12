import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowUpRight } from 'lucide-react';

export default function PortfolioPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-sm font-semibold border-accent text-accent">My Work</Badge>
            <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight">
              A Collection of My Best Work
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              Here's a glimpse into the projects I've passionately built. Each one is a story of a problem solved and a vision realized.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PlaceHolderImages.map((project, index) => (
              <div key={project.id} className="group block">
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
