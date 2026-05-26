import React, { useState } from 'react';
import { 
  Calendar, FileText, Code, Map, CheckCircle2, 
  Terminal, Globe, Shield, RefreshCw, Layers, Copy,
  ArrowRight, Download, Mail, ExternalLink, CalendarDays, Laptop
} from 'lucide-react';
import { VisualPanel } from '../types';

interface CompanionBoardProps {
  panel: VisualPanel;
  onRefresh?: () => void;
}

export default function CompanionBoard({ panel, onRefresh }: CompanionBoardProps) {
  const [copied, setCopied] = useState(false);
  const [mockSent, setMockSent] = useState(false);

  const handleCopyCode = (codeText: string) => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderPanelIcon = (type: string) => {
    switch (type) {
      case 'calendar': return <Calendar className="w-5 h-5 text-amber-500 animate-pulse" />;
      case 'document': return <FileText className="w-5 h-5 text-indigo-500" />;
      case 'code': return <Code className="w-5 h-5 text-rose-500" />;
      case 'travel': return <Map className="w-5 h-5 text-emerald-500" />;
      default: return <Layers className="w-5 h-5 text-teal-500" />;
    }
  };

  // Basic custom inline parser for companion panel rendering of Markdown
  const renderSimpleDocMarkdown = (content: string) => {
    if (!content) return null;
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      if (line.startsWith('# ')) {
        return <h2 key={idx} className="text-xl font-bold font-sans text-slate-900 mt-5 mb-2.5 pb-1 border-b border-slate-100">{line.replace('# ', '')}</h2>;
      }
      if (line.startsWith('## ')) {
        return <h3 key={idx} className="text-base font-semibold font-sans text-slate-800 mt-4 mb-2">{line.replace('## ', '')}</h3>;
      }
      if (line.startsWith('### ')) {
        return <h4 key={idx} className="text-sm font-medium font-sans text-indigo-600 mt-3 mb-1">{line.replace('### ', '')}</h4>;
      }
      if (line.startsWith('*   ') || line.startsWith('* ')) {
        const itemText = line.replace(/^\*\s+/, '');
        // Highlight bold in line
        return (
          <li key={idx} className="list-disc ml-5 text-xs text-slate-600 my-1 font-sans leading-relaxed">
            {parseInlineBold(itemText)}
          </li>
        );
      }
      if (line.startsWith('1.  ') || line.startsWith('1. ')) {
        const itemText = line.replace(/^\d+\.\s+/, '');
        return (
          <li key={idx} className="list-decimal ml-5 text-xs text-slate-600 my-1 font-sans leading-relaxed">
            {parseInlineBold(itemText)}
          </li>
        );
      }
      if (line.trim() === '') {
        return <div key={idx} className="h-2" />;
      }
      return <p key={idx} className="text-xs text-slate-600 my-2 leading-relaxed font-sans">{parseInlineBold(line)}</p>;
    });
  };

  const parseInlineBold = (text: string) => {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="font-semibold text-slate-900">{part}</strong>;
      }
      // Check for inline italic or code as well
      let segment = part;
      if (segment.includes('*')) {
        const subParts = segment.split(/\*(.*?)\*/g);
        return subParts.map((sub, j) => j % 2 === 1 ? <strong key={j} className="font-semibold text-slate-900">{sub}</strong> : sub);
      }
      return segment;
    });
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center p-2 lg:p-4">
      {/* Laptop / Monitor Framework Container */}
      <div className="relative w-full max-w-[850px] bg-slate-950 rounded-2xl shadow-2xl p-3 border-[6px] border-slate-800 flex flex-col aspect-[4/3] sm:aspect-[16/10] md:h-[620px] overflow-hidden">
        
        {/* Device camera dot and screen glare */}
        <div className="absolute top-1.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-slate-700 rounded-full z-20"></div>
        
        {/* Workspace Desktop Top Bar */}
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 text-[11px] font-mono select-none px-1">
          {/* Windows/Mac Mock Circles */}
          <div className="flex items-center space-x-1.5 w-[20%]">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
          </div>

          {/* Sync status pills */}
          <div className="flex items-center space-x-1.5 bg-slate-900 px-3 py-1 rounded-full text-[10px] text-teal-400 border border-slate-800">
            <Laptop className="w-3.5 h-3.5" />
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
            <span className="font-semibold tracking-wide uppercase">WhatsApp Synced Workspace</span>
          </div>

          <div className="text-slate-500 text-right w-[20%] truncate">
            vault-v2.1
          </div>
        </div>

        {/* Workspace Body Grid */}
        <div className="flex-1 bg-slate-900 flex overflow-hidden">
          
          {/* Narrow Left Rails - File list & Active markers */}
          <div className="w-12 bg-slate-950 flex flex-col items-center py-4 space-y-4 border-r border-slate-800 select-none">
            <button className={`p-2 rounded-lg transition-all ${panel.type === 'document' ? 'bg-indigo-600/25 text-indigo-400 border border-indigo-500/20' : 'text-slate-500 hover:text-slate-300'}`}>
              <FileText className="w-4 h-4" />
            </button>
            <button className={`p-2 rounded-lg transition-all ${panel.type === 'calendar' ? 'bg-amber-600/25 text-amber-500 border border-amber-500/20' : 'text-slate-500 hover:text-slate-300'}`}>
              <Calendar className="w-4 h-4" />
            </button>
            <button className={`p-2 rounded-lg transition-all ${panel.type === 'code' ? 'bg-rose-600/25 text-rose-400 border border-rose-500/20' : 'text-slate-500 hover:text-slate-300'}`}>
              <Code className="w-4 h-4" />
            </button>
            <button className={`p-2 rounded-lg transition-all ${panel.type === 'travel' ? 'bg-emerald-600/25 text-emerald-400 border border-emerald-500/20' : 'text-slate-500 hover:text-slate-300'}`}>
              <Map className="w-4 h-4" />
            </button>
            
            <div className="flex-1"></div>
            <div className="text-[9px] text-slate-600 font-bold tracking-widest uppercase rotate-90 mb-3 whitespace-nowrap">
              LIVE PREVIEW
            </div>
          </div>

          {/* Core Panel Content Screen */}
          <div className="flex-1 flex flex-col overflow-hidden bg-slate-900">
            
            {/* Folder / File path header breadcrumbs */}
            <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400 select-none">
              <div className="flex items-center space-x-1.5 font-mono truncate">
                <span className="text-slate-500">Workspace</span>
                <span>/</span>
                <span className="text-indigo-400 font-semibold">{panel.type === 'document' ? 'Documents' : panel.type === 'calendar' ? 'Schedules' : panel.type === 'code' ? 'Codebase' : 'Travels'}</span>
                <span>/</span>
                <span className="text-slate-250 truncate">{panel.title || 'untitled_draft'}</span>
              </div>
              <div className="flex items-center space-x-2 text-[10px] shrink-0">
                <span className="text-slate-500">Last update: Real-time</span>
                {onRefresh && (
                  <button onClick={onRefresh} className="hover:text-white transition-colors p-1 rounded hover:bg-slate-800">
                    <RefreshCw className="w-3 h-3 text-slate-400" />
                  </button>
                )}
              </div>
            </div>

            {/* Displaying actual output dynamic components */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              
              {/* Type 1: CALENDAR VIEW */}
              {panel.type === 'calendar' && panel.data && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex justify-between items-center bg-amber-500/10 border border-amber-500/20 p-3.5 rounded-lg">
                    <div className="flex items-center space-x-2.5">
                      <CalendarDays className="w-6 h-6 text-amber-500" />
                      <div>
                        <h4 className="text-xs font-semibold text-amber-500 uppercase tracking-widest">Active Calendar Instance</h4>
                        <p className="text-xs text-slate-300 font-medium">Automatic WhatsApp schedule creation successful.</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded font-mono">Sync Active</span>
                  </div>

                  {/* Calendar Weekly Grid List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-2">
                    {panel.data.events && panel.data.events.map((ev: any, index: number) => (
                      <div 
                        key={index}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 hover:border-amber-500/40 hover:bg-[#0c1221] transition-all duration-200 group flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-bold font-mono bg-[#feebc8] dark:bg-amber-950 text-amber-800 dark:text-amber-200 px-2.5 py-0.5 rounded-full uppercase">
                              {ev.day}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono tracking-wider">
                              {ev.time}
                            </span>
                          </div>
                          <h5 className="text-xs font-semibold text-slate-200 group-hover:text-amber-400 transition-colors">
                            {ev.title}
                          </h5>
                          <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed font-sans">
                            {ev.desc}
                          </p>
                        </div>

                        <div className="mt-3.5 pt-2 border-t border-slate-900 flex justify-between items-center text-[10px] text-slate-500">
                          <span className="flex items-center space-x-1">
                            <CheckCircle2 size={11} className="text-emerald-500" />
                            <span>Injected Natively</span>
                          </span>
                          <button className="text-xs text-amber-500 font-semibold hover:underline flex items-center space-x-0.5">
                            <span>Edit block</span>
                            <ArrowRight size={10} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Type 2: DOCUMENT VIEW */}
              {panel.type === 'document' && panel.data && (
                <div className="space-y-4 max-w-2xl mx-auto animate-fade-in">
                  {/* Document Control Actions toolbar */}
                  <div className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 flex items-center justify-between text-xs select-none">
                    <span className="text-slate-400 font-semibold text-[11px]">📝 Document Sync Editor</span>
                    <div className="flex items-center space-x-2.5">
                      <button 
                        onClick={() => setMockSent(true)}
                        className="text-[10px] font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded shadow-sm flex items-center space-x-1.5 hover:scale-[1.03] active:scale-[0.98] transition-all"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>{mockSent ? 'Simulated Sent!' : 'Email PDF Draft'}</span>
                      </button>
                      <button className="text-[10px] font-semibold bg-slate-800 hover:bg-slate-750 text-slate-300 px-3 py-1 rounded flex items-center space-x-1 border border-slate-700">
                        <Download className="w-3 h-3" />
                        <span>Save .DOCX</span>
                      </button>
                    </div>
                  </div>

                  {/* Elegant White Sheet / Mock Paper */}
                  <div className="bg-white text-slate-800 rounded-lg p-5 sm:p-7 shadow-xl border border-slate-200/20 max-h-[460px] overflow-y-auto font-serif">
                    <div className="mb-4 flex justify-between items-start border-b border-indigo-100 pb-2.5">
                      <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold font-sans">
                        {panel.data.category || 'Draft Workspace'}
                      </h3>
                      <span className="text-[10px] text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full font-semibold font-sans">
                        Generated via WhatsApp
                      </span>
                    </div>

                    <div className="prose prose-sm prose-slate max-w-none">
                      {renderSimpleDocMarkdown(panel.data.content)}
                    </div>
                  </div>
                </div>
              )}

              {/* Type 3: CODE VIEW */}
              {panel.type === 'code' && panel.data && (
                <div className="space-y-3.5 animate-fade-in font-mono">
                  <div className="flex justify-between items-center bg-slate-950 border border-slate-880 rounded-lg px-4 py-2 text-xs">
                    <div className="flex items-center space-x-2 text-slate-300">
                      <Terminal className="w-4 h-4 text-rose-500" />
                      <span className="font-semibold text-rose-400 text-[11px] uppercase tracking-wider">{panel.data.filename || 'script.ts'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleCopyCode(panel.data.code)}
                        className="text-[10px] bg-slate-800 text-slate-300 hover:bg-slate-750 px-2.5 py-1 rounded flex items-center space-x-1.5 transition-colors border border-slate-700"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copied ? 'Copied code!' : 'Copy snippet'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Interactive Code Container */}
                  <div className="text-xs leading-relaxed text-slate-300">
                    <span className="text-[10px] text-slate-500 block mb-2 font-sans italic bg-slate-950 p-2.5 border-l-2 border-rose-500 rounded-r-lg">
                      💡 {panel.data.explanation}
                    </span>
                    
                    <div className="bg-slate-950 rounded-xl p-4 overflow-x-auto max-h-[380px] overflow-y-auto border border-slate-900">
                      <pre className="text-[11px] font-mono leading-relaxed">
                        <code>
                          {panel.data.code.split('\n').map((line: string, i: number) => {
                            // Highlighting basic keywords for extreme visual quality
                            let highlighted = line
                              .replace(/(const|let|var|function|return|import|export|from|typeof|as|class|interface|public)/g, '<span class="text-indigo-400">$1</span>')
                              .replace(/(string|number|boolean|any|void|T|Event)/g, '<span class="text-teal-400">$1</span>')
                              .replace(/(['"`].*?['"`])/g, '<span class="text-amber-300">$1</span>')
                              .replace(/(\/\/.*)/g, '<span class="text-slate-500">$1</span>');

                            return (
                              <div key={i} className="flex hover:bg-slate-905/30 px-1">
                                <span className="w-8 select-none text-slate-600 text-right pr-4 text-[10px] border-r border-[#1e293b]/50 mr-4 font-mono">
                                  {i + 1}
                                </span>
                                <span dangerouslySetInnerHTML={{ __html: highlighted || '&nbsp;' }} />
                              </div>
                            );
                          })}
                        </code>
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {/* Type 4: TRAVEL ITINERARY VIEW */}
              {panel.type === 'travel' && panel.data && (
                <div className="space-y-4 animate-fade-in">
                  <div className="bg-emerald-500/10 border border-emerald-500/20 p-3.5 rounded-lg flex justify-between items-center">
                    <div className="flex items-center space-x-2.5">
                      <Map className="w-5 h-5 text-emerald-500" />
                      <div>
                        <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Workspace Travel Engine</h4>
                        <p className="text-xs text-slate-300 font-medium">Itinerary for <strong className="text-emerald-400 font-semibold">{panel.data.destination}</strong> compiled successfully.</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-mono">Live Route Map synced</span>
                  </div>

                  {/* Culinary / Standard Travel stops vertical list */}
                  <div className="bg-slate-950 border border-slate-880 rounded-xl p-4 space-y-4 max-h-[380px] overflow-y-auto">
                    {panel.data.stops && panel.data.stops.map((stop: any, index: number) => (
                      <div key={index} className="relative flex space-x-4 pl-1 group text-xs text-slate-300">
                        {/* Timeline connected vertical vector lines */}
                        {index !== panel.data.stops.length - 1 && (
                          <div className="absolute top-5 left-3.5 bottom-0 w-0.5 bg-slate-800 group-hover:bg-emerald-800 transition-colors"></div>
                        )}
                        
                        {/* Timeline pin node with Day */}
                        <div className="relative z-10 w-7 h-7 bg-slate-905 rounded-full border-2 border-slate-700 flex items-center justify-center text-[10px] font-bold shrink-0 text-emerald-400 font-mono group-hover:border-emerald-500 group-hover:bg-emerald-950 transition-colors">
                          D{stop.day}
                        </div>

                        {/* Itinerary item content */}
                        <div className="bg-slate-900 border border-slate-800 rounded-lg p-3.5 flex-1 group-hover:border-emerald-500/30 transition-all">
                          <div className="flex justify-between items-start mb-1.5 flex-wrap gap-2">
                            <h5 className="font-semibold text-slate-100 group-hover:text-emerald-400 transition-colors">
                              📍 {stop.loc}
                            </h5>
                            {stop.hotel && (
                              <span className="text-[9px] bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded font-mono">
                                Lodge: {stop.hotel}
                              </span>
                            )}
                          </div>
                          
                          <p className="text-[11px] leading-relaxed text-slate-400 pl-1 font-sans">
                            {stop.activity}
                          </p>
                          
                          <div className="mt-3 leading-none flex items-center space-x-4 text-[10px] text-slate-500">
                            <span className="hover:text-emerald-400 cursor-pointer flex items-center space-x-1">
                              <ExternalLink size={10} className="text-emerald-600" />
                              <span className="font-semibold">Open in Apple Maps</span>
                            </span>
                            <span>•</span>
                            <span className="text-emerald-500 font-medium">Synced to Travel Wallet</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Decorative Laptop base bevel design footer */}
        <div className="bg-slate-800 h-1 rounded-b w-[102%] -mx-1 select-none flex items-center justify-center">
          <div className="w-12 h-0.5 bg-slate-950 rounded"></div>
        </div>
      </div>
    </div>
  );
}
