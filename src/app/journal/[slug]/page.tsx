import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getJournalPost, journalPosts } from "@/data/journal";
import { JournalArticleView } from "@/components/journal/journal-article";

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return { title: "Journal | 444 Café" };
  return {
    title: `${post.title} | Journal 444 Café`,
    description: post.excerpt,
  };
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  const related = journalPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => (a.category === post.category ? -1 : 1) - (b.category === post.category ? -1 : 1))
    .slice(0, 3);

  return <JournalArticleView post={post} related={related} />;
}
