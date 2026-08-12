import React, { useState } from 'react';
import { 
  ShieldAlert, Copy, Check, Lightbulb, Heading, ChevronRight, 
  HelpCircle, Sparkles, Filter, Search, Award, AlertTriangle 
} from 'lucide-react';
import { ObjectionData } from '../types';

interface ObjectionHandlerProps {
  objections: ObjectionData[];
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
}

export const ObjectionHandler: React.FC<ObjectionHandlerProps> = ({
  objections,
  logActivity,
  addXP
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyScript = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    logActivity(`Copied certified objection script: (${id}) to board`);
    addXP(10);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const filteredObjections = objections.filter((obj) => {
    return obj.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
           obj.whyTheySayIt.toLowerCase().includes(searchTerm.toLowerCase()) ||
           obj.whatItReallyMeans.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6" id="objection-tab">
      
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <ShieldAlert className="w-8 h-8 text-amber-500" /> Objection Handler OS
          </h1>
          <p className="text-sm text-neutral-500">
            Deconstruct buyer defense mechanisms. Replace pushy sales slogans with elite diagnostic value-framing.
          </p>
        </div>
      </div>

      {/* SEARCH PANEL */}
      <div className="bg-white border border-neutral-100 p-4.5 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search objections, buying fears..."
            className="w-full text-xs bg-neutral-50 pl-10 pr-4 py-2.5 border border-neutral-200 rounded-xl focus:border-amber-400 focus:outline-none transition-all"
          />
        </div>
        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">[Module 8 Database]</span>
      </div>

      {/* OBJECTIONS CONTAINER */}
      {filteredObjections.length === 0 ? (
        <div className="bg-neutral-50 border border-neutral-200 rounded-3xl p-10 text-center min-h-[300px] flex flex-col items-center justify-center">
          <HelpCircle className="w-10 h-10 text-neutral-300 mb-2" />
          <h3 className="text-sm font-bold text-neutral-800">No matching objections indexed</h3>
          <p className="text-xs text-neutral-500">Try modifying your search filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredObjections.map((item) => (
            <div 
              key={item.id} 
              className="bg-white border-2 border-black rounded-[2.5rem] p-6 shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] hover:shadow-none transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Header categories */}
                <div className="flex justify-between items-center pb-2 border-b">
                  <h3 className="text-sm font-black text-neutral-900 uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <span className="text-[10px] bg-neutral-100 border text-neutral-500 font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                    Approved Method
                  </span>
                </div>

                <div className="p-3 bg-red-50 border border-red-100 rounded-xl">
                  <p className="text-[10px] font-extrabold text-red-700 uppercase tracking-widest mb-1">Psychology: Why they raise it:</p>
                  <p className="text-xs font-bold text-neutral-900 italic leading-relaxed">
                    "{item.whyTheySayIt}"
                  </p>
                </div>

                {/* Subconscious fear breakdown */}
                <div className="bg-neutral-50 p-4 rounded-xl space-y-1.5 border border-dashed text-neutral-800">
                  <h4 className="text-[10px] font-extrabold text-amber-600 uppercase tracking-widest flex items-center gap-1">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500 fill-amber-300" /> Deep Subconscious Meaning
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed font-semibold">
                    {item.whatItReallyMeans}
                  </p>
                </div>

                {/* Things not to say mistake warning */}
                <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-xl flex items-start gap-2.5 text-white">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-[10px] font-extrabold text-neutral-400 uppercase tracking-widest">Common low-ROI pushy response mistakes to avoid:</h5>
                    <ul className="list-disc pl-4 text-xs text-neutral-300 font-semibold leading-relaxed italic mt-1 space-y-1">
                      {item.mistakesToAvoid.map((mistake, idx) => (
                        <li key={idx}>{mistake}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Certified Responses list */}
                <div className="space-y-3 pt-2">
                  <h5 className="text-[10px] font-extrabold text-neutral-400 uppercase tracking-widest">Certified Response Frameworks:</h5>
                  
                  {/* Recommended response script */}
                  <div className="bg-amber-50/50 hover:bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start justify-between gap-4 transition-all">
                    <div className="text-xs font-bold text-neutral-800 leading-relaxed font-sans">
                      <span className="text-[9px] font-mono text-amber-700 uppercase tracking-widest block mb-1">A. Certified Recommended Script</span>
                      "{item.recommendedResponse}"
                    </div>
                    <button
                      onClick={() => handleCopyScript(item.recommendedResponse, `${item.id}-rec`)}
                      className="p-1.5 rounded-lg border bg-white hover:border-amber-400 hover:text-black transition-all shrink-0 cursor-pointer"
                      title="Copy Objection Answer"
                    >
                      {copiedId === `${item.id}-rec` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-neutral-400" />
                      )}
                    </button>
                  </div>

                  {/* Alternative response script */}
                  <div className="bg-neutral-50 hover:bg-neutral-100/50 border border-neutral-200 rounded-xl p-3.5 flex items-start justify-between gap-4 transition-all">
                    <div className="text-xs font-bold text-neutral-800 leading-relaxed font-sans">
                      <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">B. Alternative Cashflow Script</span>
                      "{item.alternativeResponse}"
                    </div>
                    <button
                      onClick={() => handleCopyScript(item.alternativeResponse, `${item.id}-alt`)}
                      className="p-1.5 rounded-lg border bg-white hover:border-amber-400 hover:text-black transition-all shrink-0 cursor-pointer"
                      title="Copy Alternate Answer"
                    >
                      {copiedId === `${item.id}-alt` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-neutral-400" />
                      )}
                    </button>
                  </div>
                </div>

              </div>

              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between mt-6">
                <span className="text-[10px] text-neutral-400 font-semibold italic">Isolate, validate, then present flexibly.</span>
                <span className="text-[10px] font-bold text-neutral-500 uppercase flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-500" /> Syllabus Approved
                </span>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
