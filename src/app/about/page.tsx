import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-sm font-semibold border-accent text-accent">About Me</Badge>
            <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight">
              A Passion for Building Dynamic Web Applications
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              Discover the story, skills, and passion behind my work as a MERN Stack Developer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div className="md:col-span-1">
              <div className="relative w-full aspect-square rounded-full overflow-hidden shadow-lg border-4 border-accent/20 transition-all duration-300 hover:shadow-2xl hover:scale-105">
                <Image
                  src="https://i.pravatar.cc/500?u=adeel-ahmed"
                  alt="Adeel Ahmed's Portrait"
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint="professional portrait"
                />
              </div>
            </div>
            <div className="md:col-span-2 space-y-6 text-lg text-foreground/80">
              <p>
                Hello! I'm Adeel Ahmed, an experienced MERN Stack Developer with a passion for creating dynamic and responsive web applications. I am proficient in both front-end and back-end development, with a strong focus on building efficient and scalable solutions.
              </p>
              <p>
                My journey into web development started with a fascination for how the modern web works. This curiosity quickly grew into a career where I could combine my problem-solving skills with my love for building great user experiences. I thrive on turning complex problems into simple, beautiful, and functional applications.
              </p>
              <p>
                I specialize in the MERN stack (MongoDB, Express, React, and Node.js), and I'm highly proficient with technologies like Next.js, TypeScript, and Tailwind CSS. I believe in lifelong learning and constantly explore new technologies to stay at the forefront of the ever-evolving web landscape.
              </p>
              <p>
                When I'm not coding, you can find me exploring new tech blogs, contributing to open source, or working on personal projects that push my creative boundaries.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
