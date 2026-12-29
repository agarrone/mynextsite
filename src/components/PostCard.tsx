import {
  Bookmark,
  ChartNoAxesColumn,
  Heart,
  MessageCircle,
  Repeat2,
  ThumbsUp,
} from "lucide-react";
import type { Post } from "@/content/home";
import type { Lang } from "@/content/i18n";

/** Each network shows its own figures, in its own order. */
const networks = {
  linkedin: {
    name: "LinkedIn",
    avatar: "/posts/avatar-linkedin.jpg",
    stats: [
      ["likes", ThumbsUp],
      ["comments", MessageCircle],
    ],
  },
  x: {
    name: "X",
    avatar: "/posts/avatar-x.jpg",
    stats: [
      ["comments", MessageCircle],
      ["reposts", Repeat2],
      ["likes", Heart],
      ["bookmarks", Bookmark],
      ["views", ChartNoAxesColumn],
    ],
  },
} as const;

/** Preview of a post, inspired by Glimpse from Kibo UI. Posts stay in French. */
export default function PostCard({ post, lang }: { post: Post; lang: Lang }) {
  const network = networks[post.network];
  const date = new Date(post.date).toLocaleDateString(lang, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const compact = new Intl.NumberFormat(lang, { notation: "compact" });

  return (
    <div className="sm:w-[286px]">
      <div className="flex items-center gap-2.5">
        <img
          src={network.avatar}
          alt=""
          loading="lazy"
          className="h-9 w-9 rounded-full"
        />
        <div className="text-xs">
          <p className="font-medium">Antonin Garrone</p>
          <p className="text-[var(--text-muted)]">
            {network.name} · {date}
          </p>
        </div>
      </div>
      <p lang="fr" className="mt-3 line-clamp-6 whitespace-pre-line text-xs">
        {post.text}
      </p>
      {post.image && (
        <img
          src={post.image}
          alt=""
          loading="lazy"
          className="mt-3 aspect-[120/63] w-full rounded-md border border-[var(--border)] object-cover"
        />
      )}
      <ul
        aria-hidden="true"
        className="mt-3 flex gap-3.5 text-xs text-[var(--text-muted)]"
      >
        {network.stats.map(([name, Icon]) => {
          const value = post.stats[name];
          return (
            value !== undefined && (
              <li
                key={name}
                className="flex items-center gap-1 whitespace-nowrap"
              >
                <Icon size={14} strokeWidth={1.75} />
                {compact.format(value)}
              </li>
            )
          );
        })}
      </ul>
    </div>
  );
}
