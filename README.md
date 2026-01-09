# Real-Time Multi-Feed Dashboard

A high-performance, real-time activity feed dashboard built with Next.js and TypeScript. This application consumes events from a mock WebSocket server and renders them in a scrollable feed with filtering, search, and resilience features.

## Features

- **Real-Time Updates**: Live events streamed via WebSocket.
- **Resilience**: Automatic reconnection with exponential backoff and error handling.
- **Performance**: Efficient deduplication of events using O(1) lookups.
- **Filtering & Search**: Client-side filtering by feed type and text search.
- **Connection Status**: Visual indicator of current WebSocket connection state.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

1. Clone the repository (if applicable) or navigate to the project directory.
2. Install dependencies:

```bash
npm install
```

### Running the Application

You need to run **both** the mock WebSocket server and the Next.js frontend.

1. **Start the Mock WebSocket Server:**

   Open a terminal and run:

   ```bash
   npm run server
   ```

   This will start the WebSocket server on `ws://localhost:4000`.

2. **Start the Frontend Application:**

   Open a separate terminal and run:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) (or the port shown in terminal) in your browser.

## Architecture & Decisions

### Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

### Key Implementation Details

- **WebSocket Hook (`useWebSocket`)**: 
  - Encapsulates connection logic, event listeners, and reconnection strategy.
  - Uses `useRef` to maintain stability of callbacks and prevent unnecessary re-connections.
  - Implements exponential backoff for reconnection attempts.

- **State Management**:
  - Uses `useState` for the event list and UI state.
  - Uses a `useRef<Set<string>>` for efficient O(1) duplicate detection to prevent rendering duplicate events with the same ID.

- **Mock Server**:
  - Simulates a real-world environment with random connection drops, duplicates, and malformed messages to test resilience.

## Project Structure

- `scripts/`: Contains the mock WebSocket server.
- `src/app/feed/`: Main dashboard page logic.
- `src/components/`: Reusable UI components.
- `src/hooks/`: Custom hooks (e.g., `useWebSocket`).
- `src/types/`: Shared TypeScript definitions.
