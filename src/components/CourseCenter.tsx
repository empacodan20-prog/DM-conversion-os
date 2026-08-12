import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, Pause, BookOpen, Clock, CheckCircle, GraduationCap, 
  ChevronRight, ArrowRight, Volume2, Video, Award, RefreshCw 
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

  const [activeTab, setActiveTab] = useState<'video' | 'audio' | 'written'>('written');

  // Audio Player State & Hooks
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState<number>(1);
  const [audioProgress, setAudioProgress] = useState(0); // 0 to 100
  const audioIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Simulated Video Player state
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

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
    // Reset Quiz
    setSelectedOption(null);
    setQuizSubmitted(false);
    setQuizPassed(false);
    setCurrentQuestionIndex(0);
    setActionsCompleted({});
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
            Learn high-ticket closing frameworks and buyer psychological systems that turn cold chats to gold receipts.
          </p>
        </div>
        <div className="bg-amber-50 text-amber-800 font-semibold border border-amber-200 px-4 py-2 rounded-2xl text-sm shrink-0">
          Completed: {completedLessonIds.length} / 12 Lessons
        </div>
      </div>

      {/* Main Framework Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (5/12 span): Lesson Directory List */}
        <div className="lg:col-span-4 bg-white border border-neutral-100 rounded-3xl p-5 shadow-sm space-y-3">
          <h3 className="text-base font-bold text-neutral-900 mb-2 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-500" /> 12-Module Syllabus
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

            {/* Support Media Tabs Selector */}
            <div className="flex border-b border-neutral-100 gap-2 mb-6">
              {[
                { id: "written", label: "Diagnostic Guide", icon: BookOpen },
                { id: "video", label: "Video Coaching", icon: Video },
                { id: "audio", label: "Audio Support", icon: Volume2 }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 font-bold text-xs py-3 px-4 border-b-2 transition-all ${
                    activeTab === tab.id 
                      ? "border-amber-500 text-neutral-900" 
                      : "border-transparent text-neutral-400 hover:text-neutral-600"
                  }`}
                >
                  <tab.icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB CONTENT: WRITTEN */}
            {activeTab === "written" && (
              <div className="space-y-4">
                {activeLesson.writtenContent.map((para, idx) => (
                  <p key={idx} className="text-neutral-700 text-sm leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            )}

            {/* TAB CONTENT: VIDEO */}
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

            {/* TAB CONTENT: AUDIO */}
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

            {/* Key Takeaways */}
            <div className="mt-8 space-y-3">
              <h3 className="text-sm font-bold text-neutral-900 border-l-2 border-amber-500 pl-2">
                Academy Key Takeaways
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {activeLesson.keyTakeaways.map((takeaway, idx) => (
                  <div key={idx} className="bg-neutral-50 px-4 py-3 rounded-2xl border text-xs text-neutral-700 font-medium">
                    {takeaway}
                  </div>
                ))}
              </div>
            </div>

            {/* Action Steps Checklist */}
            <div className="mt-6 space-y-3">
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
                          // Complete next lesson if any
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
