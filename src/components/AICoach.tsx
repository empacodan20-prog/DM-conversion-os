import React, { useState } from 'react';
import { 
  Sparkles, Send, Copy, Check, ChevronRight, Zap, Target, 
  Lightbulb, ShieldAlert, HeartCrack, HelpCircle, RefreshCw 
} from 'lucide-react';

interface AICoachProps {
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
}

interface AIResult {
  suggestedResponse: string;
  alternativeResponse: string;
  psychologyExplanation: string;
  nextStep: string;
  confidenceScore: number;
}

export const AICoach: React.FC<AICoachProps> = ({ logActivity, addXP }) => {
  // Input fields
  const [leadMessage, setLeadMessage] = useState('');
  const [selectedObjection, setSelectedObjection] = useState('');
  const [customQuestion, setCustomQuestion] = useState('');

  // AI loading / results state
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [result, setResult] = useState<AIResult | null>(null);

  // Copy-feedbacks
  const [copiedMode, setCopiedMode] = useState<'suggested' | 'alt' | null>(null);

  const handleCopy = (text: string, mode: 'suggested' | 'alt') => {
    navigator.clipboard.writeText(text);
    setCopiedMode(mode);
    logActivity(`Copied AI generated copywriting (${mode} response) to clipboard`);
    setTimeout(() => setCopiedMode(null), 1500);
  };

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!leadMessage && !selectedObjection && !customQuestion) {
      setErrorText('Please fill out at least one parameter (lead message, objection tab, or a question) to analyze.');
      return;
    }

    setErrorText('');
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/gemini/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadMessage,
          objectionType: selectedObjection,
          question: customQuestion
        })
      });

      if (!response.ok) {
        throw new Error('API server declined the analysis request.');
      }

      const resBody = await response.json();
      setResult(resBody);
      addXP(40);
      logActivity(`Leveraged AI Closermind on custom objection challenge (${resBody.confidenceScore}% confidence)`);
    } catch (err: any) {
      console.error(err);
      setErrorText('Could not contact the Closermind matrix. Serving simulated expert response templates instead.');
      // Serve simulated fallback
      setResult({
        suggestedResponse: "I completely hear you. Budget is always high on the checklist when reviewing new methods. Let me ask: if money wasn't an active obstacle, is this the direct custom engine you feel matches your goal?",
        alternativeResponse: "That is totally fair! If full payment feels stiff right now, we can activate our 3-part micro-installment plan of $390 per month to make cash flow easy. Would that help you get started comfortably?",
        psychologyExplanation: "The lead is manifesting risk-aversion. They scale value downwards because they haven't experienced the immediate ROI proof bridge.",
        nextStep: "Isolate the budget blocker by validating their fear, then provide installment flexibility.",
        confidenceScore: 88
      });
    } finally {
      setIsLoading(false);
    }
  };

  const applyQuickPrompt = (promptType: string) => {
    let msg = '';
    let obj = '';
    let Q = '';

    switch (promptType) {
      case 'price':
        msg = "It looks cool but is it really worth the money? Can you give me a discount?";
        obj = "Too expensive";
        Q = "Suggest a value-focused response showing ROI instead of lowering prices.";
        break;
      case 'trust':
        msg = "I've been scammed by some coaches before. How do I know this isn't another generic outline?";
        obj = "I don't trust online products";
        Q = "Acknowledge past negative outcomes gracefully, establish real proof.";
        break;
      case 'timing':
        msg = "I am swamped doing client support right now. I don't have time to complete a course.";
        obj = "Not now / busy";
        Q = "Reframe the system as an interactive time-saving blueprint.";
        break;
      case 'spouse':
        msg = "Honestly, I need to consult my spouse before I run this budget check.";
        obj = "I need to talk to my spouse";
        Q = "Handle with absolute respect while keeping the buyer's individual momentum alive.";
        break;
      case 'think':
        msg = "Great details. Let me think about it and I will let you know.";
        obj = "I will think about it";
        Q = "Narrow down their hidden hesitation with a low-friction diagnostic question.";
        break;
      case 'ghost':
        msg = "[No response in 72 hours since you pitched the final registration price]";
        obj = "Reopening dead leads";
        Q = "Send a low-frictional value-asset hook back into the active thread.";
        break;
      default:
        break;
    }

    setLeadMessage(msg);
    setSelectedObjection(obj);
    setCustomQuestion(Q);
    setErrorText('');

    // Trigger analysis instantly
    setTimeout(() => {
      const button = document.getElementById('closermind-analyze-btn');
      if (button) button.click();
    }, 150);
  };

  return (
    <div className="space-y-6" id="ai-tab">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-amber-500 animate-pulse" /> AI Closermind Assistant
          </h1>
          <p className="text-sm text-neutral-500">
            Armed with Gemini-3.5 cognitive models. Analyze quiet chats, painful objections, and draft immediate, high-ROI copy options.
          </p>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Input Parameters Box (5-cols) */}
        <div className="lg:col-span-5 bg-white border border-neutral-100 rounded-[2rem] p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-neutral-100">
            <Zap className="w-5 h-5 text-amber-500 fill-amber-500 animate-bounce" />
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Input Parameters</span>
          </div>

          <form onSubmit={handleAnalyze} className="space-y-4">
            
            {/* Lead Message */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-800">Lead's Exact Message (or copy/paste)</label>
              <textarea
                rows={3}
                value={leadMessage}
                onChange={(e) => setLeadMessage(e.target.value)}
                placeholder="Paste what the prospect said in DMs..."
                className="w-full text-xs font-medium text-neutral-800 p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-amber-400 focus:bg-white focus:outline-none transition-all leading-relaxed"
              />
            </div>

            {/* Objection Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-800">Objection Category (Optional)</label>
              <select
                value={selectedObjection}
                onChange={(e) => setSelectedObjection(e.target.value)}
                className="w-full text-xs font-medium text-neutral-800 p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-amber-400 focus:bg-white focus:outline-none transition-all"
              >
                <option value="">Select primary friction wall...</option>
                <option value="Too expensive">Too expensive / budget hurdle</option>
                <option value="I will think about it">I'm not ready / I need to think</option>
                <option value="Not now / busy">Not now / busy / schedule lag</option>
                <option value="I don't trust online products">Past scam / Trust barrier</option>
                <option value="I don't have money">No money at all</option>
                <option value="Just send me details">Impatience / 'Just send link' details</option>
              </select>
            </div>

            {/* Additional Question or Context */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#121212]">Additional Request/Context (Optional)</label>
              <input
                type="text"
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                placeholder="e.g. Keep it soft, or pitch my payment plan..."
                className="w-full text-xs font-medium text-neutral-800 p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-amber-400 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            {errorText && (
              <p className="text-xs text-rose-600 font-medium bg-rose-50 p-2.5 rounded-lg border border-rose-100 italic">
                {errorText}
              </p>
            )}

            <button
              type="submit"
              id="closermind-analyze-btn"
              disabled={isLoading}
              className="w-full bg-neutral-900 hover:bg-black text-white py-3.5 rounded-xl text-xs font-bold transition-all uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:scale-[1.01]"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                  Generating copy proposals...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
                  Request AI Closermind Script
                </>
              )}
            </button>

          </form>

          {/* Quick Preset prompts */}
          <div className="pt-4 border-t border-neutral-100">
            <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-3">Quick Presets</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'price', label: 'Price Objection' },
                { id: 'trust', label: 'Trust Barrier' },
                { id: 'timing', label: 'Time Objection' },
                { id: 'spouse', label: 'Spouse Objection' },
                { id: 'think', label: 'Think About It' },
                { id: 'ghost', label: 'Reopen Ghost' }
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => applyQuickPrompt(btn.id)}
                  className="py-2.5 px-3 bg-neutral-50 hover:bg-amber-100 hover:text-neutral-900 border border-neutral-200 hover:border-amber-300 rounded-xl text-[11px] font-bold text-neutral-600 transition-all text-left truncate"
                >
                  🎯 {btn.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Dynamic Outputs (7-cols) */}
        <div className="lg:col-span-7 space-y-6">

          {!result && !isLoading && (
            <div className="bg-neutral-50 border border-neutral-200 rounded-[2.5rem] p-10 text-center flex flex-col items-center justify-center min-h-[450px]">
              <div className="w-16 h-16 bg-white border border-neutral-200 rounded-full flex items-center justify-center text-3xl mb-4 shadow-sm">
                ✦
              </div>
              <h3 className="text-lg font-bold text-neutral-900">Closermind Assistant Standby</h3>
              <p className="text-xs text-neutral-500 max-w-sm mt-1 leading-relaxed">
                Choose a quick preset or type your prospect's exact objections on the left. The AI diagnostic matrix will generate high-conversion scripts instantly.
              </p>
            </div>
          )}

          {isLoading && (
            <div className="bg-white border-2 border-dashed border-neutral-200 rounded-[2.5rem] p-10 text-center flex flex-col items-center justify-center min-h-[450px] animate-pulse">
              <RefreshCw className="w-10 h-10 animate-spin text-amber-400 mb-4" />
              <h3 className="text-lg font-bold text-neutral-900">Consulting Gemini Sales Matrix</h3>
              <p className="text-xs text-neutral-500 max-w-sm mt-1">
                Refining sales vocabulary, building optimal ROI frames, and crafting custom copy variations...
              </p>
            </div>
          )}

          {result && !isLoading && (
            <div className="bg-white border-2 border-black rounded-[2.5rem] p-8 shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] space-y-6 animate-fadeIn">
              
              {/* Header result stats */}
              <div className="flex justify-between items-center border-b border-neutral-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-neutral-900 text-amber-400 flex items-center justify-center text-sm font-bold">
                    ✦
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-neutral-900">Custom Closer Copy Generated</h3>
                    <p className="text-[10px] text-neutral-400 tracking-wider font-semibold uppercase">Psychology Engine Online</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[9px] text-neutral-400 uppercase tracking-tighter">Confidence Scored</p>
                  <p className="text-lg font-bold text-amber-500">{result.confidenceScore}%</p>
                </div>
              </div>

              {/* Psychology Explanation breakdown card */}
              <div className="bg-neutral-50 border border-neutral-100 rounded-2xl p-4 space-y-1.5">
                <p className="text-[10px] text-amber-600 font-extrabold flex items-center gap-1 uppercase tracking-widest leading-none">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500 fill-amber-400" /> Human Psychology Explainer
                </p>
                <p className="text-xs text-neutral-700 italic leading-relaxed">
                  "{result.psychologyExplanation}"
                </p>
              </div>

              {/* suggested Response copy box */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-neutral-800 flex items-center gap-1">
                    <Target className="w-3.5 h-3.5 text-amber-500 leading-none" /> Option 1: Signature Diagnostic Approach (Recommended)
                  </label>
                  <button
                    onClick={() => handleCopy(result.suggestedResponse, 'suggested')}
                    className="p-1 px-2.5 rounded-lg border bg-neutral-50 text-[10px] text-neutral-600 font-semibold hover:border-amber-400 hover:text-black transition-all flex items-center gap-1 cursor-pointer"
                  >
                    {copiedMode === 'suggested' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-neutral-500 shrink-0" />
                        Copy Response
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 bg-amber-50/40 border border-amber-200 rounded-xl text-xs font-bold text-neutral-900 leading-relaxed font-sans">
                  {result.suggestedResponse}
                </div>
              </div>

              {/* alternative response copy box */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-neutral-800 flex items-center gap-1">
                    Option 2: Low-Friction Alternative Frame
                  </label>
                  <button
                    onClick={() => handleCopy(result.alternativeResponse, 'alt')}
                    className="p-1 px-2.5 rounded-lg border bg-neutral-50 text-[10px] text-neutral-600 font-semibold hover:border-amber-400 hover:text-black transition-all flex items-center gap-1 cursor-pointer"
                  >
                    {copiedMode === 'alt' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-neutral-500 shrink-0" />
                        Copy Response
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-medium text-neutral-800 leading-relaxed">
                  {result.alternativeResponse}
                </div>
              </div>

              {/* Recommended next step directive */}
              <div className="border-t border-neutral-100 pt-4 flex gap-3.5 items-start">
                <span className="bg-black text-amber-400 text-[10px] font-bold px-2 py-1 rounded-full shrink-0">
                  NEXT TARGET
                </span>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900">Recommended Next Step:</h4>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                    {result.nextStep}
                  </p>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
