import { WebSocketServer, WebSocket } from 'ws';

const port = process.env.PORT ? parseInt(process.env.PORT) : 4000;
const wss = new WebSocketServer({ port });

console.log(`Mock WebSocket Server started on port ${port}`);

const FEEDS = ['news', 'market', 'price'];

// Helper to generate random string
const randomString = (length: number) => Math.random().toString(36).substring(2, 2 + length);

// Helper to generate mock event
const generateEvent = (idOverride?: string) => {
  const feed = FEEDS[Math.floor(Math.random() * FEEDS.length)];
  return {
    id: idOverride || randomString(10),
    feed,
    ts: Date.now(),
    title: `Update from ${feed} - ${randomString(5)}`,
    body: `This is a detailed update body for the ${feed} event. content: ${randomString(20)}`,
  };
};

wss.on('connection', (ws: WebSocket) => {
  console.log('Client connected');

  const intervalId = setInterval(() => {
    // 10% chance to send malformed message
    if (Math.random() < 0.1) {
      ws.send('invalid json data');
      return;
    }

    // 10% chance to send duplicate event (reuse recent ID logic could be complex, 
    // but here we can just send the same event twice in quick succession or store last id)
    // For simplicity, I'll just send a normal event.
    // If we want to simulate duplicates, we can occasionally send the SAME event object again.
    
    const event = generateEvent();
    ws.send(JSON.stringify(event));

    // 5% chance to send a duplicate immediately
    if (Math.random() < 0.05) {
      setTimeout(() => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify(event));
        }
      }, 100);
    }

    // 5% chance to close connection unexpectedly
    if (Math.random() < 0.05) {
      console.log('Simulating connection drop');
      ws.close();
      clearInterval(intervalId);
    }

  }, 1000 + Math.random() * 2000); // Random interval 1-3s

  ws.on('close', () => {
    console.log('Client disconnected');
    clearInterval(intervalId);
  });
});
