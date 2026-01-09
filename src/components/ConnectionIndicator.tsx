import { ConnectionStatus } from "@/types";
import { cn } from "@/lib/utils";
import { Circle, RefreshCw, Wifi, WifiOff } from "lucide-react";

interface ConnectionIndicatorProps {
  status: ConnectionStatus;
}

export function ConnectionIndicator({ status }: ConnectionIndicatorProps) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm">
      {status === 'connected' && <Wifi className="w-4 h-4 text-green-500" />}
      {status === 'connecting' && <RefreshCw className="w-4 h-4 text-blue-500 animate-spin" />}
      {status === 'reconnecting' && <RefreshCw className="w-4 h-4 text-amber-500 animate-spin" />}
      {status === 'disconnected' && <WifiOff className="w-4 h-4 text-red-500" />}
      
      <span className={cn(
        "text-sm font-medium",
        status === 'connected' && "text-green-700",
        status === 'connecting' && "text-blue-700",
        status === 'reconnecting' && "text-amber-700",
        status === 'disconnected' && "text-red-700",
      )}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    </div>
  );
}
