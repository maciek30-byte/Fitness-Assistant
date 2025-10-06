import { MessageSquare, Plus, Trash2 } from "lucide-react";
import { ChatThread } from "./chatAssistant.types";


interface ThreadHistoryProps {
  threads: ChatThread[];
  activeThreadId: string | null;
  onThreadSelect: (threadId: string) => void;
  onNewThread: () => void;
  onDeleteThread: (threadId: string) => void;
}

export default function ThreadHistory({ threads, activeThreadId, onThreadSelect, onNewThread, onDeleteThread }: ThreadHistoryProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="w-80 bg-white border-r-2 border-[#E5E5E5] flex flex-col h-screen">
      <div className="p-6 border-b-2 border-[#E5E5E5]">
        <button
          onClick={onNewThread}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
          style={{
            background: "linear-gradient(135deg, #4A7C59, #87CEEB)",
          }}
        >
          <Plus size={20} />
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {threads.length === 0 ? (
          <div className="text-center py-12 text-[#999999]">
            <MessageSquare size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-sm">No conversations yet</p>
            <p className="text-xs mt-2">Start a new chat to begin</p>
          </div>
        ) : (
          threads.map((thread) => (
            <div
              key={thread.id}
              className={`group relative p-4 rounded-xl cursor-pointer transition-all duration-200 ${activeThreadId === thread.id ? "bg-[#4A7C59] bg-opacity-10 border-2 border-[#4A7C59] border-opacity-20" : "bg-[#F8F9FA] border-2 border-transparent hover:border-[#4A7C59] hover:border-opacity-10"}`}
              onClick={() => onThreadSelect(thread.id)}
            >
              <div className="flex items-start gap-3">
                <MessageSquare size={20} className={`flex-shrink-0 mt-0.5 ${activeThreadId === thread.id ? "text-[#4A7C59]" : "text-[#666666]"}`} />
                <div className="flex-1 min-w-0">
                  <h3 className={`text-sm font-medium truncate ${activeThreadId === thread.id ? "text-[#333333]" : "text-[#666666]"}`}>{thread.title}</h3>
                  <p className="text-xs text-[#999999] mt-1">{formatDate(thread.updatedAt)}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteThread(thread.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-[#FF6B6B] hover:bg-opacity-10 text-[#999999] hover:text-[#FF6B6B] transition-all duration-200"
                  aria-label="Delete thread"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-4 border-t-2 border-[#E5E5E5]">
        <div className="text-xs text-[#999999] text-center">Food Storage Assistant</div>
      </div>
    </div>
  );
}
