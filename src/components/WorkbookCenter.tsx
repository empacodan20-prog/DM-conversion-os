import React, { useState } from 'react';
import { FileText, Save, CheckCircle, Download, Info, PenTool, Clipboard } from 'lucide-react';
import { WorkbookAnswers } from '../types';

interface WorkbookCenterProps {
  answers: WorkbookAnswers;
  onUpdateAnswers: (updated: WorkbookAnswers) => void;
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
}

export const WorkbookCenter: React.FC<WorkbookCenterProps> = ({
  answers,
  onUpdateAnswers,
  logActivity,
  addXP
}) => {
  const [activeTab, setActiveTab] = useState<keyof WorkbookAnswers>('customerAvatar');
  const [showSavedFeedback, setShowSavedFeedback] = useState(false);

  const statsCount = () => {
    let completedAnswers = 0;
    let totalQuestions = 0;

    Object.keys(answers).forEach((sectionKey) => {
      const section = answers[sectionKey as keyof WorkbookAnswers];
      Object.keys(section).forEach((qKey) => {
        totalQuestions++;
        if (section[qKey as keyof typeof section]?.trim().length > 3) {
          completedAnswers++;
        }
      });
    });

    return { completedAnswers, totalQuestions, pct: Math.round((completedAnswers / totalQuestions) * 100) };
  };

  const handleFieldChange = (section: keyof WorkbookAnswers, field: string, value: string) => {
    const updated = {
      ...answers,
      [section]: {
        ...answers[section],
        [field]: value
      }
    };
    onUpdateAnswers(updated);
  };

  const handleForceSave = () => {
    setShowSavedFeedback(true);
    addXP(15);
    logActivity(`Progress saved manually in Workbook section: ${activeTab}`);
    setTimeout(() => setShowSavedFeedback(false), 2000);
  };

  const currentStats = statsCount();

  const handlePrint = () => {
    window.print();
    logActivity("Exported DM Conversion Workbook response report");
  };

  // Sections descriptions to guide the user
  const sectionsConfig: { [key in keyof WorkbookAnswers]: { title: string; desc: string; fields: { name: string; label: string; placeholder: string; helper: string }[] } } = {
    customerAvatar: {
      title: "Customer Avatar Worksheet",
      desc: "Identify your absolute perfect buyer so you know exactly which emotional triggers to pull during live messages.",
      fields: [
        { name: "avatarName", label: "Avatar Persona Name", placeholder: "e.g. Agency Sarah, Solopreneur Sam", helper: "Assigning a concrete name grounds your communication language." },
        { name: "targetAudience", label: "Detailed Target Audience", placeholder: "e.g. Freelance designers generating under $3k/mo who struggle with outbound outreach", helper: "Be as narrow as possible. Generic targeting leads to weak discovery." },
        { name: "biggestPain", label: "Their Absolute Deepest Pain Point", placeholder: "e.g. Inconsistent pipeline forces them to consider going back to a stressful corporate desk job", helper: "What maintains their active state of dread or stress? Connect to status changes." },
        { name: "coreDesires", label: "Core Business and Personal Desires", placeholder: "e.g. Steady B2B flows, leaving them free to spend time with kids and travel", helper: "The solution bridge operates on the gap of pain to desire." },
        { name: "buyingObjections", label: "Their Top 2 Buying Doubts", placeholder: "e.g. Is this another cookie-cutter program? Can I really afford a $1k investment?", helper: "Knowing these in advance prepares your Objection Mapping responses." }
      ]
    },
    offerClarity: {
      title: "Offer Clarity Worksheet",
      desc: "Remove the fog around what you are selling. Simplify structures so you can propose value in 2 clean sentences.",
      fields: [
        { name: "productName", label: "Signature Offer Name", placeholder: "e.g. Client Acquisition Engine, Lead Accelerator", helper: "A physical-sounding outcome name dramatically increases perceived value." },
        { name: "pricePoint", label: "Retail Pricing and Terms", placeholder: "e.g. $997 full payment or 3 installments of $390/mo", helper: "State prices clean, confidently, and introduce easy split payment plans." },
        { name: "transformation", label: "The Transformational Outcome ('So you can...' statement)", placeholder: "e.g. We take over your chat funnels so you can stop staring at dry screens and close 5 new deals per month.", helper: "Use the 'So You Can' formula. Emphasize saved effort or multiplied returns." },
        { name: "bonuses", label: "High-Perceived Value Acceleration Bonuses", placeholder: "e.g. Instant Custom Swipe File Database, 2 Private Conversation Review Audits", helper: "Bonuses must solve the immediate secondary problems of the primary program." },
        { name: "guarantee", label: "Risk-Reversal Guarantee", placeholder: "e.g. 100% money-back if you implement instructions for 30 days and close under $2,000", helper: "Transfer the stress of buying safety from their shoulders to yours." }
      ]
    },
    objectionMapping: {
      title: "Objection Mapping Worksheet",
      desc: "Pre-write response frameworks custom-tailored to your signature offer so you never freeze during objections.",
      fields: [
        { name: "expensiveReply", label: "Your response to 'It is too expensive'", placeholder: "e.g. I understand Sarah. Let me ask, if you hit just 1 more close, does that fully cover the engine cost?", helper: "Acknowledge budget, shift focus to the potential upside of immediate ROI." },
        { name: "thinkAboutItReply", label: "Your response to 'I need to think about it'", placeholder: "e.g. I completely understand. Usually, people need to think because they have a specific concern left unaddressed. Is it budget or is it trust?", helper: "Validate the hesitation, then respectfully narrow down the real blocker." },
        { name: "noMoneyReply", label: "Your backup response for actual insolvent leads", placeholder: "e.g. That makes total sense! Let's get you set up with my free rapid lead sprint guide first.", helper: "Transition insolvent leads into a high-value community nurture tier." },
        { name: "trustIssueReply", label: "Your response to 'How do I know this works?'", placeholder: "e.g. skepticism is healthy! Let me send you our live audited case study detailing our recent 3 client builds.", helper: "Validate their experience, offer case reviews or live proof." }
      ]
    },
    trustBuilding: {
      title: "Trust Building Worksheet",
      desc: "Establish instantaneous relationship credibility and empathy to operate as a peer partner instead of a cold solicitor.",
      fields: [
        { name: "storyAngle", label: "Your Empathetic Origin Story", placeholder: "e.g. I was also sending 50 dry DMs a day getting absolute silence until I discovered diagnostic selling...", helper: "Shared pain generates immediate trust. Vulnerability highlights authority." },
        { name: "proofMethod", label: "Proof Integration System", placeholder: "e.g. Sharing screenshot wins of clients recovering dead leads via direct private chat.", helper: "Do not lecture the contact; serve them proof showing similar operators winning." },
        { name: "conversationalHooks", label: "2 Peer-to-Peer Conversational Hooks", placeholder: "e.g. 'Are you currently scaling outbound or relying on inbound reels?'", helper: "Ask diagnostic, professional industry questions that are easy and interesting to reply to." }
      ]
    },
    followUpPlanner: {
      title: "Follow-Up Planner",
      desc: "Structure your multi-day follow up sequence so distraction or busy lead status does not kill active deals.",
      fields: [
        { name: "day1Angle", label: "Day 1: Connection Check-in (24h Cooloff)", placeholder: "Hey Sarah! Distracted scroll is real. Did you check out that qualifying sheet we mapped out yesterday?", helper: "Keep it light and direct. Standard notifications disappear inside high volume chats." },
        { name: "day3Angle", label: "Day 3: Custom Value-Drop", placeholder: "Hey! I just recorded a quick 60-second video answering that conversion doubt you had. Let me drop it here.", helper: "Do not ask 'Ready to buy?'. Offer personalized video or template value drops." },
        { name: "day7Angle", label: "Day 7: The Direct re-engagement Push", placeholder: "Hey Sarah. Are we still on track to fix your team's closing rates this month, or is that project locked on the bench?", helper: "A straightforward, risk-free callout question regarding their original target goal." },
        { name: "customScripts", label: "Custom Client Follow-Up Scrapbook", placeholder: "Save your favorite follow-up combinations...", helper: "Review these scripts weekly; save what works." }
      ]
    },
    dmAnalysis: {
      title: "DM Analysis Worksheet",
      desc: "Deconstruct your previous conversation histories to pinpoint precise drop-off bottlenecks.",
      fields: [
        { name: "whereLeadStuck", label: "At what phase do leads usually stall?", placeholder: "e.g. They answer openers but disappear the second I describe the product details.", helper: "If they stall pre-offer, discovery was dry. If post-offer, budget/ROI was small." },
        { name: "whyTheyGhosted", label: "Identify the hidden active fear causing the ghosting", placeholder: "e.g. They think and fear implementation is too complicated or takes 5 hours of work.", helper: "Address implementation ease early. Position your offer as a relief system." },
        { name: "reengagementHook", label: "New custom re-engagement opener hook", placeholder: "e.g. 'Hey, did you ever hire that sales specialist, or are you still holding the front lines alone?'", helper: "Reference their previous situation notes to show you actually cared." }
      ]
    },
    salesPlanner: {
      title: "Sales Improvement Planner",
      desc: "Set concrete daily action quotas to build a highly optimized, high-converting revenue workflow.",
      fields: [
        { name: "monthlyLeadGoal", label: "Target Monthly Conversions & Revenue Quota", placeholder: "e.g. 100 started chats, 15 qualified pitches, 5 closed sales, ₦1,500,000 target.", helper: "Keep conversion targets math-grounded (e.g. 5% closing baseline)." },
        { name: "dailyConversationTracker", label: "Your daily started-lead commitment", placeholder: "e.g. Start 5 warm, custom outreach conversations with engaged profile readers every morning.", helper: "Consistency beats sporadic bursts. Secure fresh active leads daily." },
        { name: "skillToImprove", label: "Main Closer skill you need to hone this month", placeholder: "e.g. Genuinely mastering the Diagnostic Discovery phase so price objections vanish.", helper: "Study matching course lessons 5, 6, and 8 to unlock maximum confidence." }
      ]
    }
  };

  const activeConfig = sectionsConfig[activeTab];

  return (
    <div className="space-y-6" id="workbook-tab">
      
      {/* Print styles override */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #print-area, #print-area * {
            visibility: visible;
          }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5 no-print">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <PenTool className="w-8 h-8 text-amber-500" /> DM Conversion Workbook
          </h1>
          <p className="text-sm text-neutral-500">
            Interactive diagnostic worksheets designed to help you construct a highly personalized sales playbook.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handlePrint}
            className="bg-neutral-100 hover:bg-neutral-200 text-neutral-950 font-bold px-4 py-2.5 rounded-2xl text-xs uppercase tracking-wide transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-black" /> Export Workbook PDF/Print
          </button>
        </div>
      </div>

      {/* Main Grid structure inside geometric cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start no-print">
        
        {/* Workbook Left menu tabs (4-cols) */}
        <div className="lg:col-span-4 bg-white border border-neutral-100 rounded-[2rem] p-5 shadow-sm space-y-2">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-neutral-100">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Workbook Navigator</h3>
            <span className="text-[11px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">{currentStats.pct}% Complete</span>
          </div>

          <nav className="space-y-1">
            {Object.keys(sectionsConfig).map((key) => {
              const tabKey = key as keyof WorkbookAnswers;
              const config = sectionsConfig[tabKey];
              const isActive = activeTab === tabKey;

              // Check completed count for indicators
              const totalFields = config.fields.length;
              let compFields = 0;
              config.fields.forEach(f => {
                if (answers[tabKey][f.name]?.trim().length > 3) compFields++;
              });
              const allDone = compFields === totalFields;

              return (
                <button
                  key={key}
                  onClick={() => setActiveTab(tabKey)}
                  className={`w-full text-left p-3 rounded-xl border transition-all text-xs font-bold flex justify-between items-center ${
                    isActive 
                      ? "bg-neutral-900 border-neutral-900 text-white shadow-md" 
                      : "bg-white border-neutral-100 hover:border-amber-300 hover:bg-neutral-50 text-neutral-700"
                  }`}
                >
                  <span className="truncate leading-tight">{config.title}</span>
                  <div className="flex items-center gap-1 shrink-0 ml-2">
                    <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${isActive ? "bg-white/10 text-amber-400" : "bg-neutral-100 text-neutral-500"}`}>
                      {compFields}/{totalFields}
                    </span>
                    {allDone && <CheckCircle className="w-3.5 h-3.5 text-amber-500 fill-amber-50" />}
                  </div>
                </button>
              );
            })}
          </nav>

          <div className="mt-4 pt-3 border-t border-neutral-100">
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase inline-block text-amber-700">Workbook Progress</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold inline-block text-neutral-900">{currentStats.pct}%</span>
                </div>
              </div>
              <div className="overflow-hidden h-2 text-xs flex rounded bg-neutral-100">
                <div style={{ width: `${currentStats.pct}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-amber-400 transition-all duration-500"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Workbook active worksheet edit block (8-cols) */}
        <div className="lg:col-span-8 bg-white border-2 border-neutral-900 rounded-[2.5rem] p-8 shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] space-y-6">
          <div>
            <div className="flex items-center gap-2 text-amber-600 font-extrabold text-xs uppercase tracking-wider">
              <Clipboard className="w-4 h-4 text-amber-500" /> Active System Worksheet
            </div>
            <h2 className="text-2xl font-bold text-neutral-900 mt-2">{activeConfig.title}</h2>
            <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{activeConfig.desc}</p>
          </div>

          <div className="space-y-5">
            {activeConfig.fields.map((field) => (
              <div key={field.name} className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-800 flex justify-between items-center">
                  <span>{field.label}</span>
                  {answers[activeTab][field.name]?.trim().length > 3 && (
                    <span className="text-[10px] text-emerald-600 flex items-center gap-0.5 font-bold uppercase font-sans">
                      ✓ Active
                    </span>
                  )}
                </label>
                <div className="relative">
                  <textarea
                    rows={2}
                    value={answers[activeTab][field.name] || ''}
                    onChange={(e) => handleFieldChange(activeTab, field.name, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full text-xs font-medium text-neutral-800 p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-amber-400 focus:bg-white focus:outline-none transition-all leading-relaxed"
                  />
                </div>
                <p className="text-[10px] text-neutral-400 font-medium italic flex items-center gap-1 pl-1">
                  <Info className="w-3 h-3 text-amber-500 shrink-0" /> {field.helper}
                </p>
              </div>
            ))}
          </div>

          {/* Action Row */}
          <div className="flex justify-between items-center pt-4 border-t border-neutral-100">
            <span className="text-[10px] text-neutral-400 font-semibold italic">Progress updates are captured instantly.</span>
            <button
              onClick={handleForceSave}
              className="bg-neutral-900 hover:bg-black text-white px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 shadow-md shadow-neutral-900/10"
            >
              <Save className="w-4 h-4 text-amber-400" />
              {showSavedFeedback ? "Entries Synced!" : "Sync Account Progress"}
            </button>
          </div>

        </div>

      </div>

      {/* PRINT-PREVIEW FOR PRINTING PDF ON REQUEST */}
      <div id="print-area" className="hidden print:block bg-white p-10 text-neutral-900 text-sm">
        <div className="border-b-4 border-amber-400 pb-6 mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">DM CONVERSION OS</h1>
            <p className="text-sm font-bold text-amber-600 uppercase tracking-widest mt-1">Academically Certified Mastery Playbook</p>
          </div>
          <p className="text-right text-xs text-neutral-500">
            Generated: {new Date().toLocaleDateString()}<br />
            Level: Specialist Closer
          </p>
        </div>

        {Object.keys(sectionsConfig).map((key) => {
          const tabKey = key as keyof WorkbookAnswers;
          const config = sectionsConfig[tabKey];
          return (
            <div key={key} className="mb-8 block page-break-inside-avoid">
              <h2 className="text-lg font-bold border-b border-neutral-300 pb-1 mb-4 text-neutral-950 uppercase tracking-tight bg-neutral-50 p-2 border-l-4 border-amber-500">
                {config.title}
              </h2>
              <div className="space-y-4 pl-3">
                {config.fields.map((field) => {
                  const val = answers[tabKey][field.name] || '';
                  return (
                    <div key={field.name} className="space-y-1">
                      <p className="text-xs font-bold text-neutral-800">{field.label}</p>
                      <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg text-xs italic text-neutral-900 leading-relaxed min-h-[40px]">
                        {val.trim() || "(Empty - Practice this module next)"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        <div className="border-t border-neutral-300 pt-6 mt-12 text-center text-xs text-neutral-400 italic">
          DM Conversion OS • Turning social threads into accredited coaching partnerships. Certified Study Manual.
        </div>
      </div>

    </div>
  );
};
