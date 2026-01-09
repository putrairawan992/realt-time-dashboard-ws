import { BaseEvent } from "@/types";
import { cn } from "@/lib/utils";

interface FeedItemProps {
  event: BaseEvent;
}

export function FeedItem({ event }: FeedItemProps) {
  return (
    <div className="p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors">
      <div className="flex justify-between items-start mb-1">
        <span className={cn(
          "text-xs font-medium px-2 py-0.5 rounded-full uppercase",
          event.feed === 'news' && "bg-blue-100 text-blue-800",
          event.feed === 'market' && "bg-green-100 text-green-800",
          event.feed === 'price' && "bg-amber-100 text-amber-800",
        )}>
          {event.feed}
        </span>
        <span className="text-xs text-gray-500">
          {new Date(event.ts).toLocaleTimeString()}
        </span>
      </div>
      <h3 className="font-semibold text-gray-900 mb-1">{event.title}</h3>
      {event.body && (
        <p className="text-sm text-gray-600 line-clamp-2">{event.body}</p>
      )}
    </div>
  );
}
