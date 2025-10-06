import { Send, Bot, User } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { ChatMessage } from "./chatAssistant.types";


interface ChatWindowProps {
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
  isLoading?: boolean;
}

export default function ChatWindow({
                                     messages,
                                     onSendMessage,
                                     isLoading = false,
                                   }: ChatWindowProps) {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue.trim());
      setInputValue('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-gradient-to-br from-[#E5E5E5] to-[#87CEEB]/20">
      { messages.length === 0 ? (
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center max-w-2xl">
            <div
              className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center"
              style={ {
                background: 'linear-gradient(135deg, #4A7C59, #87CEEB)',
              } }
            >
              <Bot size={ 48 } className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-[#333333] mb-4">
              Welcome to Food Storage Assistant
            </h1>
            <p className="text-lg text-[#666666] leading-relaxed mb-8">
              I'm here to help you manage your food storage, track expiration
              dates, and provide nutritional insights. Start a conversation by
              asking me anything!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="p-4 rounded-xl bg-white/50 border-2 border-[#4A7C59]/10">
                <h3 className="font-semibold text-[#4A7C59] mb-2">
                  Track Your Food
                </h3>
                <p className="text-sm text-[#666666]">
                  Add items and I'll help you monitor expiration dates
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/50 border-2 border-[#4A7C59]/10">
                <h3 className="font-semibold text-[#4A7C59] mb-2">
                  Nutrition Insights
                </h3>
                <p className="text-sm text-[#666666]">
                  Get detailed macro and calorie information
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          { messages.map((message) => (
            <div
              key={ message.id }
              className={ `flex gap-4 ${
                message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
              }` }
            >
              <div
                className={ `flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  message.role === 'user'
                    ? 'bg-[#87CEEB]'
                    : 'bg-gradient-to-br from-[#4A7C59] to-[#87CEEB]'
                }` }
              >
                { message.role === 'user' ? (
                  <User size={ 20 } className="text-white" />
                ) : (
                  <Bot size={ 20 } className="text-white" />
                ) }
              </div>
              <div
                className={ `flex-1 max-w-3xl ${
                  message.role === 'user' ? 'items-end' : 'items-start'
                } flex flex-col` }
              >
                <div
                  className={ `px-6 py-4 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-white border-2 border-[#87CEEB]/20'
                      : 'bg-white border-2 border-[#4A7C59]/10'
                  } shadow-md` }
                >
                  <p className="text-[#333333] leading-relaxed whitespace-pre-wrap">
                    { message.content }
                  </p>
                </div>
                <span className="text-xs text-[#999999] mt-2 px-2">
                  { formatTime(message.createdAt) }
                </span>
              </div>
            </div>
          )) }
          { isLoading && (
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-[#4A7C59] to-[#87CEEB]">
                <Bot size={ 20 } className="text-white" />
              </div>
              <div className="flex-1 max-w-3xl">
                <div className="px-6 py-4 rounded-2xl bg-white border-2 border-[#4A7C59]/10 shadow-md">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-[#4A7C59] rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-[#4A7C59] rounded-full animate-bounce"
                      style={ { animationDelay: '0.2s' } }
                    ></div>
                    <div
                      className="w-2 h-2 bg-[#4A7C59] rounded-full animate-bounce"
                      style={ { animationDelay: '0.4s' } }
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ) }
          <div ref={ messagesEndRef } />
        </div>
      ) }

      <div className="p-6 bg-white/80 backdrop-blur-sm border-t-2 border-[#E5E5E5]">
        <form onSubmit={ handleSubmit } className="max-w-4xl mx-auto">
          <div className="flex gap-4 items-end">
            <div className="flex-1 relative">
              <textarea
                ref={ textareaRef }
                value={ inputValue }
                onChange={ handleInput }
                onKeyDown={ handleKeyDown }
                placeholder="Ask me anything about your food storage..."
                disabled={ isLoading }
                rows={ 1 }
                className="w-full px-6 py-4 rounded-2xl border-2 border-[#E5E5E5] focus:border-[#4A7C59] focus:outline-none focus:ring-4 focus:ring-[#4A7C59]/10 resize-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                style={ { minHeight: '56px', maxHeight: '200px' } }
              />
            </div>
            <button
              type="submit"
              disabled={ !inputValue.trim() || isLoading }
              className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-white transition-all duration-200 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={ {
                background: 'linear-gradient(135deg, #4A7C59, #87CEEB)',
              } }
            >
              <Send size={ 20 } />
            </button>
          </div>
          <p className="text-xs text-[#999999] mt-3 text-center">
            Press Enter to send, Shift + Enter for new line
          </p>
        </form>
      </div>
    </div>
  );
}