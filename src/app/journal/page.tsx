import type { Metadata } from "next";
import { journalPosts } from "@/data/journal";
import { JournalIndexView } from "@/components/journal/journal-view";

export const metadata: Metadata = {
  title: "Journal | 444 Café",
  description: "Historias de origen, cultura cafetera, conocimiento y comercio internacional desde 444 Café.",
};

export default function JournalPage() {
  return <JournalIndexView posts={journalPosts} />;
}
