import Image from "next/image";
import { CalendarIcon, ClockIcon, HeartIcon, ChatBubbleLeftIcon } from "@heroicons/react/24/outline";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function PostMeta({ post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-secondary-600">
      <span className="flex items-center gap-x-2">
        <Image
          src={post.author.avatarUrl}
          alt={post.author.name}
          width={24}
          height={24}
          className="size-6 shrink-0 rounded-full object-cover ring-1 ring-border"
        />
        <span className="font-medium text-secondary-700">{post.author.name}</span>
      </span>

      <span className="flex items-center gap-x-1">
        <CalendarIcon className="size-3.5 shrink-0" aria-hidden="true" />
        {formatDate(post.createdAt)}
      </span>

      <span className="flex items-center gap-x-1">
        <ClockIcon className="size-3.5 shrink-0" aria-hidden="true" />
        {post.readingTime} min read
      </span>

      <span className="ms-auto flex items-center gap-x-3">
        <span className="flex items-center gap-x-1">
          <HeartIcon className="size-3.5 shrink-0" aria-hidden="true" />
          {post.likesCount}
        </span>
        <span className="flex items-center gap-x-1">
          <ChatBubbleLeftIcon className="size-3.5 shrink-0" aria-hidden="true" />
          {post.commentsCount}
        </span>
      </span>
    </div>
  );
}