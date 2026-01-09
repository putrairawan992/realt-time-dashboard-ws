export type FeedType = 'news' | 'market' | 'price';

export interface BaseEvent {
  id: string;
  feed: FeedType;
  ts: number;
  title: string;
  body?: string;
}

export type ConnectionStatus = 'connecting' | 'connected' | 'disconnected' | 'reconnecting';
