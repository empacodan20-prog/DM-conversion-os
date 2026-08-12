import React, { useState } from 'react';
import { 
  Award, Trophy, ShieldCheck, Heart, ArrowRight, CheckCircle, 
  RefreshCw, ClipboardCheck, Timer, Star, Check 
} from 'lucide-react';

interface CertificationCenterProps {
  completedLessonIds: number[];
  xpPoints: number;
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
  certificateUnlocked: boolean;
  onUnlockCertificate: () => void;
}

const EXAM_QUESTIONS = [
  {
    q: "During the initial chat opening, what is the core priority of high-ROI closers?",
    options: [
      "Drop custom pricing details instantly to filter out budget-less leads.",
      "Diagnose current bottlenecks and confirm status commitments before introducing services.",
      "Ask friendly, passive questions around weather, holidays, or irrelevant general matters.",
      "Send a copy-focused 300-word product pitch template directly."
    ],
    correct: 1,
    explanation: "High-ROI closers prioritize finding pain points through professional diagnostic and commitment questions before ever pitching."
  },
  {
    q: "If a prospect states 'It's too expensive, can I get a discount?', what is the best strategy?",
    options: [
      "Agree instantly and drop the product baseline cost by 30%.",
      "Explain aggressively why your program is premium to make them feel bad.",
      "Acknowledge the budget concern, and confirm if money wasn't an obstacle, this is the solution they need.",
      "Ignore their message and wait for 48 hours to check back."
    ],
    correct: 2,
    explanation: "Isolating the budget blocker by validating their fear shifts interest from price limits back to product-market alignment."
  },
  {
    q: "What is the primary risk of using typical sales-killers like 'Deal', 'Contract', or 'Buy' in active chats?",
    options: [
      "They are grammatically complex to read in rapid scroll loops.",
      "They trigger sub-conscious buyer defenses by highlighting expense walls instead of outcome values.",
      "They require heavy authentication checks.",
      "There is no risk; they are standard professional terminologies."
    ],
    correct: 1,
    explanation: "Vocabulary defines status. Words like 'Buy' emphasize expense and loss, while words like 'Partner' emphasize shared success."
  },
  {
    q: "When a lead stops replying after receiving the pricing details, what is the optimal Day 3 follow-up action?",
    options: [
      "Send a question: 'Hey did you buy yet? Ready to register?'",
      "Offer a personalized, direct high-value video drop or actionable diagnostic template.",
      "Delete the prospect from your CRM database completely.",
      "Spam them with automatic invoice outlines until they block you."
    ],
    correct: 1,
    explanation: "Quiet leads must be treated with low-friction, personalized value drops rather than direct purchase pressure."
  }
];

