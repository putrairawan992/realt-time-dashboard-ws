import { BaseEvent } from "@/types";
import { FeedItem } from "./FeedItem";

interface FeedListProps {
  events: BaseEvent[];
}

export function FeedList({ events }: FeedListProps) {
  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500">
        <p>No events to display</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full bg-white rounded-lg shadow-sm border border-gray-200 divide-y divide-gray-200">
      {events.map((event) => (
        <FeedItem key={event.id} event={event} />
      ))}
    </div>
  );
}
