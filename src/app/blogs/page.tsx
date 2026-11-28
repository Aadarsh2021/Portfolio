import React from "react";
import Link from "next/link";
import { getBlogPosts } from "@/lib/mdx";
import { BLOG_POSTS } from "@/data/constants";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, CalendarDays, User } from "lucide-react";
import RevealAnimation from "@/components/reveal-animations";

export const metadata = {
  title: "Blog | Aadarsh Thakur",
  description: "Engineering deep-dives, system architecture, and AI articles by Aadarsh Thakur.",
};

export default function BlogPage() {
  const posts = getBlogPosts().sort((a, b) => {
    if (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) {
      return -1;
    }
    return 1;
  });

  return (
    <div className="container mx-auto px-4 py-24 min-h-screen font-sans">
      <RevealAnimation>
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
          Engineering Blog
        </h1>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          System architecture deep-dives, AI integrations, and production engineering notes by Aadarsh Thakur.
        </p>
      </RevealAnimation>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post, index) => (
          <RevealAnimation key={post.link} delay={index * 0.1}>
            <Link href={post.link} target="_blank" rel="noopener noreferrer">
              <Card className="h-full bg-card/80 border-border backdrop-blur-sm hover:border-purple-500/50 transition-colors group overflow-hidden">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="border-purple-500/30 text-purple-600 dark:text-purple-400">
                      {post.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <CalendarDays className="w-3 h-3" />
                      {post.date}
                    </span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors flex items-start justify-between gap-2">
                    <span>{post.title}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 mt-1" />
                  </CardTitle>
                  <CardDescription>
                    Published on Medium
                  </CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="w-4 h-4" />
                    Aadarsh Thakur
                  </div>
                </CardFooter>
              </Card>
            </Link>
          </RevealAnimation>
        ))}
        {posts.map((post, index) => (
          <RevealAnimation key={post.slug} delay={index * 0.1}>
            <Link href={`/blogs/${post.slug}`}>
              <Card className="h-full bg-card/80 border-border backdrop-blur-sm hover:border-purple-500/50 transition-colors group overflow-hidden">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="border-purple-500/30 text-purple-600 dark:text-purple-400">
                      {post.metadata.tags?.[0] || "Blog"}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <CalendarDays className="w-3 h-3" />
                      {post.metadata.publishedAt}
                    </span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {post.metadata.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">
                    {post.metadata.summary}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Optional: Add image here if available */}
                </CardContent>
                <CardFooter className="mt-auto">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="w-4 h-4" />
                    {post.metadata.author}
                  </div>
                </CardFooter>
              </Card>
            </Link>
          </RevealAnimation>
        ))}
      </div>
    </div>
  );
}
