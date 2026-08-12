import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, Pause, BookOpen, Clock, CheckCircle, GraduationCap, 
  ChevronRight, ArrowRight, Volume2, Video, Award, RefreshCw,
  MessageSquare, Lightbulb, AlertTriangle, ShieldCheck, FileText,
  Target, Sparkles, Copy, Check, Flame, Zap, ThumbsDown, ThumbsUp,
  Brain, User, HelpCircle
} from 'lucide-react';
import { Lesson, QuizQuestion } from '../types';

interface CourseCenterProps {
  lessons: Lesson[];
  completedLessonIds: number[];
  onCompleteLesson: (id: number) => void;
  xpPoints: number;
  addXP: (amount: number) => void;
  logActivity: (text: string) => void;
}

export const CourseCenter: React.FC<CourseCenterProps> = ({
  lessons,
  completedLessonIds,
  onCompleteLesson,
  xpPoints,
  addXP,
  logActivity
}) => {
  const [activeLessonId, setActiveLessonId] = useState<number>(1);
  const activeLesson = lessons.find(l => l.id === activeLessonId) || lessons[0];

  const [activeTab, setActiveTab] = useState<'written' | 'story' | 'dms' | 'practice' | 'video' | 'audio'>('written');

  // Audio Player State & Hooks
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState<number>(1);
  const [audioProgress, setAudioProgress] = useState(0); // 0 to 100
  const audioIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Simulated Video Player state
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Interactive Lesson States
  const [copiedScriptIndex, setCopiedScriptIndex] = useState<number | null>(null);
  const [showPracticeAnswer, setShowPracticeAnswer] = useState(false);
  const [challengeCompleted, setChallengeCompleted] = useState(false);

  // Quiz States
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizPassed, setQuizPassed] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Actions Checklists
  const [actionsCompleted, setActionsCompleted] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    // Reset active lesson sub-states when switching lessons
    setIsPlayingAudio(false);
    setAudioProgress(0);
    setIsPlayingVideo(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
    // Reset Quiz & Interactive States
    setSelectedOption(null);
    setQuizSubmitted(false);
    setQuizPassed(false);
    setCurrentQuestionIndex(0);
    setActionsCompleted({});
    setCopiedScriptIndex(null);
    setShowPracticeAnswer(false);
    setChallengeCompleted(false);
  }, [activeLessonId]);

  // Handle Audio play interval simulation
  useEffect(() => {
    if (isPlayingAudio) {
      audioIntervalRef.current = setInterval(() => {
        setAudioProgress((prev) => {
          if (prev >= 100) {
            setIsPlayingAudio(false);
            if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
            return 100;
          }
          return prev + (1 * audioSpeed);
        });
      }, 1000);
    } else {
      if (audioIntervalRef.current) {
        clearInterval(audioIntervalRef.current);
      }
    }
    return () => {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    };
  }, [isPlayingAudio, audioSpeed]);

  const handleToggleAudio = () => {
    setIsPlayingAudio(!isPlayingAudio);
    if (!isPlayingAudio) {
      logActivity(`Listened to Audio support for lesson: ${activeLesson.title}`);
    }
  };

  const handleToggleVideo = () => {
    if (videoRef.current) {
      if (isPlayingVideo) {
        videoRef.current.pause();
        setIsPlayingVideo(false);
      } else {
        videoRef.current.play();
        setIsPlayingVideo(true);
        logActivity(`Watched premium video lesson: ${activeLesson.title}`);
      }
    }
  };

  const toggleActionStep = (index: number) => {
    const key = `${activeLessonId}-${index}`;
    setActionsCompleted(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleCopyScript = (text: string, index: number) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedScriptIndex(index);
    logActivity(`Copied script template from ${activeLesson.title}`);
    setTimeout(() => setCopiedScriptIndex(null), 2000);
  };

  const handleCompleteChallenge = () => {
    if (!challengeCompleted) {
      setChallengeCompleted(true);
      addXP(100);
      logActivity(`Completed Action Challenge for Lesson ${activeLesson.id} (+100 XP)`);
    }
  };

  const activeQuestion = activeLesson.quiz[currentQuestionIndex];

  const handleSelectOption = (idx: number) => {
    if (quizSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitQuiz = () => {
    if (selectedOption === null || quizSubmitted) return;

    setQuizSubmitted(true);
    const correct = selectedOption === activeQuestion.correctAnswer;
    setQuizPassed(correct);

    if (correct) {
      addXP(50);
      logActivity(`Passed Quiz for lesson: ${activeLesson.title} (+50 XP)`);
      if (!completedLessonIds.includes(activeLesson.id)) {
        onCompleteLesson(activeLesson.id);
      }
    } else {
      logActivity(`Quiz attempt failed for lesson: ${activeLesson.title}`);
    }
  };

  const handleNextQuizQuestion = () => {
    if (currentQuestionIndex + 1 < activeLesson.quiz.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setQuizSubmitted(false);
      setQuizPassed(false);
    }
  };

  return (
    <div className="space-y-6" id="course-tab">
      
      {/* Academy Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-amber-500" /> DM Conversion Academy
          </h1>
          <p className="text-sm text-neutral-500">
            Learn high-ticket closing frameworks, buyer psychological systems, and battle-tested scripts that turn cold chats into gold receipts.
          </p>
        </div>
        <div className="bg-amber-50 text-amber-800 font-semibold border border-amber-200 px-4 py-2 rounded-2xl text-sm shrink-0">
          Completed: {completedLessonIds.length} / 12 Lessons
        </div>
      </div>

      {/* Main Framework Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (4/12 span): Lesson Directory List */}
        <div className="lg:col-span-4 bg-white border border-neutral-100 rounded-3xl p-5 shadow-sm space-y-3">
          <h3 className="text-base font-bold text-neutral-900 mb-2 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-500" /> 12-Module Masterclass
          </h3>
          <div className="space-y-2 max-h-[580px] overflow-y-auto pr-1">
            {lessons.map((lesson) => {
              const isActive = lesson.id === activeLessonId;
              const isComp = completedLessonIds.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex justify-between items-center ${
                    isActive 
                      ? "bg-neutral-900 border-neutral-900 text-white shadow-md shadow-neutral-900/10" 
                      : "bg-white border-neutral-100 hover:border-amber-300 hover:bg-neutral-50 text-neutral-800"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      isActive 
                        ? "bg-amber-400 text-black" 
                        : "bg-neutral-100 text-neutral-600"
                    }`}>
                      {lesson.id}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold leading-tight">{lesson.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-[9px] font-semibold px-2 py-0.2 px-1.5 rounded-full ${
                          isActive ? "bg-white/10 text-amber-400" : "bg-neutral-100 text-neutral-500"
                        }`}>
                          {lesson.category}
                        </span>
                        <span className="text-[10px] text-neutral-400 font-medium flex items-center gap-0.5">
                          <Clock className="w-2.5 h-2.5" /> {lesson.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {isComp ? (
                    <CheckCircle className={`w-5 h-5 shrink-0 ${isActive ? "text-amber-400 fill-amber-400 bg-black text-black" : "text-amber-500 fill-amber-50"}`} />
                  ) : (
                    <ChevronRight className={`w-4 h-4 text-neutral-400 shrink-0`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column (8/12 span): Active Study Workspace */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Active Work Unit Sheet */}
          <div className="bg-white border border-neutral-100 rounded-3xl p-6 shadow-sm">
            <div className="flex justify-between items-start gap-4 mb-5 pb-4 border-b border-neutral-100">
              <div>
                <span className="bg-amber-100 text-amber-800 text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full">
                  Lesson {activeLesson.id}: {activeLesson.category}
                </span>
                <h2 className="text-2xl font-bold text-neutral-900 mt-2">
                  {activeLesson.title}
                </h2>
                <p className="text-sm text-neutral-500 mt-1">
                  {activeLesson.summary}
                </p>
              </div>
            </div>

            {/* Interactive Module Tabs Selector */}
            <div className="flex border-b border-neutral-100 gap-1 mb-6 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: "written", label: "Diagnostic Guide", icon: BookOpen },
                { id: "story", label: "Story & Psychology", icon: Brain },
                { id: "dms", label: "DM Scripts & Real Chat", icon: MessageSquare },
                { id: "practice", label: "Practice & Cheat Sheet", icon: Target },
                { id: "video", label: "Video Coaching", icon: Video },
                { id: "audio", label: "Audio Support", icon: Volume2 }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 font-bold text-xs py-2.5 px-3 border-b-2 whitespace-nowrap transition-all ${
                    activeTab === tab.id 
                      ? "border-amber-500 text-neutral-900 bg-amber-50/50 rounded-t-xl" 
                      : "border-transparent text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50 rounded-t-xl"
                  }`}
                >
                  <tab.icon className={`w-3.5 h-3.5 ${activeTab === tab.id ? "text-amber-500" : ""}`} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB CONTENT 1: WRITTEN DIAGNOSTIC GUIDE */}
            {activeTab === "written" && (
              <div className="space-y-6">
                <div className="space-y-4">
                  {activeLesson.writtenContent.map((para, idx) => (
                    <p key={idx} className="text-neutral-700 text-sm leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                {/* Key Takeaways */}
                <div className="pt-4 space-y-3">
                  <h3 className="text-sm font-bold text-neutral-900 border-l-2 border-amber-500 pl-2">
                    Academy Key Takeaways
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {activeLesson.keyTakeaways.map((takeaway, idx) => (
                      <div key={idx} className="bg-neutral-50 p-3.5 rounded-2xl border text-xs text-neutral-700 font-medium flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Steps Checklist */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-neutral-900 border-l-2 border-amber-500 pl-2">
                    Required Action Steps
                  </h3>
                  <div className="space-y-2">
                    {activeLesson.actionSteps.map((step, index) => {
                      const key = `${activeLessonId}-${index}`;
                      const isDone = actionsCompleted[key] || false;
                      return (
                        <div 
                          key={index}
                          onClick={() => toggleActionStep(index)}
                          className={`flex items-center gap-3 p-3 rounded-xl border text-xs cursor-pointer select-none transition-all ${
                            isDone 
                              ? "bg-amber-50/40 border-amber-100 text-neutral-400 line-through" 
                              : "bg-white border-neutral-200 hover:bg-neutral-50 text-neutral-700"
                          }`}
                        >
                          <div className={`w-4.5 h-4.5 rounded flex items-center justify-center border shrink-0 ${
                            isDone ? "bg-amber-500 border-amber-500 text-white" : "border-neutral-300"
                          }`}>
                            {isDone && "✓"}
                          </div>
                          <span>{step}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: STORY & SALES PSYCHOLOGY */}
            {activeTab === "story" && (
              <div className="space-y-6">
                {/* Real-Life Case Study */}
                {activeLesson.story && (
                  <div className="bg-gradient-to-br from-neutral-900 to-neutral-950 text-white p-5 rounded-2xl space-y-4 border border-neutral-800 shadow-sm">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                        <Flame className="w-4 h-4" /> Case Study: {activeLesson.story.title}
                      </div>
                      <span className="text-[10px] bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2.5 py-0.5 rounded-full font-semibold">
                        {activeLesson.story.character} • {activeLesson.story.niche}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="bg-white/5 p-3.5 rounded-xl border border-white/10 space-y-1">
                        <span className="font-bold text-amber-400 block">The Core Problem:</span>
                        <p className="text-neutral-300 leading-relaxed">{activeLesson.story.problem}</p>
                      </div>
                      <div className="bg-white/5 p-3.5 rounded-xl border border-white/10 space-y-1">
                        <span className="font-bold text-amber-400 block">The Escalating Tension:</span>
                        <p className="text-neutral-300 leading-relaxed">{activeLesson.story.tension}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="bg-rose-950/40 border border-rose-500/30 p-3.5 rounded-xl text-rose-200">
                        <span className="font-bold text-rose-400 flex items-center gap-1 mb-1">
                          <AlertTriangle className="w-3.5 h-3.5" /> The Critical Mistake:
                        </span>
                        <p className="leading-relaxed">{activeLesson.story.mistake}</p>
                      </div>

                      <div className="bg-emerald-950/40 border border-emerald-500/30 p-3.5 rounded-xl text-emerald-200">
                        <span className="font-bold text-emerald-400 flex items-center gap-1 mb-1">
                          <Zap className="w-3.5 h-3.5" /> The Key Realization:
                        </span>
                        <p className="leading-relaxed">{activeLesson.story.realization}</p>
                      </div>
                    </div>

                    <div className="bg-amber-400/10 border border-amber-400/30 p-3.5 rounded-xl text-xs space-y-1">
                      <span className="font-bold text-amber-400 block">Strategic Solution & Result:</span>
                      <p className="text-amber-100 leading-relaxed">{activeLesson.story.solution}</p>
                      <p className="text-amber-300 font-bold mt-1">✓ Result: {activeLesson.story.result}</p>
                    </div>
                  </div>
                )}

                {/* Sales Psychology Insights */}
                {activeLesson.salesPsychology && (
                  <div className="space-y-4 pt-2">
                    <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                      <Brain className="w-4 h-4 text-amber-500" /> Buyer Psychology & Triggers
                    </h3>

                    <div className="bg-amber-50/60 border border-amber-200/80 p-4 rounded-2xl text-xs text-neutral-800 leading-relaxed">
                      <span className="font-extrabold text-amber-900 block mb-1 uppercase tracking-wider text-[10px]">Strategic Concept</span>
                      <p className="font-bold text-sm text-neutral-900 mb-2">{activeLesson.salesPsychology.headline}</p>
                    </div>

                    {/* Psychology Points */}
                    {activeLesson.salesPsychology.points && activeLesson.salesPsychology.points.length > 0 && (
                      <div className="space-y-3">
                        <span className="text-xs font-bold text-neutral-700 block">Psychological Breakdown Points:</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {activeLesson.salesPsychology.points.map((pt, idx) => (
                            <div key={idx} className="bg-neutral-900 text-white p-3.5 rounded-2xl border border-neutral-800 space-y-1.5 shadow-xs">
                              <span className="text-amber-400 font-bold text-xs flex items-center gap-1.5">
                                <Zap className="w-3.5 h-3.5 shrink-0" /> {pt.concept}
                              </span>
                              <p className="text-neutral-300 text-xs leading-relaxed">{pt.explanation}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT 3: DM SCRIPTS & REAL CHAT */}
            {activeTab === "dms" && (
              <div className="space-y-6">
                
                {/* Real DM Conversation Analysis */}
                {activeLesson.realDmConversations && activeLesson.realDmConversations.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-amber-500" /> Real DM Conversation Breakdown
                    </h3>

                    {activeLesson.realDmConversations.map((conv, cIdx) => (
                      <div key={cIdx} className="space-y-3 bg-neutral-50 p-4 rounded-2xl border border-neutral-200">
                        <h4 className="text-xs font-bold text-neutral-900 flex items-center gap-1.5">
                          <span className="bg-amber-400 text-black px-2 py-0.5 rounded-full text-[10px]">Case {cIdx + 1}</span>
                          {conv.title}
                        </h4>

                        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3 max-h-[380px] overflow-y-auto">
                          {conv.messages.map((msg, idx) => {
                            const isSeller = msg.sender === 'SELLER';
                            const isNote = msg.sender === 'NOTE';

                            if (isNote) {
                              return (
                                <div key={idx} className="my-2 bg-amber-400/10 border border-amber-400/30 p-2.5 rounded-xl text-center text-amber-200 text-xs">
                                  <span className="font-bold">💡 Note: </span>{msg.message}
                                </div>
                              );
                            }

                            return (
                              <div key={idx} className={`flex flex-col ${isSeller ? "items-end" : "items-start"}`}>
                                <div className="flex items-center gap-1.5 mb-1 text-[10px] text-neutral-400">
                                  <span className="font-bold">{isSeller ? "You (Seller)" : "Prospect"}</span>
                                </div>
                                <div className={`p-3 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                                  isSeller 
                                    ? "bg-amber-400 text-neutral-950 font-medium rounded-br-xs" 
                                    : "bg-neutral-800 text-neutral-100 rounded-bl-xs border border-neutral-700"
                                }`}>
                                  {msg.message}
                                </div>
                                {msg.note && (
                                  <div className={`text-[10px] italic mt-1.5 px-2.5 py-1 rounded-lg max-w-[85%] flex items-center gap-1 ${
                                    isSeller 
                                      ? "bg-amber-400/10 text-amber-300 border border-amber-400/20" 
                                      : "bg-neutral-800/80 text-neutral-400"
                                  }`}>
                                    <Lightbulb className="w-3 h-3 shrink-0 text-amber-400" />
                                    <span>{msg.note}</span>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {conv.keyInsight && (
                          <div className="bg-amber-100/70 border border-amber-200 p-3 rounded-xl text-xs text-amber-950">
                            <b>Key Tactical Insight:</b> {conv.keyInsight}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Bad vs Better Examples */}
                {activeLesson.badVsBetterExamples && activeLesson.badVsBetterExamples.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-amber-500" /> Low vs. High-Converting Approaches
                    </h3>

                    <div className="space-y-4">
                      {activeLesson.badVsBetterExamples.map((ex, idx) => (
                        <div key={idx} className="bg-neutral-50 border rounded-2xl p-4 space-y-3">
                          <span className="text-xs font-bold text-neutral-800 bg-white border px-2.5 py-1 rounded-full inline-block">
                            Scenario: {ex.title}
                          </span>

                          {ex.customerPrompt && (
                            <div className="bg-white p-2.5 rounded-xl border text-xs text-neutral-700">
                              <b>Prospect says:</b> "{ex.customerPrompt}"
                            </div>
                          )}

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            <div className="bg-rose-50 border border-rose-200 p-3 rounded-xl space-y-1.5">
                              <div className="font-bold text-rose-800 flex items-center gap-1 text-[11px]">
                                ✕ Low-Converting Response:
                              </div>
                              <p className="font-mono text-[11px] text-rose-950 bg-white/70 p-2 rounded-lg border border-rose-200">
                                "{ex.badReply}"
                              </p>
                              <p className="text-[10px] text-rose-700 italic">
                                <b>Why it fails:</b> {ex.badExplanation}
                              </p>
                            </div>

                            <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl space-y-1.5">
                              <div className="font-bold text-emerald-800 flex items-center gap-1 text-[11px]">
                                ✓ Golden Closing Response:
                              </div>
                              <p className="font-mono text-[11px] text-emerald-950 bg-white/70 p-2 rounded-lg border border-emerald-200">
                                "{ex.betterReply}"
                              </p>
                              <p className="text-[10px] text-emerald-700 italic">
                                <b>Why it converts:</b> {ex.betterExplanation}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Before vs After */}
                {activeLesson.beforeVsAfter && activeLesson.beforeVsAfter.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500" /> Before vs. After Transformation
                    </h3>

                    <div className="space-y-4">
                      {activeLesson.beforeVsAfter.map((ba, idx) => (
                        <div key={idx} className="bg-white border border-neutral-200 rounded-2xl p-4 space-y-3">
                          <span className="text-xs font-bold text-neutral-900 bg-neutral-100 px-2.5 py-1 rounded-full inline-block">
                            Scenario: {ba.scenario}
                          </span>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            <div className="bg-neutral-100 p-3 rounded-xl space-y-1 border">
                              <span className="font-bold text-neutral-600 text-[11px] block">Before (Old Script):</span>
                              <p className="font-mono text-[11px] text-neutral-800">"{ba.before}"</p>
                            </div>
                            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl space-y-1">
                              <span className="font-bold text-amber-900 text-[11px] block">After (High-Converting Script):</span>
                              <p className="font-mono text-[11px] text-amber-950">"{ba.after}"</p>
                            </div>
                          </div>

                          <div className="text-[11px] bg-neutral-50 p-2.5 rounded-xl border text-neutral-700">
                            <b>Strategic Difference:</b> {ba.strategicDifference}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Plug & Play Scripts */}
                {activeLesson.scripts && activeLesson.scripts.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-amber-500" /> Plug-and-Play Word-for-Word Scripts
                    </h3>

                    <div className="space-y-4">
                      {activeLesson.scripts.map((sc, idx) => (
                        <div key={idx} className="bg-white border border-neutral-200 rounded-2xl p-4 space-y-3 shadow-xs">
                          <div className="flex justify-between items-center">
                            <div>
                              <span className="text-[10px] bg-amber-100 text-amber-900 font-extrabold uppercase px-2 py-0.5 rounded-full">
                                {sc.situation}
                              </span>
                              <h4 className="text-xs font-bold text-neutral-900 mt-1">{sc.title}</h4>
                            </div>
                            <button
                              onClick={() => handleCopyScript(sc.scriptText, idx)}
                              className={`flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                                copiedScriptIndex === idx 
                                  ? "bg-emerald-500 text-white border-emerald-500" 
                                  : "bg-neutral-900 hover:bg-black text-white border-neutral-900"
                              }`}
                            >
                              {copiedScriptIndex === idx ? (
                                <> <Check className="w-3.5 h-3.5" /> Copied! </>
                              ) : (
                                <> <Copy className="w-3.5 h-3.5" /> Copy Script </>
                              )}
                            </button>
                          </div>

                          <div className="bg-neutral-900 text-amber-300 font-mono text-xs p-3.5 rounded-xl border border-neutral-800 leading-relaxed whitespace-pre-wrap">
                            {sc.scriptText}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] text-neutral-600">
                            <div className="bg-neutral-50 p-2.5 rounded-xl border">
                              <b className="text-neutral-900 block mb-0.5">When to Use:</b>
                              {sc.whenToUse}
                            </div>
                            {sc.customizationNotes && (
                              <div className="bg-amber-50/60 p-2.5 rounded-xl border border-amber-200/80">
                                <b className="text-amber-900 block mb-0.5">Customization Notes:</b>
                                {sc.customizationNotes}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT 4: PRACTICE & CHEAT SHEET */}
            {activeTab === "practice" && (
              <div className="space-y-6">
                
                {/* Practice Simulator Scenario */}
                {activeLesson.practiceScenario && (
                  <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 text-white space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="bg-amber-400 text-black text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full">
                        Interactive Practice Scenario
                      </span>
                      <span className="text-xs text-neutral-400 font-medium">Test Your Skills</span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center gap-3">
                        <User className="w-5 h-5 text-amber-400 shrink-0" />
                        <div>
                          <span className="font-bold text-amber-300">Context & Scenario: </span>
                          <span>{activeLesson.practiceScenario.customerContext}</span>
                        </div>
                      </div>

                      {activeLesson.practiceScenario.keyKeywordsToInclude && activeLesson.practiceScenario.keyKeywordsToInclude.length > 0 && (
                        <div className="bg-white/5 p-2.5 rounded-xl border border-white/10 text-[11px]">
                          <b className="text-amber-400 block mb-1">Keywords to Include in Your Response:</b>
                          <div className="flex flex-wrap gap-1.5">
                            {activeLesson.practiceScenario.keyKeywordsToInclude.map((kw, idx) => (
                              <span key={idx} className="bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded text-[10px]">
                                {kw}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="bg-black/60 p-3.5 rounded-xl border border-white/10 space-y-1">
                      <span className="text-[10px] text-neutral-400 uppercase font-bold">Prospect's Opening Message:</span>
                      <p className="font-mono text-xs text-amber-300">"{activeLesson.practiceScenario.customerMessage}"</p>
                    </div>

                    {/* Reveal Solution / Approach */}
                    <div className="pt-2">
                      <button
                        onClick={() => setShowPracticeAnswer(!showPracticeAnswer)}
                        className="w-full bg-amber-400 hover:bg-amber-300 text-black py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all uppercase tracking-wider cursor-pointer"
                      >
                        <HelpCircle className="w-4 h-4" />
                        {showPracticeAnswer ? "Hide Response Comparison" : "Reveal Ideal Closing Responses"}
                      </button>

                      {showPracticeAnswer && activeLesson.practiceScenario.suggestedAnswers && (
                        <div className="mt-3 space-y-3">
                          <div className="bg-rose-950/40 border border-rose-500/30 p-3.5 rounded-xl text-rose-200 text-xs space-y-1">
                            <span className="font-bold text-rose-400 flex items-center gap-1.5">
                              ✕ Amateur / Weak Response:
                            </span>
                            <p className="bg-black/40 p-2.5 rounded-lg font-mono text-rose-100 border border-rose-500/20">
                              "{activeLesson.practiceScenario.suggestedAnswers.weak}"
                            </p>
                          </div>

                          <div className="bg-emerald-950/60 border border-emerald-500/30 p-3.5 rounded-xl text-emerald-100 text-xs space-y-1">
                            <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                              <CheckCircle className="w-4 h-4" /> Recommended High-Converting Response:
                            </span>
                            <p className="bg-black/40 p-2.5 rounded-lg font-mono text-emerald-200 border border-emerald-500/20">
                              "{activeLesson.practiceScenario.suggestedAnswers.strong}"
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Module Cheat Sheet */}
                {activeLesson.cheatSheet && (
                  <div className="space-y-4 pt-2">
                    <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500" /> Module Quick Reference Cheat Sheet
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Golden Rules */}
                      {activeLesson.cheatSheet.threeToRemember && activeLesson.cheatSheet.threeToRemember.length > 0 && (
                        <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-2xl space-y-2">
                          <span className="text-xs font-extrabold text-amber-900 uppercase tracking-wider block">
                            3 Core Rules to Remember
                          </span>
                          <ul className="space-y-1.5 text-xs text-neutral-800">
                            {activeLesson.cheatSheet.threeToRemember.map((rule, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                                <span>{rule}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Red Flags */}
                      {activeLesson.cheatSheet.threeMistakesToAvoid && activeLesson.cheatSheet.threeMistakesToAvoid.length > 0 && (
                        <div className="bg-rose-50/80 border border-rose-200 p-4 rounded-2xl space-y-2">
                          <span className="text-xs font-extrabold text-rose-900 uppercase tracking-wider block">
                            3 Fatal Mistakes to Avoid
                          </span>
                          <ul className="space-y-1.5 text-xs text-neutral-800">
                            {activeLesson.cheatSheet.threeMistakesToAvoid.map((flag, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                                <span>{flag}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Quick Ref Scripts */}
                    {activeLesson.cheatSheet.threeScriptsToSave && activeLesson.cheatSheet.threeScriptsToSave.length > 0 && (
                      <div className="bg-neutral-50 border p-4 rounded-2xl space-y-2">
                        <span className="text-xs font-bold text-neutral-900 block">3 Power Scripts to Save:</span>
                        <div className="space-y-2">
                          {activeLesson.cheatSheet.threeScriptsToSave.map((item, idx) => (
                            <div key={idx} className="bg-white border text-xs p-3 rounded-xl text-neutral-800 space-y-1">
                              <div className="flex justify-between items-center font-bold text-amber-900 text-[11px]">
                                <span>{item.title}</span>
                                <button 
                                  onClick={() => handleCopyScript(item.script, 999 + idx)}
                                  className="text-neutral-500 hover:text-neutral-900 flex items-center gap-1 text-[10px] bg-neutral-100 px-2 py-0.5 rounded border"
                                >
                                  <Copy className="w-3 h-3" /> Copy
                                </button>
                              </div>
                              <p className="font-mono text-[11px] text-neutral-700 bg-neutral-50 p-2 rounded-lg border">{item.script}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Action Challenge Block */}
                {activeLesson.actionChallenge && (
                  <div className="bg-gradient-to-r from-amber-400 to-amber-300 text-black p-5 rounded-2xl space-y-3 shadow-sm border border-amber-400">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                        <Zap className="w-4 h-4 fill-black" /> Action Challenge: {activeLesson.actionChallenge.title}
                      </span>
                      <span className="text-[10px] bg-black/10 text-neutral-900 font-bold px-2 py-0.5 rounded-full">
                        Est: {activeLesson.actionChallenge.estimatedTime}
                      </span>
                    </div>

                    <p className="text-xs font-bold leading-relaxed text-neutral-900">
                      {activeLesson.actionChallenge.task}
                    </p>

                    {!challengeCompleted ? (
                      <button
                        onClick={handleCompleteChallenge}
                        className="bg-black hover:bg-neutral-900 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all uppercase tracking-wider shadow-sm cursor-pointer"
                      >
                        Mark Challenge Complete (+100 XP)
                      </button>
                    ) : (
                      <p className="text-[11px] font-semibold text-neutral-800">
                        🎉 Great job executing! Your account has been credited with +100 XP.
                      </p>
                    )}
                  </div>
                )}

              </div>
            )}

            {/* TAB CONTENT 5: VIDEO */}
            {activeTab === "video" && (
              <div className="space-y-4">
                <div className="relative aspect-video bg-neutral-950 rounded-2xl overflow-hidden border border-neutral-800 flex items-center justify-center">
                  <video 
                    ref={videoRef}
                    playsInline
                    className="w-full h-full object-cover"
                    src={activeLesson.videoUrl}
                  />
                  
                  {/* Overlay Controls UI */}
                  {!isPlayingVideo && (
                    <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-10 text-center p-4">
                      <button 
                        onClick={handleToggleVideo}
                        className="w-14 h-14 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center hover:scale-105 hover:bg-amber-300 transition-all shadow-lg shadow-amber-400/20"
                      >
                        <Play className="w-6 h-6 fill-neutral-950 translate-x-0.5" />
                      </button>
                      <h4 className="text-white text-sm font-bold mt-3">Watch Training Simulation</h4>
                      <p className="text-neutral-400 text-xs mt-1">Simulated direct video walkthrough analysis ({activeLesson.duration})</p>
                    </div>
                  )}

                  {isPlayingVideo && (
                    <button 
                      onClick={handleToggleVideo}
                      className="absolute bottom-4 right-4 bg-black/70 py-2 px-3.5 rounded-xl text-white text-xs hover:bg-neutral-800 transition-all flex items-center gap-2"
                    >
                      <Pause className="w-3.5 h-3.5" /> Pause Walkthrough
                    </button>
                  )}
                </div>
                <div className="bg-neutral-50 px-4 py-3 rounded-xl border text-xs text-neutral-600 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500" /> Watch this simulation fully to enrich discovery strategies.
                </div>
              </div>
            )}

            {/* TAB CONTENT 6: AUDIO */}
            {activeTab === "audio" && (
              <div className="space-y-4">
                <div className="bg-neutral-950 border border-amber-500/10 rounded-2xl p-6 text-white">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs bg-amber-400 text-neutral-950 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Premium Audio Program
                    </span>
                    <span className="text-xs text-neutral-400">HQ 24kbps Stereo</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <button 
                      onClick={handleToggleAudio}
                      className="w-12 h-12 rounded-full bg-amber-400 hover:bg-amber-300 text-neutral-950 flex items-center justify-center transition-all shrink-0 shadow-md shadow-amber-400/20"
                    >
                      {isPlayingAudio ? <Pause className="w-5 h-5 fill-neutral-950" /> : <Play className="w-5 h-5 fill-neutral-950 translate-x-0.5" />}
                    </button>
                    <div className="flex-1">
                      <p className="font-semibold text-xs">{activeLesson.title}</p>
                      <p className="text-[10px] text-neutral-400">Audio Lecture Course support • {activeLesson.duration}</p>
                      
                      {/* Interactive Progress slider */}
                      <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden mt-3 cursor-pointer" onClick={() => setAudioProgress(50)}>
                        <div 
                          className="bg-amber-400 h-full rounded-full transition-all"
                          style={{ width: `${audioProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Playback Controls Footer */}
                  <div className="flex justify-between items-center mt-5 pt-4 border-t border-white/5 text-xs text-neutral-400">
                    <div className="flex items-center gap-1.5 text-neutral-300">
                      <Volume2 className="w-4 h-4 text-amber-400" />
                      <span>Background Audio Player Enabled</span>
                    </div>
                    <div className="flex gap-2">
                      {[1, 1.5, 2].map((spd) => (
                        <button
                          key={spd}
                          onClick={() => setAudioSpeed(spd)}
                          className={`px-2 py-0.5 rounded-md font-bold text-[10px] transition-all border ${
                            audioSpeed === spd 
                              ? "bg-amber-400 border-amber-400 text-black font-extrabold" 
                              : "border-white/10 hover:border-white/30 text-white"
                          }`}
                        >
                          {spd}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Quiz Segment */}
          {activeQuestion && (
            <div className="bg-white border border-neutral-100 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center mb-1">
                <h3 className="text-base font-bold text-neutral-950 flex items-center gap-1.5">
                  <GraduationCap className="w-5 h-5 text-amber-500" /> Module Test Block
                </h3>
                <span className="text-xs text-neutral-400 font-bold">
                  Question {currentQuestionIndex + 1} of {activeLesson.quiz.length}
                </span>
              </div>
              
              <h4 className="text-sm font-bold text-neutral-900 bg-neutral-50 p-4 rounded-xl border leading-relaxed">
                {activeQuestion.question}
              </h4>

              <div className="space-y-2">
                {activeQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectAnswerIdx = idx === activeQuestion.correctAnswer;
                  
                  let optionStyles = "bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50 hover:border-amber-300";
                  if (quizSubmitted) {
                    if (isSelected) {
                      optionStyles = quizPassed ? "bg-emerald-50 border-emerald-300 text-emerald-800" : "bg-rose-50 border-rose-300 text-rose-800";
                    } else if (isCorrectAnswerIdx) {
                      optionStyles = "bg-emerald-50 border-emerald-300 text-emerald-800";
                    } else {
                      optionStyles = "opacity-60 bg-neutral-50 border-neutral-100 text-neutral-400";
                    }
                  } else if (isSelected) {
                    optionStyles = "bg-neutral-950 border-neutral-950 text-white shadow-sm font-semibold";
                  }

                  return (
                    <button
                      key={idx}
                      disabled={quizSubmitted}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs text-neutral-700 font-medium transition-all flex items-center gap-2.5 ${optionStyles}`}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[10px] font-bold shrink-0 ${
                        isSelected 
                          ? "bg-amber-400 text-black border-amber-400" 
                          : "bg-neutral-100 border-neutral-200 text-neutral-600"
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Action bar */}
              {!quizSubmitted ? (
                <button
                  onClick={handleSubmitQuiz}
                  disabled={selectedOption === null}
                  className="w-full bg-neutral-900 hover:bg-black text-white disabled:bg-neutral-100 disabled:text-neutral-400 py-3 rounded-xl text-xs font-bold transition-all uppercase tracking-wider"
                >
                  Submit Answer Details
                </button>
              ) : (
                <div className="mt-4 pt-4 border-t border-neutral-100 space-y-4">
                  <div className={`p-4 rounded-2xl border text-xs ${quizPassed ? "bg-emerald-50/50 border-emerald-100 text-emerald-800" : "bg-rose-50/50 border-rose-100 text-rose-800"}`}>
                    <p className="font-bold flex items-center gap-1.5 text-sm">
                      {quizPassed ? "✓ Quiz Verified! Well done!" : "✗ Verification Failed. Retake recommended."}
                    </p>
                    <p className="mt-2 text-neutral-600 font-medium leading-relaxed">
                      <b>Rational Analysis:</b> {activeQuestion.explanation}
                    </p>
                  </div>

                  {currentQuestionIndex + 1 < activeLesson.quiz.length ? (
                    <button
                      onClick={handleNextQuizQuestion}
                      className="w-full bg-neutral-900 hover:bg-black text-white py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all uppercase"
                    >
                      Proceed to next question <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedOption(null);
                          setQuizSubmitted(false);
                          setQuizPassed(false);
                        }}
                        className="flex-1 bg-white hover:bg-neutral-50 text-neutral-700 border border-neutral-200 py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all uppercase"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Retake Quiz Challenge
                      </button>
                      <button
                        onClick={() => {
                          if (activeLessonId < 12) {
                            setActiveLessonId(prev => prev + 1);
                          }
                        }}
                        className="flex-1 bg-amber-400 hover:bg-amber-300 text-neutral-950 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all uppercase tracking-wide"
                      >
                        Advance to Lesson {activeLessonId < 12 ? activeLessonId + 1 : "Complete"} <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

