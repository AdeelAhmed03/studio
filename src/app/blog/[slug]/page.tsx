import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { blogPosts } from '@/lib/data';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-3xl mx-auto">
          <Link href="/blog">
            <Button variant="ghost" className="mb-8 gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Button>
          </Link>

          <article>
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4 text-sm font-semibold border-accent text-accent">
                {post.category}
              </Badge>
              <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
                {post.title}
              </h1>
              <div className="flex items-center justify-center gap-6 text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.readTime} read
                </span>
              </div>
            </div>

            <div className="relative h-64 md:h-80 rounded-3xl bg-gradient-to-br from-accent/20 to-accent/5 mb-12 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <post.icon className="w-32 h-32 text-accent/30" />
              </div>
            </div>

            <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
              {post.content.map((block, index) => (
                <div key={index}>
                  {block.type === 'heading' ? (
                    <h2 className="text-2xl font-bold mt-8 mb-4">{block.text}</h2>
                  ) : (
                    <p className="text-lg text-foreground/80">{block.text}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
