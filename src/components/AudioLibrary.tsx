import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, Volume2, BookOpen, Clock, Award, 
  ChevronRight, Bookmark, AlertCircle, Save, Check 
} from 'lucide-react';
import { Lesson } from '../types';

interface AudioLibraryProps {
  lessons: Lesson[];
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
}

export const AudioLibrary: React.FC<AudioLibraryProps> = ({
  lessons,
  logActivity,
  addXP
}) => {
  const audioLessons = lessons.filter(l => l.category !== "Bonus");
  const [selectedLessonId, setSelectedLessonId] = useState<number>(1);
  const activeLesson = audioLessons.find(l => l.id === selectedLessonId) || audioLessons[0];

  // Playback state managers
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [progress, setProgress] = useState(0); // 0 to 100
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<'Kore' | 'Zephyr' | 'Puck' | 'Fenrir'>('Kore');
  const [audioSource, setAudioSource] = useState<'gemini' | 'browser' | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  // Refs for Web Audio API (Gemini raw 16-bit PCM streaming)
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);
  const cachedAudiosRef = useRef<Record<string, AudioBuffer>>({});
  const animationRef = useRef<number | null>(null);
  
  // Web Speech API fallback refs
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Pad Notes
  const [notesText, setNotesText] = useState(() => {
    return localStorage.getItem('dm_coach_audio_notes') || '';
  });
  const [showNotesSaved, setShowNotesSaved] = useState(false);

  const stopAllPlayback = () => {
    // 1. Stop Gemini Audio (PCM)
    if (sourceNodeRef.current) {
      sourceNodeRef.current.onended = null;
      try {
        sourceNodeRef.current.stop();
      } catch (e) {
        // Safe catch
      }
      sourceNodeRef.current = null;
    }
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }

    // 2. Stop Browser Speech
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    setIsPlaying(false);
  };

  // Reset audio playback on switching lessons
  useEffect(() => {
    stopAllPlayback();
    setProgress(0);
    pausedTimeRef.current = 0;
  }, [selectedLessonId]);

  // Clean up all resources when component unmounts
  useEffect(() => {
    return () => {
      stopAllPlayback();
    };
  }, []);

  // Sync animation speeds with the Web Audio playback speed if it changes on the fly
  useEffect(() => {
    if (audioSource === 'gemini' && isPlaying && sourceNodeRef.current && audioContextRef.current) {
      try {
        sourceNodeRef.current.playbackRate.setValueAtTime(playbackSpeed, audioContextRef.current.currentTime);
      } catch (e) {
        // Ignore context errors
      }
    }
  }, [playbackSpeed, audioSource, isPlaying]);

  // Fallback simulator interval timer (only active if both speech services are offline)
  useEffect(() => {
    if (isPlaying && audioSource === null) {
      timerRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            if (timerRef.current) clearInterval(timerRef.current);
            return 100;
          }
          return prev + (0.5 * playbackSpeed);
        });
      }, 500);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, playbackSpeed, audioSource]);

  // Helper to fetch and build PCM Audio Buffer
  const fetchGeminiAudio = async (text: string, voice: string): Promise<AudioBuffer> => {
    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, voiceName: voice }),
    });

    if (!response.ok) {
      throw new Error('Server returned an error response.');
    }

    const data = await response.json();
    if (!data.base64Audio) {
      throw new Error('TTS content missing in server response.');
    }

    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioContextRef.current;

    const binaryString = window.atob(data.base64Audio);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    const dataView = new DataView(bytes.buffer);
    const numSamples = bytes.byteLength / 2;
    const floatData = new Float32Array(numSamples);
    for (let i = 0; i < numSamples; i++) {
      const sample = dataView.getInt16(i * 2, true);
      floatData[i] = sample / 32768;
    }

    const audioBuffer = ctx.createBuffer(1, numSamples, 24000);
    audioBuffer.getChannelData(0).set(floatData);
    return audioBuffer;
  };

  const startProgressLoop = (duration: number) => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);

    const updateProgress = () => {
      if (!audioContextRef.current) return;
      const ctx = audioContextRef.current;
      const elapsed = (ctx.currentTime - startTimeRef.current) * playbackSpeed + pausedTimeRef.current;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);

      if (pct < 100) {
        animationRef.current = requestAnimationFrame(updateProgress);
      } else {
        setIsPlaying(false);
        setProgress(100);
        pausedTimeRef.current = 0;
      }
    };
    animationRef.current = requestAnimationFrame(updateProgress);
  };

  const playPCM = (buffer: AudioBuffer) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = playbackSpeed;
    source.connect(ctx.destination);

    const offset = pausedTimeRef.current;
    source.start(0, offset);

    sourceNodeRef.current = source;
    startTimeRef.current = ctx.currentTime;
    setAudioSource('gemini');
    setIsPlaying(true);
    startProgressLoop(buffer.duration);

    logActivity(`Streaming high-fidelity Gemini AI audio lecture: Level ${activeLesson.id} - ${activeLesson.title}`);

    source.onended = () => {
      const currentElapsed = (ctx.currentTime - startTimeRef.current) * playbackSpeed + pausedTimeRef.current;
      if (currentElapsed >= buffer.duration - 0.2) {
        setIsPlaying(false);
        setProgress(100);
        pausedTimeRef.current = 0;
      }
    };
  };

  const handleTogglePlay = async () => {
    const textToRead = `Lesson ${activeLesson.id}: ${activeLesson.title}. ${activeLesson.summary}. ${activeLesson.writtenContent.join(". ")}`;

    if (isPlaying) {
      // Pause
      if (audioSource === 'gemini') {
        if (sourceNodeRef.current && audioContextRef.current) {
          const ctx = audioContextRef.current;
          const elapsed = (ctx.currentTime - startTimeRef.current) * playbackSpeed + pausedTimeRef.current;
          pausedTimeRef.current = Math.min(elapsed, (sourceNodeRef.current.buffer?.duration || elapsed));
          
          sourceNodeRef.current.onended = null;
          try {
            sourceNodeRef.current.stop();
          } catch (e) {}
          sourceNodeRef.current = null;
        }
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
          animationRef.current = null;
        }
        setIsPlaying(false);
      } else {
        // SpeechSynthesis browser pause
        if (window.speechSynthesis) {
          window.speechSynthesis.pause();
        }
        setIsPlaying(false);
      }
      return;
    }

    // Resume or Play New
    if (audioSource === 'gemini') {
      const cacheKey = `${selectedLessonId}-${selectedVoice}`;
      const buffer = cachedAudiosRef.current[cacheKey];
      if (buffer) {
        playPCM(buffer);
        return;
      }
    } else if (audioSource === 'browser') {
      if (window.speechSynthesis && window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setIsPlaying(true);
        return;
      }
    }

    // Otherwise, fetch and run fresh
    setIsLoadingAudio(true);
    const cacheKey = `${selectedLessonId}-${selectedVoice}`;
    try {
      let buffer = cachedAudiosRef.current[cacheKey];
      if (!buffer) {
        buffer = await fetchGeminiAudio(textToRead, selectedVoice);
        cachedAudiosRef.current[cacheKey] = buffer;
      }
      setIsLoadingAudio(false);
      playPCM(buffer);
    } catch (error) {
      console.warn("Gemini TTS fetch failed. Using native browser SpeechSynthesis fallback:", error);
      setIsLoadingAudio(false);
      
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(textToRead);
        utterance.rate = playbackSpeed;
        
        const voices = window.speechSynthesis.getVoices();
        const preferred = ['Google US English', 'Microsoft Zira', 'en-US', 'en-GB'];
        let matchedVoice = null;
        for (const name of preferred) {
          matchedVoice = voices.find(v => v.name.toLowerCase().includes(name.toLowerCase()));
          if (matchedVoice) break;
        }
        utterance.voice = matchedVoice || voices.find(v => v.lang.startsWith('en')) || voices[0];
        
        utterance.onend = () => {
          setIsPlaying(false);
          setProgress(100);
        };
        utterance.onerror = () => {
          setIsPlaying(false);
        };

        const totalLength = textToRead.length;
        utterance.onboundary = (event) => {
          if (event.name === 'word') {
            setProgress(Math.min((event.charIndex / totalLength) * 100, 100));
          }
        };

        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
        setIsPlaying(true);
        setAudioSource('browser');
        logActivity(`Streaming browser-synthesized audio: Level ${activeLesson.id} - ${activeLesson.title}`);
      } else {
        setIsPlaying(true);
        setAudioSource(null);
        logActivity(`Simulating offline lecture sequence: Level ${activeLesson.id} - ${activeLesson.title}`);
      }
    }
  };

  const handleSaveNotes = () => {
    localStorage.setItem('dm_coach_audio_notes', notesText);
    setShowNotesSaved(true);
    addXP(10);
    logActivity("Saved academy lecture notepad insights");
    setTimeout(() => setShowNotesSaved(false), 2000);
  };

  return (
    <div className="space-y-6" id="audio-tab">
      
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <Volume2 className="w-8 h-8 text-amber-500" /> Audio Library & Closer Programs
          </h1>
          <p className="text-sm text-neutral-500">
            [Module 11] Stream clear diagnostic closing audios. Study tactical pacing patterns and voice status loops during idle travel times.
          </p>
        </div>
      </div>

      {/* Main double column grid matching Geometric Balance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left list directory (4-cols) */}
        <div className="lg:col-span-4 bg-white border border-neutral-100 p-5 rounded-[2rem] shadow-sm space-y-3">
          <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest pl-1">Lecture Syllabus</h3>
          <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
            {audioLessons.map((item) => {
              const works = item.id === selectedLessonId;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedLessonId(item.id)}
                  className={`w-full text-left p-3 rounded-2xl border transition-all flex justify-between items-center ${
                    works 
                      ? "bg-neutral-900 border-neutral-900 text-white shadow-md" 
                      : "bg-white border-neutral-100 hover:border-amber-300 hover:bg-neutral-50 text-neutral-800"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      works ? "bg-amber-400 text-black border-amber-400" : "bg-neutral-100 text-neutral-600"
                    }`}>
                      {item.id}
                    </span>
                    <div className="truncate min-w-0">
                      <h4 className="text-xs font-bold truncate pr-2">{item.title}</h4>
                      <p className={`text-[9px] mt-0.5 font-medium ${works ? "text-amber-400/80" : "text-neutral-400"}`}>
                        {item.category} • {item.duration}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 ${works ? "text-amber-400" : "text-neutral-300"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right audio media block (8-cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Main geometric CD player card layout */}
          <div className="bg-[#121212] border-2 border-black rounded-[2.5rem] p-8 shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] text-white space-y-6">
            
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[9px] font-extrabold uppercase bg-amber-400 text-black px-2.5 py-0.5 rounded-full tracking-wider inline-block">
                  Level {activeLesson.id}: {activeLesson.category}
                </span>
                <h2 className="text-xl font-bold mt-2 text-white">{activeLesson.title} Program</h2>
                <p className="text-xs text-neutral-400 mt-1 max-w-md">{activeLesson.summary}</p>
              </div>

              {/* ROTATING AUDIO VINYL VISUALIZER */}
              <div className="relative shrink-0 hidden sm:block">
                <div className={`w-16 h-16 rounded-full bg-neutral-900 border-2 border-neutral-700 flex items-center justify-center ${isPlaying ? "animate-spin" : ""}`} style={{ animationDuration: isPlaying ? `${3 / playbackSpeed}s` : '0s' }}>
                  <div className="w-5 h-5 rounded-full bg-amber-400 border border-neutral-800 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-neutral-950"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Coach Voice Selector */}
            <div className="bg-neutral-900/80 border border-neutral-800 p-3.5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400 block mb-0.5">Active AI Coach Voice</span>
                <p className="text-xs font-bold text-white flex items-center gap-1.5 capitalize">
                  <span className={`w-2 h-2 rounded-full ${isPlaying ? "bg-emerald-500 animate-pulse" : "bg-neutral-600"}`}></span>
                  Coach {selectedVoice} 
                </p>
              </div>
              <div className="flex flex-wrap gap-1">
                {(['Kore', 'Zephyr', 'Puck', 'Fenrir'] as const).map((vc) => (
                  <button
                    key={vc}
                    onClick={() => {
                      stopAllPlayback();
                      setSelectedVoice(vc);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all ${
                      selectedVoice === vc 
                        ? "bg-amber-400 text-black scale-105 font-extrabold shadow-sm shadow-amber-400/20" 
                        : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white"
                    }`}
                  >
                    Coach {vc}
                  </button>
                ))}
              </div>
            </div>

            {/* Play progress scrubber bar */}
            <div className="space-y-1.5 pt-1">
              <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden relative">
                <div 
                  className="bg-amber-400 h-full rounded-full transition-all duration-200"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="flex justify-between items-center text-[10px] text-neutral-400">
                <span>
                  {isLoadingAudio ? (
                    <span className="flex items-center gap-1 text-amber-400">
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-ping"></span>
                      Generating AI vocal performance...
                    </span>
                  ) : isPlaying ? (
                    <span className="flex items-center gap-1 text-emerald-400 font-mono">
                      ● Active: {audioSource === 'gemini' ? "Streaming AI Audio (HQ)" : "Streaming Browser Speech"}
                    </span>
                  ) : progress >= 100 ? (
                    "Lecture fully finished"
                  ) : (
                    "Audio stream ready"
                  )}
                </span>
                <span>{progress >= 100 ? "Completed Lecture" : `${Math.round(progress)}% Played`}</span>
              </div>
            </div>

            {/* Audio center controls */}
            <div className="flex items-center justify-between gap-4 pt-1">
              
              <div className="flex items-center gap-3">
                <button
                  onClick={handleTogglePlay}
                  disabled={isLoadingAudio}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-md shadow-amber-400/20 ${
                    isLoadingAudio 
                      ? "bg-neutral-800 text-amber-400 cursor-not-allowed scale-95" 
                      : "bg-amber-400 hover:bg-amber-300 text-neutral-950 hover:scale-105 cursor-pointer"
                  }`}
                >
                  {isLoadingAudio ? (
                    <span className="w-5 h-5 border-2 border-t-transparent border-amber-400 rounded-full animate-spin"></span>
                  ) : isPlaying ? (
                    <Pause className="w-5 h-5 fill-neutral-950" />
                  ) : (
                    <Play className="w-5 h-5 fill-neutral-950 translate-x-0.5" />
                  )}
                </button>
                <div>
                  <p className="text-xs font-bold text-white">Lecture Stereo Channel</p>
                  <p className="text-[10px] text-neutral-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-500" /> Lesson duration: {activeLesson.duration}
                  </p>
                </div>
              </div>

              {/* Speed ratios */}
              <div className="flex gap-1">
                {[1, 1.25, 1.5, 2].map((spd) => (
                  <button
                    key={spd}
                    onClick={() => {
                      if (audioSource === 'browser' && isPlaying) {
                        // Restart browser speech with new speed to sync up
                        stopAllPlayback();
                        setPlaybackSpeed(spd);
                        setTimeout(() => handleTogglePlay(), 100);
                      } else {
                        setPlaybackSpeed(spd);
                      }
                    }}
                    className={`px-2 py-1 rounded-lg text-[9px] uppercase font-bold border transition-all ${
                      playbackSpeed === spd 
                        ? "bg-amber-400 border-amber-400 text-black font-extrabold" 
                        : "border-neutral-700 hover:border-neutral-500 text-neutral-400"
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>

            {/* Key takeaways notes */}
            <div className="border-t border-neutral-800 pt-4">
              <h4 className="text-[10px] font-extrabold text-amber-400 uppercase tracking-widest mb-2">Subject Action Outlines:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeLesson.keyTakeaways.flatMap(t => [t]).slice(0, 2).map((tk, idx) => (
                  <div key={idx} className="bg-neutral-900 border border-neutral-800 p-3 rounded-xl text-neutral-300 text-[11px] leading-normal font-semibold">
                    🔑 {tk}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Core Workspace notepad writing area */}
          <div className="bg-white border border-neutral-100 rounded-3xl p-6 shadow-sm space-y-3">
            <div className="flex justify-between items-center pb-2 border-b">
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
                <Bookmark className="w-4 h-4 text-amber-500" /> Academics Study Notepad
              </h3>
              <button
                onClick={handleSaveNotes}
                className="bg-neutral-950 hover:bg-black text-white px-3 py-1.5 rounded-lg text-[10px] uppercase font-bold transition-all flex items-center gap-1"
              >
                {showNotesSaved ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Saved!
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5 text-amber-400" /> Write Save
                  </>
                )}
              </button>
            </div>

            <textarea
              rows={4}
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
              placeholder="Keep study notes, draft conversion patterns, and record specific closing models you compiled during lessons..."
              className="w-full text-xs font-medium text-neutral-800 p-3.5 bg-neutral-50 border border-neutral-200 rounded-2xl focus:border-amber-400 focus:bg-white focus:outline-none transition-all leading-relaxed"
            />
          </div>

        </div>

      </div>
    </div>
  );
};
