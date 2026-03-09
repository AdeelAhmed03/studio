import Hero from '@/components/landing/hero';
import TechStack from '@/components/landing/tech-stack';
import Services from '@/components/landing/services';
import Skills from '@/components/landing/skills';
import FeaturedProjects from '@/components/landing/featured-projects';
import GitHubFeed from '@/components/landing/github-feed';
import Process from '@/components/landing/process';
import Testimonials from '@/components/landing/testimonials';
import Cta from '@/components/landing/cta';

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <Services />
      <Skills />
      <FeaturedProjects />
      <GitHubFeed />
      <Process />
      <Testimonials />
      <Cta />
    </>
  );
}
