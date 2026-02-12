import { Badge } from '@/components/ui/badge';
import ContactForm from '@/components/contact/contact-form';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-sm font-semibold border-accent text-accent">Contact</Badge>
            <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight">
              Let’s Build Something Intelligent
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              I am always open to discussing new opportunities in AI Research, Software Engineering, or Data Strategy.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
                <div className="group rounded-3xl bg-card/50 backdrop-blur-sm border border-accent/10 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 p-8">
                  <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-primary-foreground transition-colors duration-300">
                          <Mail className="w-6 h-6" />
                      </div>
                      <div>
                          <h3 className="text-xl font-semibold">Email</h3>
                          <p className="text-muted-foreground">Get in touch via email.</p>
                          <a href="mailto:adeelabro007@gmail.com" className="text-accent font-medium hover:underline">adeelabro007@gmail.com</a>
                      </div>
                  </div>
                </div>
                <div className="group rounded-3xl bg-card/50 backdrop-blur-sm border border-accent/10 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 p-8">
                   <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-primary-foreground transition-colors duration-300">
                          <Phone className="w-6 h-6" />
                      </div>
                      <div>
                          <h3 className="text-xl font-semibold">Phone</h3>
                          <p className="text-muted-foreground">Feel free to call me.</p>
                          <a href="tel:03272059671" className="text-accent font-medium hover:underline">0327 2059671</a>
                      </div>
                  </div>
                </div>
                 <div className="group rounded-3xl bg-card/50 backdrop-blur-sm border border-accent/10 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 p-8">
                   <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-primary-foreground transition-colors duration-300">
                          <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                          <h3 className="text-xl font-semibold">Location</h3>
                          <p className="text-muted-foreground">Landhi Korangi, Karachi, Pakistan</p>
                      </div>
                  </div>
                </div>
            </div>
            
            <div className="p-8 md:p-10 rounded-3xl bg-card/50 backdrop-blur-sm border border-accent/10 shadow-lg transition-all duration-300 hover:shadow-2xl">
              <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
