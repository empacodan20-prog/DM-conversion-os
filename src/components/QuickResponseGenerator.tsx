import React, { useState } from 'react';
import { 
  Flashlight, Copy, Check, Send, Sparkles, RefreshCw, AlertCircle, 
  Target, Info, RefreshCwIcon, ThumbsUp, HelpCircle 
} from 'lucide-react';

interface QuickResponseGeneratorProps {
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
}

export const QuickResponseGenerator: React.FC<QuickResponseGeneratorProps> = ({
  logActivity,
  addXP
}) => {
  const [inputMessage, setInputMessage] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('Diagnostic / Partner');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [replyText, setReplyText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!replyText) return;
    navigator.clipboard.writeText(replyText);
    setCopied(true);
    logActivity(`Copied immediate reply option (${selectedStyle} tone) to clipboard`);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) {
      setErrorText('Please enter a short message from the client first.');
      return;
    }

    setErrorText('');
    setIsLoading(true);
    setReplyText('');

    try {
      const res = await fetch('/api/gemini/quick-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientMessage: inputMessage,
          style: selectedStyle
        })
      });

      if (!res.ok) throw new Error('API server declined the request.');

      const data = await res.json();
      setReplyText(data.reply);
      addXP(25);
      logActivity(`Generated immediate direct reply option in ${selectedStyle} tone`);

    } catch (err: any) {
      console.error(err);
      setErrorText('Could not contact the server. Serving standard quick closure template instead.');
      
      // Serve simulated fallback depending on style
      if (selectedStyle === 'Direct Challenger') {
        setReplyText("Makes total sense! Let me ask — if you had to commit to either maintaining things as they are, or scaling outreach targets this quarter, which has the larger risk factor?");
      } else if (selectedStyle === 'Empathetic Partner') {
        setReplyText("I completely understand! It feels like there are so many variables when picking new software. Let's coordinate a quick audit of your current channels first to see if there is immediate alignment, sound fair?");
      } else {
        setReplyText("I hear you Sarah. Budget planning is always key. If money was not an obstacle, do you feel this is the exact closing template database your business needs to grow?");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6" id="quickreply-tab">
      
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <Flashlight className="w-8 h-8 text-amber-500 animate-pulse" /> Quick Response Generator
          </h1>
          <p className="text-sm text-neutral-500">
            [Module 12] Micro-reply engines built for high velocity active chat sessions. Paste message, choose tone style, and generate within 2 seconds.
          </p>
        </div>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Input box */}
        <div className="lg:col-span-5 bg-white border border-neutral-100 p-6 rounded-[2rem] shadow-sm space-y-4">
          <div className="flex items-center gap-1.5 border-b pb-2 mb-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Rapid Generation Inputs</span>
          </div>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-800">Prospect message snippet</label>
              <textarea
                rows={3}
                required
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="e.g. Can you send me the price table? or Is there a call option or can we finish here?"
                className="w-full text-xs font-medium p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-amber-400 focus:bg-white focus:outline-none transition-all leading-normal"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-800">Conversion Style Target</label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { name: 'Diagnostic / Partner', desc: 'Consultative, soft, value-led agreement' },
                  { name: 'Direct Challenger', desc: 'Assertive status framing, uncovering real commitment' },
                  { name: 'Empathetic Partner', desc: 'Validates negative past experiences, builds safe bridges' }
                ].map((style) => (
                  <button
                    key={style.name}
                    type="button"
                    onClick={() => setSelectedStyle(style.name)}
                    className={`p-3 text-left border rounded-xl transition-all ${
                      selectedStyle === style.name 
                        ? "bg-[#121212] border-black text-white" 
                        : "bg-white border-neutral-100 text-neutral-800 hover:border-amber-300 hover:bg-neutral-50"
                    }`}
                  >
                    <div className="text-xs font-bold">{style.name}</div>
                    <div className={`text-[10px] mt-0.5 ${selectedStyle === style.name ? "text-neutral-300" : "text-neutral-400"}`}>{style.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {errorText && (
              <p className="text-xs font-medium text-rose-600 bg-rose-50 p-2 rounded-lg border border-rose-100 italic">
                {errorText}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#121212] hover:bg-neutral-800 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                  Generating snippet...
                </>
              ) : (
                <>
                  <Flashlight className="w-4 h-4 text-amber-400" />
                  Generate Response Option
                </>
              )}
            </button>
          </form>
        </div>

        {/* Output card with custom balance geometry frame style */}
        <div className="lg:col-span-7">
          {replyText ? (
            <div className="bg-white border-2 border-black rounded-[2.5rem] p-8 shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] space-y-5 animate-fadeIn">
              <div className="flex justify-between items-center border-b pb-3">
                <div>
                  <h3 className="text-xs font-extrabold text-[#121212] uppercase tracking-wider">Dynamic Rapid Reply Match</h3>
                  <p className="text-[10px] text-neutral-400 font-bold uppercase mt-0.5">Tone alignment: {selectedStyle}</p>
                </div>
                <button
                  onClick={handleCopy}
                  className="p-1 px-3 text-[10px] font-bold rounded-lg border bg-neutral-50 hover:border-amber-400 hover:text-black transition-all flex items-center gap-1 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-neutral-400" />
                      Copy Option
                    </>
                  )}
                </button>
              </div>

              {/* Response message text bubble */}
              <div className="p-5 bg-amber-50/50 border border-amber-200 rounded-2xl text-xs font-extrabold text-neutral-900 leading-relaxed font-sans">
                "{replyText}"
              </div>

              {/* Coaching advice block */}
              <div className="bg-neutral-50 p-4 rounded-xl border space-y-1">
                <span className="text-[10px] font-semibold text-amber-700 uppercase tracking-widest flex items-center gap-1 font-bold">
                  <Target className="w-3.5 h-3.5 text-amber-500" /> Tactical Closing Advice:
                </span>
                <p className="text-xs text-neutral-600 leading-relaxed font-semibold">
                  Ensure you send this as a fluid personal reply rather than an instant template. Tailor bracket names if any, and always let the prospect read the question at the end fully before prompting.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-neutral-50 border border-neutral-200 rounded-[2.5rem] p-10 text-center flex flex-col items-center justify-center min-h-[420px]">
              <div className="w-16 h-16 bg-white border border-neutral-200 rounded-full flex items-center justify-center text-2xl mb-3 shadow-xs">
                ⚡
              </div>
              <h3 className="text-md font-bold text-neutral-800">Direct Chat Match Standby</h3>
              <p className="text-xs text-neutral-500 max-w-sm mt-1 leading-normal">
                Paste your prospect's message, choose a closing style persona, and click generate. Immediate copyable response structures will appear here.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
