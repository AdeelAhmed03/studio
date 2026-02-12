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
              A Passion for Building Beautiful & Functional Web Experiences
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              Discover the story, skills, and passion behind my work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div className="md:col-span-1">
              <div className="relative w-full aspect-square rounded-full overflow-hidden shadow-lg border-4 border-accent/20 transition-all duration-300 hover:shadow-2xl hover:scale-105">
                <Image
                  src="https://i.pravatar.cc/500?img=7"
                  alt="My Portrait"
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint="professional portrait"
                />
              </div>
            </div>
            <div className="md:col-span-2 space-y-6 text-lg text-foreground/80">
              <p>
                Hello! I'm a passionate and detail-oriented web developer with a love for creating clean, intuitive, and high-performance digital experiences. With several years in the industry, I've had the privilege of working with a diverse range of clients, from startups to established corporations, helping them achieve their goals through technology.
              </p>
              <p>
                My journey into web development started with a fascination for how things work on the internet. This curiosity quickly grew into a career where I could combine my problem-solving skills with my eye for design. I thrive on turning complex problems into simple, beautiful, and user-friendly solutions.
              </p>
              <p>
                I specialize in front-end development using modern frameworks like React and Next.js, but I'm also proficient in backend technologies, allowing me to build full-stack applications. I believe in lifelong learning and constantly explore new technologies to stay at the forefront of the ever-evolving web landscape.
              </p>
              <p>
                When I'm not coding, you can find me exploring new coffee shops, hiking in nature, or working on personal projects that push my creative boundaries.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
