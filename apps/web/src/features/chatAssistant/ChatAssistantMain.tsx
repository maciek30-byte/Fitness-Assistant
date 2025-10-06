import { useEffect, useState } from "react";

import ChatWindow from "./ChatAssistant";
import ThreadHistory from "./ChatHistory";
import { ChatMessage, ChatThread } from "./chatAssistant.types";

export const ChatAssistantMain = () => {
  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const mockThread: ChatThread = {
      id: "1",
      userId: "demo-user",
      title: "Getting Started",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setThreads([mockThread]);
    setActiveThreadId("1");
  }, []);

  useEffect(() => {
    if (activeThreadId) {
      const threadMessages = messages.filter((msg) => msg.threadId === activeThreadId);
      setMessages(threadMessages);
    }
  }, [activeThreadId]);

  const handleNewThread = () => {
    const newThread: ChatThread = {
      id: Date.now().toString(),
      userId: "demo-user",
      title: "New Chat",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setThreads([newThread, ...threads]);
    setActiveThreadId(newThread.id);
    setMessages([]);
  };

  const handleThreadSelect = (threadId: string) => {
    setActiveThreadId(threadId);
    const threadMessages = messages.filter((msg) => msg.threadId === threadId);
    setMessages(threadMessages);
  };

  const handleDeleteThread = (threadId: string) => {
    setThreads(threads.filter((t) => t.id !== threadId));
    if (activeThreadId === threadId) {
      const remainingThreads = threads.filter((t) => t.id !== threadId);
      if (remainingThreads.length > 0) {
        setActiveThreadId(remainingThreads[0].id);
      } else {
        setActiveThreadId(null);
        setMessages([]);
      }
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!activeThreadId) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      threadId: activeThreadId,
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);

    const threadIndex = threads.findIndex((t) => t.id === activeThreadId);
    if (threadIndex !== -1) {
      const updatedThreads = [...threads];
      updatedThreads[threadIndex] = {
        ...updatedThreads[threadIndex],
        title: content.slice(0, 50) + (content.length > 50 ? "..." : ""),
        updatedAt: new Date().toISOString(),
      };
      setThreads(updatedThreads);
    }

    setIsLoading(true);

    setTimeout(() => {
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        threadId: activeThreadId,
        role: "assistant",
        content: `Hello! I'm your Food Storage Assistant. I can help you with:\n\n• Tracking food items and expiration dates\n• Providing nutritional information\n• Suggesting recipes based on your stored items\n• Managing your inventory efficiently\n\nYou asked: "${content}"\n\nThis is a demo response. Once connected to the database and AI, I'll provide personalized assistance for your food storage needs!`,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const activeMessages = messages.filter((msg) => msg.threadId === activeThreadId);

  return (
    <div className="flex h-screen overflow-hidden">
      <ThreadHistory threads={ threads } activeThreadId={ activeThreadId } onThreadSelect={ handleThreadSelect } onNewThread={ handleNewThread } onDeleteThread={ handleDeleteThread } />
      <ChatWindow messages={ activeMessages } onSendMessage={ handleSendMessage } isLoading={ isLoading } />
    </div>
  );
};
