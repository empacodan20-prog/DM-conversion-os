import React, { useState } from 'react';
import { 
  Clipboard, Search, Copy, Check, Info, Star, MessageSquare 
} from 'lucide-react';
import { FollowUpScript } from '../types';

interface FollowUpScriptVaultProps {
  scripts: FollowUpScript[];
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
}

export const FollowUpScriptVault: React.FC<FollowUpScriptVaultProps> = ({
  scripts,
  logActivity,
  addXP
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeStage, setActiveStage] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyScript = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    logActivity(`Copied custom follow-up phrase strategy script (${id})`);
    addXP(5);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const filteredScripts = scripts.filter((script) => {
    const matchesSearch = script.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          script.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          script.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = activeStage === 'all' || script.category === activeStage;
    return matchesSearch && matchesStage;
  });

  const stages = ['all', 'First Follow-Up', 'Second Follow-Up', 'Ghosted Lead', 'Warm Lead', 'Cart Abandonment'];

  return (
    <div className="space-y-6" id="followups-tab">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <Clipboard className="w-8 h-8 text-amber-500" /> Follow-Up Script Vault
          </h1>
          <p className="text-sm text-neutral-500">
            Never let busy or distracted leads slip. Complete structured Day 1, Day 3, and Day 7 direct value follow up rhythms.
          </p>
        </div>
      </div>

      {/* FILTER SEARCH BOARD CARD */}
      <div className="bg-white border border-neutral-100 p-4.5 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Day, scenario, follow-up theme..."
            className="w-full text-xs bg-neutral-50 pl-10 pr-4 py-2.5 border border-neutral-200 rounded-xl focus:border-amber-400 focus:outline-[#FFD700] transition-all"
          />
        </div>

        {/* Scroll Bar indicators */}
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {stages.map((stg) => (
            <button
              key={stg}
              onClick={() => setActiveStage(stg)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                activeStage === stg 
                  ? "bg-neutral-900 border-neutral-900 text-white shadow-xs" 
                  : "bg-white border-neutral-100 text-neutral-500 hover:border-amber-200"
              }`}
            >
              {stg === 'all' ? 'All Follow-ups' : stg}
            </button>
          ))}
        </div>
      </div>

      {/* RESULT GRID TEMPLATE DISPLAY */}
      {filteredScripts.length === 0 ? (
        <div className="bg-neutral-50 border border-neutral-200 rounded-3xl p-10 text-center min-h-[300px] flex flex-col items-center justify-center">
          <MessageSquare className="w-10 h-10 text-neutral-300 mb-2 animate-bounce" />
          <h3 className="text-sm font-bold text-neutral-800">No matching sequences found</h3>
          <p className="text-xs text-neutral-500">Loosen search parameters to view other intervals.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredScripts.map((item) => (
            <div 
              key={item.id} 
              className="bg-white border-2 border-black rounded-[2.5rem] p-6 shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Headers */}
                <div className="flex justify-between items-center">
                  <span className="bg-amber-100 text-amber-800 text-[10px] uppercase font-extrabold px-3 py-0.5 rounded-full inline-block">
                    {item.category}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-extrabold uppercase tracking-widest">Approved Timing</span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-bold text-neutral-900 flex items-center gap-1.5">
                    {item.title}
                  </h3>
                </div>

                {/* The Script Copy Block */}
                <div className="p-4 bg-neutral-50 border-t border-b border-neutral-100 relative group rounded-2xl">
                  <div className="flex justify-between items-center mb-1.5 pb-1 border-b">
                     <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Snippet script structure:</span>
                     <button
                       onClick={() => handleCopyScript(item.text, item.id)}
                       className="text-[10px] font-bold text-amber-600 hover:text-amber-800 flex items-center gap-0.5 transition-all cursor-pointer"
                     >
                       {copiedId === item.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                            Copied!
                          </>
                       ) : (
                          <>
                            <Copy className="w-3 h-3 text-neutral-400 shrink-0" />
                            Copy Snippet
                          </>
                       )}
                     </button>
                  </div>
                  <p className="text-xs text-neutral-800 font-sans leading-relaxed font-bold">
                    "{item.text}"
                  </p>
                </div>

                {/* Subconscious value analysis details */}
                <div className="space-y-1 pt-1">
                  <p className="text-[10px] font-extrabold text-amber-600 uppercase tracking-widest flex items-center gap-1">
                    <Info className="w-3 h-3 text-amber-500 shrink-0" /> Strategic Alignment Reason
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed font-medium">
                    {item.proTip}
                  </p>
                </div>

              </div>

              {/* Status Indicator bottom */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between mt-5">
                <span className="text-[10px] text-neutral-400 font-semibold italic">Treat distraction with light-weight values.</span>
                <span className="text-[10px] font-bold text-neutral-500 uppercase flex items-center gap-0.5">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> Approved
                </span>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
