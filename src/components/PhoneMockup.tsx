import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, Phone, Video, MoreVertical, Send, Smile, 
  Paperclip, Camera, Mic, CheckCheck, Lock, Sparkles, AlertCircle,
  Pin, X, ChevronLeft, ChevronRight
} from 'lucide-react';
import { Message, VisualPanel } from '../types';

interface PhoneMockupProps {
  messages: Message[];
  isTyping: boolean;
  onSendMessage: (text: string) => void;
  onActionButtonClick: (actionText: string, visualPanel: VisualPanel) => void;
  onTogglePin: (id: string) => void;
}

export default function PhoneMockup({ 
  messages, 
  isTyping, 
  onSendMessage, 
  onActionButtonClick,
  onTogglePin
}: PhoneMockupProps) {
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const pinnedMessages = messages.filter(m => m.pinned);
  const [activePinIndex, setActivePinIndex] = useState(0);

  // Keep index within bounds if message is unpinned
  useEffect(() => {
    if (activePinIndex >= pinnedMessages.length && pinnedMessages.length > 0) {
      setActivePinIndex(pinnedMessages.length - 1);
    }
  }, [pinnedMessages.length, activePinIndex]);

  const scrollToMessage = (msgId: string) => {
    const el = document.getElementById(`msg-${msgId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Visual highlight animation/flash
      el.classList.add('ring-4', 'ring-blue-500/50', 'bg-blue-50/10', 'scale-[1.02]');
      setTimeout(() => {
        el.classList.remove('ring-4', 'ring-blue-500/50', 'bg-blue-50/10', 'scale-[1.02]');
      }, 1500);
    }
  };

  // Auto-scroll to bottom of chat when new message arrives or typing changes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  // Helper to format WhatsApp markdown
  const formatWAMarkdown = (text: string) => {
    if (!text) return '';
    
    // Escaping simple HTML injection
    let formatted = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Replace *bold* with <strong>
    formatted = formatted.replace(/\*(.*?)\*/g, '<strong class="font-bold text-gray-900 dark:text-white">$1</strong>');
    
    // Replace _italics_ with <em>
    formatted = formatted.replace(/_(.*?)_/g, '<em class="italic">$1</em>');
    
    // Replace ~strikethrough~ with <del>
    formatted = formatted.replace(/~(.*?)~/g, '<del class="line-through text-gray-400">$1</del>');
    
    // Replace `code` with <code class="font-mono bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs text-rose-500">
    formatted = formatted.replace(/`(.*?)`/g, '<code class="font-mono bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs text-rose-500">$1</code>');

    // Replace linebreaks with <br />
    formatted = formatted.replace(/\n/g, '<br />');

    return <span dangerouslySetInnerHTML={{ __html: formatted }} />;
  };

  return (
    <div id="phone-container" className="relative w-full max-w-[380px] h-[710px] bg-white rounded-[48px] border-[12px] border-slate-900 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] flex flex-col overflow-hidden relative">
      
      {/* Phone top status bar */}
      <div className="bg-[#075E54] text-white pt-6 pb-2 px-8 flex justify-between items-center text-xs font-semibold z-40 select-none shrink-0">
        <span>9:41</span>
        <div className="flex space-x-1 items-center">
          <div className="w-2 h-2 rounded-full bg-white opacity-25"></div>
          <div className="w-2 h-2 rounded-full bg-white opacity-40"></div>
          <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
        </div>
      </div>

      {/* WhatsApp Chat Header */}
      <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between shadow-md z-40 shrink-0">
        <div className="flex items-center space-x-3 max-w-[70%]">
          <button className="p-1 hover:bg-[#054c43] rounded-full transition-colors -ml-1">
            <ArrowLeft size={18} />
          </button>
          
          {/* Avatar with live official badge */}
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center overflow-hidden border border-white/30 shrink-0 shadow-inner">
              <div className="w-8 h-8 bg-gradient-to-tr from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white animate-pulse" />
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#075E54]"></div>
          </div>

          <div className="truncate pl-1">
            <h3 className="font-bold text-sm leading-tight">Copilot Business</h3>
            <span className="text-[10px] opacity-70 block truncate">
              Online • Official Account
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-white">
          <button className="p-1.5 hover:bg-[#054c43] rounded-full transition-colors">
            <Video size={18} />
          </button>
          <button className="p-1.5 hover:bg-[#054c43] rounded-full transition-colors">
            <Phone size={16} />
          </button>
          <button className="p-1.5 hover:bg-[#054c43] rounded-full transition-colors">
            <MoreVertical size={16} />
          </button>
        </div>
      </div>

      {/* Pinned Messages Indicator Bar */}
      {pinnedMessages.length > 0 && (() => {
        const currentPinned = pinnedMessages[activePinIndex] || pinnedMessages[0];
        return (
          <div 
            className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 py-2 px-4 flex items-center justify-between z-30 shadow-xs shrink-0 select-none animate-fade-in"
          >
            <div 
              className="flex items-center space-x-2.5 min-w-0 flex-1 cursor-pointer group/pin" 
              onClick={() => scrollToMessage(currentPinned.id)}
            >
              <Pin size={12} className="text-blue-500 fill-current shrink-0 transform rotate-45 group-hover/pin:scale-110 transition-transform" />
              <div className="min-w-0 pr-2">
                <p className="text-[9px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1">
                  <span>Pinned Message</span>
                  {pinnedMessages.length > 1 && (
                    <span className="text-slate-450 dark:text-slate-500 font-medium font-mono">({activePinIndex + 1}/{pinnedMessages.length})</span>
                  )}
                </p>
                <p className="text-xs text-slate-750 dark:text-slate-200 truncate font-medium">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {currentPinned.sender === 'user' ? 'You' : 'Copilot'}:
                  </span>{' '}
                  {currentPinned.text.replace(/\*(.*?)\*/g, '$1')}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1.5 shrink-0">
              {pinnedMessages.length > 1 && (
                <div className="flex bg-slate-200/60 dark:bg-slate-700/60 rounded-md p-0.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePinIndex((prev) => (prev - 1 + pinnedMessages.length) % pinnedMessages.length);
                    }}
                    className="p-1 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-250 rounded hover:bg-white dark:hover:bg-slate-600 transition cursor-pointer"
                  >
                    <ChevronLeft size={10} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePinIndex((prev) => (prev + 1) % pinnedMessages.length);
                    }}
                    className="p-1 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-250 rounded hover:bg-white dark:hover:bg-slate-600 transition cursor-pointer"
                  >
                    <ChevronRight size={10} />
                  </button>
                </div>
              )}
              <button 
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onTogglePin(currentPinned.id);
                }}
                className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/40 p-1.5 rounded-full transition cursor-pointer"
                title="Unpin message"
              >
                <X size={13} />
              </button>
            </div>
          </div>
        );
      })()}

      {/* WhatsApp Chat Area / Scroll container */}
      <div 
        id="chat-messages-container"
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4 relative"
        style={{
          backgroundColor: '#E5DDD5',
        }}
      >
        {/* Doodle Background Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>

        {/* Date Marker */}
        <div className="flex justify-center my-1 select-none z-10 relative">
          <div className="bg-[#D1E9FF] text-[10px] text-slate-700 px-3 py-1 rounded-md uppercase font-bold tracking-tight shadow-sm">
            Today
          </div>
        </div>

        {/* List of Messages */}
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const isSystem = msg.sender === 'system';

          if (isSystem) {
            return (
              <div key={msg.id} className="flex justify-center my-1 z-10 relative select-none animate-fade-in">
                <div className="bg-[#ffe596] text-[#3b3522] text-[11px] px-3 py-1.5 rounded-lg shadow-xs max-w-[90%] text-center leading-relaxed flex items-start space-x-1 border border-[#f0d588]">
                  <Lock size={12} className="shrink-0 mt-0.5 text-amber-800" />
                  <span>{msg.text.replace('🔒 ', '').replace('❌ ', '')}</span>
                </div>
              </div>
            );
          }

          return (
            <div 
              key={msg.id} 
              id={`msg-${msg.id}`}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1 z-10 relative group/msg transition-all duration-300`}
            >
              <div 
                className={`relative max-w-[88%] rounded-xl px-3.5 py-2.5 pr-8 shadow-xs text-[13px] leading-relaxed text-slate-800 select-text ${
                  isUser 
                    ? 'bg-[#DCF8C6] text-slate-900 rounded-tr-none' 
                    : 'bg-white text-slate-900 rounded-tl-none'
                }`}
              >
                {/* Visual arrow on WhatsApp bubble */}
                <div 
                  className={`absolute top-0 w-2.5 h-3 overflow-hidden ${
                    isUser ? '-right-2' : '-left-2'
                  }`}
                >
                  <div 
                    className={`w-4 h-4 transform rotate-45 ${
                      isUser ? 'bg-[#DCF8C6] origin-top-left' : 'bg-white origin-top-right'
                    }`}
                  ></div>
                </div>

                {/* Inline Pin Button */}
                <button
                  type="button"
                  onClick={() => onTogglePin(msg.id)}
                  title={msg.pinned ? "Unpin message" : "Pin message"}
                  className={`absolute top-1.5 right-1.5 p-1 rounded-md transition-all cursor-pointer ${
                    msg.pinned 
                      ? 'text-blue-600 bg-blue-50/80 dark:bg-slate-700 opacity-100' 
                      : 'text-slate-350 hover:text-slate-650 dark:hover:text-slate-300 hover:bg-slate-100/50 opacity-0 group-hover/msg:opacity-100 focus:opacity-100'
                  }`}
                >
                  <Pin size={10} className={msg.pinned ? "fill-current" : ""} />
                </button>

                <div className="break-words">
                  {!isUser && msg.id !== 'welcome' && (
                    <p className="text-xs font-semibold text-blue-600 mb-1 flex items-center">
                      <Sparkles className="w-3.5 h-3.5 mr-1" />
                      <span>Analysis Complete</span>
                    </p>
                  )}
                  {formatWAMarkdown(msg.text)}
                </div>

                {/* Bubble Timestamp and Read Receipts */}
                <div className="flex items-center justify-end space-x-1 mt-1 text-[9px] text-slate-400 font-medium select-none">
                  <span>{msg.timestamp}</span>
                  {isUser && (
                    <span className="text-blue-500 font-semibold text-xs ml-0.5 leading-none">✓✓</span>
                  )}
                </div>
              </div>

              {/* Dynamic Action Buttons on Copilot response under Professional Polish mockup theme */}
              {!isUser && msg.actions && msg.actions.length > 0 && (
                <div className="grid grid-cols-2 gap-2 w-full max-w-[90%] mt-2 pl-1 z-10">
                  {msg.actions.map((action, i) => {
                    // last button in odd arrays span full width and gets background slate-900 style
                    const isLast = i === msg.actions.length - 1 && msg.actions.length % 2 === 1;
                    return (
                      <button
                        key={i}
                        onClick={() => onActionButtonClick(action, msg.visualPanel || { type: 'document', title: action, data: {} })}
                        className={`py-2 text-[10px] font-bold rounded-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-center shadow-xs cursor-pointer ${
                          isLast 
                            ? 'col-span-2 bg-slate-900 text-white hover:bg-slate-800' 
                            : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-100'
                        }`}
                      >
                        {action}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Bouncing Dots Typing Indicator */}
        {isTyping && (
          <div className="flex items-start space-x-1 z-10 relative">
            <div className="relative max-w-[70%] bg-white rounded-lg px-3.5 py-2.5 shadow-sm rounded-tl-none text-xs text-gray-400">
              {/* Triangle pointer */}
              <div className="absolute top-0 -left-2 w-2.5 h-3 overflow-hidden">
                <div className="w-4 h-4 transform rotate-45 bg-white origin-top-right"></div>
              </div>
              
              <div className="flex items-center space-x-1 font-medium select-none text-blue-600">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                <span className="ml-1 text-[10px]">Processing request...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* WhatsApp Message Input Bar */}
      <form onSubmit={handleSend} className="bg-[#F0F0F0] p-3 flex items-center space-x-2 z-40 border-t border-slate-200 shrink-0">
        <div className="flex-1 bg-white rounded-full px-4 py-2 flex items-center space-x-2 shadow-inner">
          <button type="button" className="text-gray-400 hover:text-gray-600 p-0.5 rounded-full transition-colors">
            <Smile size={18} />
          </button>
          
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isTyping}
            placeholder={isTyping ? "Please wait..." : "Type a command..."}
            className="flex-1 text-xs focus:outline-none text-slate-800 placeholder-slate-400 bg-transparent disabled:bg-transparent"
          />
          
          <button type="button" className="text-gray-400 hover:text-gray-600 p-0.5 rounded-full transition-colors rotate-45">
            <Paperclip size={16} />
          </button>
        </div>

        {inputText.trim() ? (
          <button
            type="submit"
            disabled={isTyping}
            className="w-10 h-10 bg-[#075E54] hover:bg-[#054c43] disabled:bg-slate-300 text-white rounded-full flex items-center justify-center shadow-md transition-colors shrink-0"
          >
            <Send size={16} className="transform rotate-90 ml-0.5" />
          </button>
        ) : (
          <button
            type="button"
            className="w-10 h-10 bg-[#075E54] hover:bg-[#054c43] text-white rounded-full flex items-center justify-center shadow-md transition-colors shrink-0"
          >
            <Mic size={16} />
          </button>
        )}
      </form>

      {/* Decorative Home Indicator Bar for iOS screen */}
      <div className="bg-[#F0F0F0] flex justify-center pb-2 pt-1 z-40 select-none shrink-0">
        <div className="w-24 h-1 bg-slate-300 rounded-full"></div>
      </div>
    </div>
  );
}