export const CertificationCenter: React.FC<CertificationCenterProps> = ({
  completedLessonIds,
  xpPoints,
  logActivity,
  addXP,
  certificateUnlocked,
  onUnlockCertificate
}) => {
  // Exam states
  const [examActive, setExamActive] = useState(false);
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [examScore, setExamScore] = useState(0);
  const [examFinished, setExamFinished] = useState(false);

  // Stats
  const completedLessonsCount = completedLessonIds.length;
  const workbookProgressPercent = 80; // Placeholder

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === EXAM_QUESTIONS[currentQIdx].correct) {
      setExamScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQIdx + 1 < EXAM_QUESTIONS.length) {
      setCurrentQIdx(prev => prev + 1);
      setSelectedOpt(null);
    } else {
      setExamFinished(true);
      const passed = examScore === EXAM_QUESTIONS.length;
      if (passed) {
        onUnlockCertificate();
        addXP(150);
        logActivity("Successfully passed final accredited Closer Exam! Certified Status unlocked! (+150 XP)");
      } else {
        logActivity("Attempted but missed high grading on final closer exam");
      }
    }
  };

  const handleResetExam = () => {
    setCurrentQIdx(0);
    setSelectedOpt(null);
    setExamScore(0);
    setExamFinished(false);
    setExamActive(true);
  };

  const certifications = [
    { title: "Conversationalist Guard", spec: "Master chat openers & qualify active buyer intent", minLessons: 3, xp: 200, done: completedLessonsCount >= 3 || xpPoints >= 200 },
    { title: "Diagnostic Specialist", spec: "Isolate precise bottlenecks & discover target needs", minLessons: 6, xp: 500, done: completedLessonsCount >= 6 || xpPoints >= 500 },
    { title: "Discovery Master Cert", spec: "Perfect diagnostic value frameworks and premium positioning", minLessons: 9, xp: 800, done: completedLessonsCount >= 9 || xpPoints >= 800 },
    { title: "Accredited Sovereign Closer", spec: "Highest tier. Complete all lessons, workbook exercises & pass exam", minLessons: 12, xp: 1200, done: certificateUnlocked }
  ];

  return (
    <div className="space-y-6" id="certification-tab">
      
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <Award className="w-8 h-8 text-amber-500" /> Certification Center
          </h1>
          <p className="text-sm text-neutral-500">
            [Module 13] Unlock premium division badges as your study status improves. Complete the final Accredited Exam to download your graduation crown.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left tier locks indicator (5-cols) */}
        <div className="lg:col-span-5 bg-white border border-neutral-100 rounded-[2.5rem] p-6 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest border-b pb-2 mb-2 flex items-center justify-between">
            <span>Specialist Badging Ranks</span>
            <span className="text-amber-600 font-extrabold">{completedLessonsCount}/12 Modules Done</span>
          </h3>

          <div className="space-y-3">
            {certifications.map((tier) => (
              <div 
                key={tier.title}
                className={`p-4 rounded-2xl border transition-all ${
                  tier.done 
                    ? "bg-amber-50/40 border-amber-300 text-neutral-900 shadow-xs" 
                    : "bg-neutral-50/50 border-neutral-200 text-neutral-400"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2.5">
                    <Trophy className={`w-5 h-5 shrink-0 ${tier.done ? "text-amber-500 fill-amber-300" : "text-neutral-300"}`} />
                    <div>
                      <h4 className="text-xs font-bold">{tier.title}</h4>
                      <p className="text-[10px] text-neutral-500 font-medium leading-normal mt-0.5">{tier.spec}</p>
                    </div>
                  </div>
                  <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase leading-none ${
                    tier.done ? "bg-amber-400 text-black" : "bg-neutral-100 text-neutral-400 border"
                  }`}>
                    {tier.done ? "ACTIVE" : "LOCKED"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right accreditation panel and Exam block (7-cols) */}
        <div className="lg:col-span-7">
          
          {certificateUnlocked ? (
            /* PASSED ACCREDITATION BADGE */
            <div className="bg-white border-2 border-black rounded-[2.5rem] p-8 text-center shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] space-y-6">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center text-4xl mx-auto shadow-sm animate-bounce">
                👑
              </div>
              <div>
                <h2 className="text-2xl font-bold text-neutral-950">Accredited Sovereign Closer!</h2>
                <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto leading-relaxed">
                  Congratulations! You mapped all active chapters, completed workbook matrices, and validated 100% scores in the closing exam.
                </p>
              </div>

              <div className="bg-[#121212] text-white p-5 rounded-2xl border flex items-center justify-between text-left">
                <div className="space-y-1">
                  <p className="text-[9px] uppercase font-bold tracking-widest text-amber-400">Credential Status:</p>
                  <p className="font-bold text-sm">DM CONVERSION SPECIALIST</p>
                  <p className="text-[10px] text-neutral-400 font-mono">ID: ALUMNI_OS_6839</p>
                </div>
                <div className="text-3xl">🛡️</div>
              </div>

              <p className="text-xs text-neutral-400 font-semibold italic">Your premium badges and credentials are saved inside your account profile locally.</p>
            </div>
          ) : examActive ? (
            /* FINAL EXAM BOARD UNIT */
            <div className="bg-white border-2 border-black rounded-[2.5rem] p-8 shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] space-y-5">
              
              <div className="flex justify-between items-center text-xs font-bold uppercase text-neutral-400 border-b pb-2 mb-2">
                <span>Accredited graduation exam</span>
                <span className="text-amber-600">Question {currentQIdx + 1} of {EXAM_QUESTIONS.length}</span>
              </div>

              {examFinished ? (
                /* EXAM GRADING CARD */
                <div className="space-y-5 animate-fadeIn">
                  <div className="text-center space-y-2">
                    <Trophy className="w-12 h-12 text-amber-500 mx-auto fill-amber-300" />
                    <h3 className="text-lg font-bold text-neutral-900">Final Grading Complete</h3>
                    <p className="text-xs text-neutral-500">You scored <b>{examScore}/{EXAM_QUESTIONS.length} Correct Answers</b></p>
                  </div>

                  {examScore === EXAM_QUESTIONS.length ? (
                    <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-center text-emerald-800 text-xs leading-relaxed font-semibold">
                      ✓ 100% Score! Graduation certified! Your badge has been permanently attached to your progress dashboard. Awesome work!
                    </div>
                  ) : (
                    <div className="p-4 bg-rose-50 border border-rose-300 rounded-xl text-center text-rose-800 text-xs leading-relaxed">
                      ✗ Missed a question. The board requires 100% correct answers (4/4) to unlock Sovereign Closer badges. Retake exam to review mistakes.
                    </div>
                  )}

                  <div className="flex gap-2.5">
                    <button
                      onClick={handleResetExam}
                      className="w-full py-3 bg-neutral-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-all uppercase"
                    >
                      Retake Graduation Exam
                    </button>
                  </div>
                </div>
              ) : (
                /* QUESTION FEED */
                <div className="space-y-4 animate-fadeIn">
                  <h4 className="text-sm font-bold text-neutral-900 bg-neutral-50 p-4 border rounded-xl leading-relaxed">
                    {EXAM_QUESTIONS[currentQIdx].q}
                  </h4>

                  <div className="space-y-2">
                    {EXAM_QUESTIONS[currentQIdx].options.map((opt, oIdx) => {
                      const isSelected = selectedOpt === oIdx;
                      const isCorrect = oIdx === EXAM_QUESTIONS[currentQIdx].correct;

                      let optStyle = "bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50 hover:border-amber-300";
                      
                      if (selectedOpt !== null) {
                        if (isSelected) {
                          optStyle = isCorrect ? "bg-emerald-50 border-emerald-400 text-emerald-800 font-bold" : "bg-rose-50 border-rose-400 text-rose-800 font-bold";
                        } else if (isCorrect) {
                          optStyle = "bg-emerald-50 border-emerald-400 text-emerald-800 font-bold";
                        } else {
                          optStyle = "opacity-55 bg-neutral-50 border-neutral-100 text-neutral-400";
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          disabled={selectedOpt !== null}
                          onClick={() => handleSelectOption(oIdx)}
                          className={`w-full text-left p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-3 transition-all ${optStyle}`}
                        >
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[10px] font-bold shrink-0 ${
                            isSelected ? "bg-amber-400 text-black border-amber-400" : "bg-neutral-100 text-neutral-600"
                          }`}>
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedOpt !== null && (
                    <div className="mt-4 pt-4 border-t space-y-4 animate-fadeIn">
                      <p className="text-xs text-neutral-600 italic bg-neutral-50 p-3 rounded-lg border font-semibold leading-relaxed">
                        <b>Rationale:</b> {EXAM_QUESTIONS[currentQIdx].explanation}
                      </p>
                      <button
                        onClick={handleNextQuestion}
                        className="w-full bg-[#121212] hover:bg-black text-white py-3 rounded-xl text-xs font-bold transition-all uppercase"
                      >
                        Proceed <ArrowRight className="w-4 h-4 ml-1 inline" />
                      </button>
                    </div>
                  )}

                </div>
              )}

            </div>
          ) : (
            /* STANDBY PANEL WITH ENTRANCE TRIGGER */
            <div className="bg-neutral-50 border border-neutral-200 rounded-[2.5rem] p-10 text-center flex flex-col items-center justify-center min-h-[420px] space-y-4">
              <ClipboardCheck className="w-12 h-12 text-amber-500 fill-amber-100 animate-pulse" />
              <div>
                <h3 className="text-lg font-bold text-neutral-900">The Graduation Accreditation Board</h3>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto mt-1 leading-relaxed">
                  Earn your seal! This 4-question exam verifies vocabulary diagnostic structures, objection pacing, and value mapping skills. Score 100% to download graduation credentials.
                </p>
              </div>

              <button
                onClick={() => setExamActive(true)}
                className="bg-neutral-900 hover:bg-black text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md mt-2 flex items-center gap-1.5 cursor-pointer"
              >
                Initiate Core Exam Unit
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
