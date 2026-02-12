import { Badge } from '@/components/ui/badge';
import { services } from '@/lib/data';

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-sm font-semibold border-accent text-accent">Our Services</Badge>
            <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight">
              What I Can Do For You
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              I provide a wide range of services to bring your digital vision to life, from initial concept to final launch and beyond.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map(({icon: Icon, title, description}, index) => (
                <div
                key={index}
                className="group relative p-8 rounded-3xl bg-card/50 backdrop-blur-sm border border-accent/10 shadow-sm transition-all duration-300 hover:shadow-2xl hover:border-accent/30 hover:-translate-y-2 hover:bg-card"
                >
                <div className="mb-6 inline-block p-4 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-primary-foreground transition-colors duration-300">
                    <Icon className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{title}</h3>
                <p className="text-muted-foreground">{description}</p>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
            ))}
            </div>
        </div>
      </div>
    </div>
  );
}
