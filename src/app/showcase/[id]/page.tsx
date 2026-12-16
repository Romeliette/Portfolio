import { notFound } from "next/navigation";
import { showcaseItems } from "@/data/mockData";
import ShowcaseDetailView from "@/components/ShowcaseDetailView";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return showcaseItems.map((item) => ({ id: item.id }));
}

export default async function ShowcaseDetailPage({ params }: PageProps) {
  const { id } = await params;
  const index = showcaseItems.findIndex((i) => i.id === id);

  if (index === -1) {
    notFound();
  }

  const item = showcaseItems[index];
  const visible = showcaseItems.filter((i) => !i.hidden && !i.fromArchive);
  const others = visible.filter((i) => i.id !== item.id);
  const nextItem = others.find((_, n) => n >= visible.findIndex((i) => i.id === item.id)) ?? others[0];

  return <ShowcaseDetailView item={item} nextItem={nextItem} moreItems={others.slice(0, 3)} />;
}
