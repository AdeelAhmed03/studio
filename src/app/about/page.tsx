import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-sm font-semibold border-accent text-accent">About Me</Badge>
            <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight">
              Architecting the Future of Agentic Systems
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div className="md:col-span-1 space-y-8">
              <div className="relative w-full aspect-square rounded-full overflow-hidden shadow-lg border-4 border-accent/20 transition-all duration-300 hover:shadow-2xl hover:scale-105">
                <Image
                  src="https://i.pravatar.cc/500?u=adeel-ahmed"
                  alt="Adeel Ahmed's Portrait"
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint="professional portrait"
                />
              </div>
              <div className="space-y-6">
                <div>
                    <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><GraduationCap className="text-accent"/> Education</h3>
                    <p className="text-muted-foreground">BS in Computer Science at Ziauddin University (2024–2026).</p>
                    <p className="text-muted-foreground">Agentic AI Engineering at GIAIC & PIAIC (2024–2027).</p>
                </div>
                <div>
                    <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><Award className="text-accent"/> Certifications</h3>
                    <p className="text-muted-foreground">Google Data Analytics Specialization</p>
                    <p className="text-muted-foreground">Supervised Machine Learning: Regression and Classification</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-2 space-y-6 text-lg text-foreground/80">
              <p>
                I am a Software Developer and Agentic AI Engineer based in Karachi, dedicated to building software that doesn't just run—it thinks. My journey is defined by a deep curiosity for how data-driven insights can be transformed into autonomous, scalable solutions.
              </p>
              <p>
                Currently pursuing a degree in Computer Science at Ziauddin University and specialized training in Agentic AI, I bridge the gap between traditional software architecture and modern artificial intelligence.
              </p>
              <p>
                I specialize in Spec-Driven Development, ensuring that every line of code serves a clear business purpose and meets rigorous technical standards. Whether I am optimizing data pipelines or architecting AI agents, my goal is to create technology that solves real-world problems with precision.
              </p>
               <p>
                My professional philosophy is centered on building scalable and data-informed software. I have a passion for staying at the forefront of the evolving tech landscape in Pakistan and leveraging cutting-edge tools to deliver impactful results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
