import { useEffect, useRef, useState, useCallback } from 'react';
import { ConnectionStatus } from '@/types';

export function useWebSocket(url: string, onMessage: (data: unknown) => void) {
  const [status, setStatus] = useState<ConnectionStatus>('disconnected');
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const retryCountRef = useRef(0);
  
  // Use a ref for the callback to avoid re-triggering effects if it changes
  const onMessageRef = useRef(onMessage);
  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  const connect = useCallback(() => {
    // If already connected or connecting, don't do anything (unless we want to force reconnect)
    // But here we rely on cleanup to close previous one.
    
    // Clear any pending reconnect
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    try {
      setStatus((prev) => prev === 'connected' ? 'connected' : 'connecting');
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        setStatus('connected');
        retryCountRef.current = 0;
        console.log('WS Connected');
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (onMessageRef.current) {
            onMessageRef.current(data);
          }
        } catch (e) {
          console.error('Failed to parse WS message', e);
        }
      };

      ws.onclose = () => {
        console.log('WS Closed');
        setStatus('disconnected');
        // Trigger reconnect
        attemptReconnect();
      };

      ws.onerror = (error) => {
        console.error('WS Error', error);
        // Error usually leads to close, but if not, we might want to close manually
        // ws.close(); 
      };
    } catch (e) {
      console.error('WS Connection failed immediately', e);
      attemptReconnect();
    }
  }, [url]);

  const attemptReconnect = useCallback(() => {
    // We can update status to 'reconnecting' to show UI
    setStatus('reconnecting');
    
    const delay = Math.min(1000 * Math.pow(2, retryCountRef.current), 10000); // Max 10s for this demo
    console.log(`Reconnecting in ${delay}ms...`);
    
    reconnectTimeoutRef.current = setTimeout(() => {
      retryCountRef.current += 1;
      connect();
    }, delay);
  }, [connect]);

  useEffect(() => {
    connect();
    return () => {
      if (wsRef.current) {
        // Prevent reconnect on unmount
        wsRef.current.onclose = null;
        wsRef.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [connect]);

  return { status };
}
