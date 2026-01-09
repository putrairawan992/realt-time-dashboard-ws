import { FeedType } from "@/types";
import { cn } from "@/lib/utils";

interface FeedTabsProps {
  currentTab: FeedType | 'all';
  onTabChange: (tab: FeedType | 'all') => void;
}

export function FeedTabs({ currentTab, onTabChange }: FeedTabsProps) {
  const tabs: { id: FeedType | 'all', label: string }[] = [
    { id: 'all', label: 'All Feeds' },
    { id: 'news', label: 'News Feed' },
    { id: 'market', label: 'Market Activity' },
    { id: 'price', label: 'Price Movement' },
  ];

  return (
    <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "px-4 py-2 text-sm font-medium rounded-md transition-all",
            currentTab === tab.id
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700 hover:bg-gray-200"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
