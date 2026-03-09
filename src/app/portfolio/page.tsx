import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { projects } from '@/lib/data';

export default function PortfolioPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-sm font-semibold border-accent text-accent">My Work</Badge>
            <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight">
              My Technical Focus
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              Here's a glimpse into my work, categorized by technical focus: Intelligence, Analytics, and Development.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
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
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-bold">{project.title}</h3>
                          <Badge variant="secondary" className="text-xs">{project.category}</Badge>
                        </div>
                        <p className="text-muted-foreground line-clamp-3 mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-accent transition-colors"
                          >
                            <Github className="w-4 h-4" />
                            Code
                          </a>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-accent transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </a>
                        </div>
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
