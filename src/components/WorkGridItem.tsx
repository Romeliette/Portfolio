import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface WorkGridItemProps {
  /** Id of the detail page under /showcase. */
  id: string;
  title: string;
  type: string;
  discipline: "UX/UI" | "Web & Dev";
  year: string;
}

export default function WorkGridItem({
  id,
  title,
  type,
  discipline,
  year,
}: WorkGridItemProps) {
  return (
    <Link
      href={`/showcase/${id}`}
      className="group flex items-center justify-between gap-4 border-b border-border py-4 px-2 transition-colors hover:bg-muted/50"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-3">
          <h4 className="truncate text-sm font-medium text-foreground transition-colors">
            {title}
          </h4>
          <span className="hidden sm:inline-block shrink-0 rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            {discipline}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{type}</p>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <span className="font-mono text-xs text-muted-foreground tabular-nums">{year}</span>
        <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-foreground" />
      </div>
    </Link>
  );
}
