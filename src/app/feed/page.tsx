'use client';

import { useState, useCallback, useRef, useMemo } from 'react';
import { useWebSocket } from '@/hooks/useWebSocket';
import { BaseEvent, FeedType } from '@/types';
import { FeedList } from '@/components/FeedList';
import { FeedTabs } from '@/components/FeedTabs';
import { SearchBar } from '@/components/SearchBar';
import { ConnectionIndicator } from '@/components/ConnectionIndicator';

export default function FeedPage() {
  const [events, setEvents] = useState<BaseEvent[]>([]);
  const [currentTab, setCurrentTab] = useState<FeedType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Keep track of event IDs to prevent duplicates efficiently
  const eventIdsRef = useRef<Set<string>>(new Set());

  // Type guard to validate incoming event
  const isBaseEvent = (data: unknown): data is BaseEvent => {
    return (
      typeof data === 'object' &&
      data !== null &&
      'id' in data &&
      'feed' in data &&
      'title' in data &&
      typeof (data as BaseEvent).id === 'string' &&
      typeof (data as BaseEvent).title === 'string'
    );
  };

  const handleMessage = useCallback((data: unknown) => {
    // Basic validation
    if (!isBaseEvent(data)) {
      console.warn('Received malformed event', data);
      return;
    }

    const event = data;

    // Deduplication logic
    if (eventIdsRef.current.has(event.id)) {
      console.log('Duplicate event received, ignoring:', event.id);
      return;
    }

    eventIdsRef.current.add(event.id);

    setEvents((prev) => {
      // Prepend new event
      return [event, ...prev];
    });
  }, []);

  const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4000';
  const { status } = useWebSocket(wsUrl, handleMessage);

  // Filtering logic
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      // Filter by tab
      if (currentTab !== 'all' && event.feed !== currentTab) {
        return false;
      }

      // Filter by search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchTitle = event.title.toLowerCase().includes(query);
        const matchBody = event.body?.toLowerCase().includes(query);
        if (!matchTitle && !matchBody) {
          return false;
        }
      }

      return true;
    });
  }, [events, currentTab, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header / Top Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Real-Time Dashboard</h1>
              <p className="text-sm text-gray-500">Monitoring live feeds</p>
            </div>
            <ConnectionIndicator status={status} />
          </div>
          
          <div className="mt-4 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <FeedTabs currentTab={currentTab} onTabChange={setCurrentTab} />
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">
            Activity Feed 
            <span className="ml-2 text-sm font-normal text-gray-500">
              ({filteredEvents.length} events)
            </span>
          </h2>
          <button 
            onClick={() => {
              setEvents([]);
              eventIdsRef.current.clear();
            }}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            Clear Feed
          </button>
        </div>

        <FeedList events={filteredEvents} />
      </main>
    </div>
  );
}
