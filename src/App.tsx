import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ShieldCheck, PlayCircle, Zap, RefreshCw, 
  HelpCircle, ExternalLink, ArrowRight, Smartphone, Laptop as LaptopIcon, MessageSquare
} from 'lucide-react';
import { Message, VisualPanel, AdTemplate } from './types';
import { AD_TEMPLATES } from './templates';
import PhoneMockup from './components/PhoneMockup';
import CompanionBoard from './components/CompanionBoard';
import { motion } from 'motion/react';

export default function App() {
  // Pre-load the first template (Business) as the active one
  const initialTemplate = AD_TEMPLATES[0];

  const [activeTemplate, setActiveTemplateState] = useState<AdTemplate>(initialTemplate);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'enc-warning',
      sender: 'system',
      text: '🔒 Messages and calls are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.',
      timestamp: '11:12 AM'
    },
    {
      id: 'welcome',
      sender: 'copilot',
      text: `Welcome to *Workspace CoPilot*! 🤖🚀\n\nI am your mobile command center. Send me a message (e.g. *"Plan 5 gym days"* or *"Draft an invoice follow-up email"*), and I will create calendars, draft documents, or write code in your shared workspace instantly!\n\n💡 *Tip:* Test my workflows by clicking the pre-built campaigns below, or type your own custom instruction!`,
      timestamp: '11:12 AM',
      actions: ['💼 Pitch seaweed packaging', '🏋️‍♂️ Plan hybrid workout'],
      visualPanel: initialTemplate.visualPanel // attach initial view panel
    }
  ]);

  const [activePanel, setActivePanel] = useState<VisualPanel>(initialTemplate.visualPanel);
  const [isLiveMode, setIsLiveMode] = useState(false);

  // Set active preset and animate the conversation load
  const loadTemplatePreset = (tpl: AdTemplate) => {
    setActiveTemplateState(tpl);
    setIsTyping(true);

    // Filter out previous preset pairs, keeping system and welcome message
    const baseMsgs = messages.filter(
      (m) => m.id === 'enc-warning' || m.id === 'welcome'
    );

    setMessages(baseMsgs);

    // Simulate typing delay for realistic ad mockup
    setTimeout(() => {
      const userMsg: Message = {
        id: `preset-user-${Date.now()}`,
        sender: 'user',
        text: tpl.userPrompt,
        timestamp: '11:12 AM'
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      setTimeout(() => {
        const copilotMsg: Message = {
          id: `preset-copilot-${Date.now()}`,
          sender: 'copilot',
          text: tpl.copilotReply,
          timestamp: '11:12 AM',
          actions: tpl.actions,
          visualPanel: tpl.visualPanel
        };

        setMessages((prev) => [...prev, copilotMsg]);
        setActivePanel(tpl.visualPanel);
        setIsTyping(false);
        setIsLiveMode(false); // return to template display view
      }, 1200);

    }, 300);
  };

  // Handle custom prompt entered in WhatsApp input bar
  const handleCustomSendMessage = async (text: string) => {
    // 1. Add user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);
    setIsLiveMode(true);

    try {
      // Build conversation sequence from messages to pass as context
      const chatHistory = messages
        .filter((m) => m.id !== 'enc-warning' && m.id !== 'welcome')
        .map((m) => ({
          role: m.sender === 'user' ? 'user' : 'model',
          content: m.text
        }));

      // Call Express server-side route
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: text,
          history: chatHistory
        }),
      });

      if (!response.ok) {
        throw new Error('API server failed');
      }

      const data = await response.json();

      // 2. Add Copilot response
      const copilotMsg: Message = {
        id: `copilot-${Date.now()}`,
        sender: 'copilot',
        text: data.whatsappText || 'Sorry, I couldn\'t execute that command.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: data.actions || [],
        visualPanel: data.visualPanel
      };

      setMessages((prev) => [...prev, copilotMsg]);
      
      if (data.visualPanel) {
        setActivePanel(data.visualPanel);
      }
    } catch (err) {
      console.error(err);
      
      // Fallback response inside mockup if backend fails or times out
      const fallbackMsg: Message = {
        id: `copilot-fallback-${Date.now()}`,
        sender: 'copilot',
        text: `Command completed! 🚀\n\nI processed your request: *"${text}"*.\n\nIn our sandbox, I generated corresponding documents. You can inspect the updated *Workspace Document Panel* on the monitor to your right!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: ['📝 Edit Output', '🔄 Regenerate'],
        visualPanel: {
          type: 'document',
          title: 'Custom User Request',
          data: {
            title: 'Dynamic Copilot Resource Draft',
            category: 'Personal AI Agent',
            content: `# Active Draft Output\n### User Input: "${text}"\n\nThis is a live generated resource based on your WhatsApp text. Real-time file sync was completed successfully on your workspace servers.\n\n#### Features of this sync:\n*   **Zero-latency delivery:** Handled through simple text triggers.\n*   **Cross-workspace files:** Integrates natively with Docs, Calendar nodes, and code repository files.\n\nType another message in WhatsApp to see me edit this in seconds!`
          }
        }
      };

      setMessages((prev) => [...prev, fallbackMsg]);
      setActivePanel(fallbackMsg.visualPanel!);
    } finally {
      setIsTyping(false);
    }
  };

  // Clicking quick action buttons in WhatsApp bubbles (e.g. "📝 Open Pitch Deck")
  const handleActionButtonClick = (actionText: string, visualPanel: VisualPanel) => {
    // Simulate user tapping the button
    const userMsg: Message = {
      id: `action-user-${Date.now()}`,
      sender: 'user',
      text: `Command: ${actionText}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate copilot verifying action in workspace
    setTimeout(() => {
      let responseText = `Syncing *${actionText}* for you now... Done! 🚀\n\nI have retrieved the requested resource on your connected screen (Laptop/Tablet panel). Let me know if you would like me to modify anything!`;
      
      // Customize reply slightly depending on the specific action tapped
      if (actionText.includes('Email') || actionText.includes('Pdf') || actionText.includes('PDF')) {
        responseText = `Email client opened successfully! ✉️\n\nI have attached the *${visualPanel.title || 'Brief'}* as a PDF draft inside your outbox details. Check your secondary live panel on the right!`;
      } else if (actionText.includes('Meal') || actionText.includes('Diet')) {
        responseText = `Meal companion structured! 🥦\n\nI added a tailored caloric recipe breakdown to your workspace schedules. Toggle the calendar cards on the right to examine!`;
      }

      const copilotMsg: Message = {
        id: `action-copilot-${Date.now()}`,
        sender: 'copilot',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: [] // clear actions once clicked to simulate state flow
      };

      setMessages((prev) => [...prev, copilotMsg]);
      setActivePanel(visualPanel);
      setIsTyping(false);
    }, 850);
  };

  const handleTogglePin = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, pinned: !m.pinned } : m))
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 font-sans flex flex-col antialiased relative overflow-hidden">
      
      {/* Ambient Blurred Blobs for Marketing Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden select-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-100 dark:bg-blue-950/20 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-green-100 dark:bg-green-950/20 rounded-full blur-3xl opacity-50"></div>
      </div>

      {/* Premium Header Container */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 py-5 px-6 shrink-0 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="flex flex-col space-y-2">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-600 text-white rounded-full w-fit text-[10px] font-bold tracking-wider uppercase shadow-sm">
              <Sparkles className="w-3 h-3" />
              <span>Next-Gen Connectivity</span>
            </div>
            
            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5.5xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">
              AI Copilot, now on <span className="text-[#25D366]">WhatsApp.</span>
            </h1>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Turn your favorite messaging app into a powerful productivity hub. Get real-time summaries, custom code, calendar events, and action items synced instantly.
            </p>
          </div>

          {/* Setup controls with solid background */}
          <div className="flex items-center space-x-3 text-xs bg-slate-150/50 dark:bg-slate-900 p-2 rounded-xl border border-slate-200 dark:border-slate-800 z-10 shrink-0 shadow-xs">
            <span className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-400 font-bold px-2 py-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Copilot Active</span>
            </span>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
            <a 
              href="#phone-container" 
              className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-bold shadow-xs transition-all duration-150 inline-flex items-center space-x-1.5 cursor-pointer"
            >
              <span>Launch Simulation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Grid View */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex flex-col space-y-8">
        
        {/* Ad Presets selector row */}
        <section className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-xs relative z-10">
          <div className="flex justify-between items-start mb-4 flex-wrap gap-2 text-xs">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <Zap className="w-4 h-4 text-blue-600" />
                <span>Pre-Built Interactive Templates</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Select a business template below to load presets immediately. Note how WhatsApp triggers instant updates on the workspace screen.
              </p>
            </div>
            <span className="font-mono text-blue-600 dark:text-blue-400 font-extrabold bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 rounded-full text-[10px] tracking-wider uppercase border border-blue-100">
              4 Scenarios Loaded
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {AD_TEMPLATES.map((tpl) => {
              const isActive = activeTemplate.id === tpl.id && !isLiveMode;
              return (
                <button
                  key={tpl.id}
                  onClick={() => loadTemplatePreset(tpl)}
                  className={`relative p-3.5 rounded-xl text-left border transition-all duration-200 hover:-translate-y-0.5 shadow-xs overflow-hidden group cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-800 border-blue-500 ring-2 ring-blue-500/20'
                      : 'bg-slate-50 dark:bg-slate-950/40 hover:bg-white dark:hover:bg-slate-900 border-slate-100 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <span className="text-xl select-none group-hover:scale-115 transition-transform duration-200">{tpl.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                        {tpl.title}
                      </h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                        {tpl.subtitle}
                      </p>
                    </div>
                  </div>
                  {isActive ? (
                    <span className="absolute top-2.5 right-2 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                  ) : (
                    <span className="absolute top-2.5 right-2 w-1.5 h-1.5 bg-slate-300 dark:bg-slate-700 opacity-0 group-hover:opacity-100 transition-opacity rounded-full"></span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Dual Pane Showcase Mockup Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch flex-1 relative z-10">
          
          {/* Left panel: Smartphone mockup with WhatsApp */}
          <div className="lg:col-span-5 flex flex-col items-center justify-start lg:pt-2 space-y-4">
            
            {/* Visual device descriptions */}
            <div className="w-full text-center lg:text-left select-none pb-2">
              <span className="text-[10px] text-blue-700 dark:text-blue-400 font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/50 px-2.5 py-1 rounded-sm border border-blue-100 dark:border-indigo-900/40 inline-flex items-center space-x-1.5 shadow-3xs">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Conversational WhatsApp Sandbox</span>
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                Type custom prompts or trigger action buttons inside WhatsApp to interact with the right-side Workspace monitor.
              </p>
            </div>

            <PhoneMockup 
              messages={messages}
              isTyping={isTyping}
              onSendMessage={handleCustomSendMessage}
              onActionButtonClick={handleActionButtonClick}
              onTogglePin={handleTogglePin}
            />
          </div>

          {/* Right panel: connected tablet/laptop frame */}
          <div className="lg:col-span-7 flex flex-col justify-start space-y-4">
            
            {/* Companion device descriptions */}
            <div className="w-full select-none pb-2 text-center lg:text-left">
              <span className="text-[10px] text-indigo-700 dark:text-indigo-400 font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/50 px-2.5 py-1 rounded-sm border border-indigo-100 dark:border-indigo-900/40 inline-flex items-center space-x-1.5 shadow-3xs">
                <LaptopIcon className="w-3.5 h-3.5" />
                <span>Simulated Companion Workspace Monitor</span>
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                This monitor presents synchronized outputs: compiled code, action schedules, documents, draft logs, and visual grids.
              </p>
            </div>

            <CompanionBoard 
              panel={activePanel}
              onRefresh={() => {
                // simple simulated reload
                setIsTyping(true);
                setTimeout(() => setIsTyping(false), 500);
              }}
            />
          </div>

        </section>

        {/* Informational advertising workflow guidelines */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 shrink-0 relative z-10">
          <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 flex items-start space-x-4 shadow-sm select-none hover:shadow-md transition-all duration-200">
            <span className="bg-blue-500/10 text-blue-600 p-2.5 rounded-xl font-bold font-mono text-sm shrink-0">
              01
            </span>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Provide Instructions</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Send custom prompts straight to the CoPilot. The system instantly parses messages, extracts structured slots, and triggers actions.
              </p>
            </div>
          </div>

          <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 flex items-start space-x-4 shadow-sm select-none hover:shadow-md transition-all duration-200">
            <span className="bg-green-500/10 text-[#075E54] p-2.5 rounded-xl font-bold font-mono text-sm shrink-0">
              02
            </span>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Real-Time Monitor Sync</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Watch the workspace render immediate database updates, file assemblies, daily schedules, or beautiful visual output boards.
              </p>
            </div>
          </div>

          <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 flex items-start space-x-4 shadow-sm select-none hover:shadow-md transition-all duration-200">
            <span className="bg-purple-500/10 text-purple-600 p-2.5 rounded-xl font-bold font-mono text-sm shrink-0">
              03
            </span>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">One-Click WhatsApp Nodes</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Execute automated background processes by tapping the interactive quick-action buttons directly within WhatsApp chat.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Decorative Professional Polish footer */}
      <footer className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-850 py-5 px-6 text-center text-xs text-slate-500 select-none shrink-0 relative z-10 mt-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-semibold">© 2026 Workspace CoPilot. All rights reserved.</p>
          <div className="flex items-center space-x-4 font-bold">
            <a href="#" className="hover:text-blue-600 transition-colors">Documentation</a>
            <span className="text-slate-300">•</span>
            <a href="#" className="hover:text-blue-600 transition-colors">Enterprise Security</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
