import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  BookOpen, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  ChevronLeft, 
  ChevronRight, 
  ListOrdered, 
  Sliders, 
  Search, 
  LayoutList, 
  Maximize2,
  Check,
  X,
  Menu,
  FileText,
  BadgeAlert,
  Percent,
  TrendingUp,
  ExternalLink
} from 'lucide-react';

import { Question, SectionType, SectionMeta } from './types';
import { ALL_QUESTIONS, EXAM_SECTIONS, getSectionName } from './data/questions';

export default function App() {
  // --- Persistent State ---
  // Store user answers: { [questionId: number]: 'A' | 'B' | 'C' | 'D' }
  const [answers, setAnswers] = useState<{ [key: number]: 'A' | 'B' | 'C' | 'D' }>(() => {
    const saved = localStorage.getItem('nmcn_exam_answers');
    return saved ? JSON.parse(saved) : {};
  });

  // Store whether the exam is finalized/submitted
  const [isSubmitted, setIsSubmitted] = useState<boolean>(() => {
    const saved = localStorage.getItem('nmcn_exam_submitted');
    return saved === 'true';
  });

  // Active navigation: particular section or 'ALL'
  const [activeSection, setActiveSection] = useState<SectionType | 'ALL'>(() => {
    const saved = localStorage.getItem('nmcn_exam_active_section');
    return (saved as SectionType | 'ALL') || 'ALL';
  });

  // Selected item index in single focus mode
  const [focusedQuestionId, setFocusedQuestionId] = useState<number>(() => {
    const saved = localStorage.getItem('nmcn_exam_focused_id');
    return saved ? parseInt(saved, 10) : 1;
  });

  // Display layout mode: 'SCROLL' (Show entire section on one page) or 'FOCUS' (Show 1 question at a time)
  const [viewMode, setViewMode] = useState<'SCROLL' | 'FOCUS'>(() => {
    const saved = localStorage.getItem('nmcn_exam_view_mode');
    return (saved as 'SCROLL' | 'FOCUS') || 'SCROLL';
  });

  // Post-submission filter: 'ALL', 'CORRECT', 'INCORRECT'
  const [submittedFilter, setSubmittedFilter] = useState<'ALL' | 'CORRECT' | 'INCORRECT'>('ALL');

  // Search keyword to look up questions
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Mobile sidebar open state
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // --- Effects for LocalStorage Synchronization ---
  useEffect(() => {
    localStorage.setItem('nmcn_exam_answers', JSON.stringify(answers));
  }, [answers]);

  useEffect(() => {
    localStorage.setItem('nmcn_exam_submitted', String(isSubmitted));
  }, [isSubmitted]);

  useEffect(() => {
    localStorage.setItem('nmcn_exam_active_section', activeSection);
  }, [activeSection]);

  useEffect(() => {
    localStorage.setItem('nmcn_exam_focused_id', String(focusedQuestionId));
  }, [focusedQuestionId]);

  useEffect(() => {
    localStorage.setItem('nmcn_exam_view_mode', viewMode);
  }, [viewMode]);

  // --- Calculation Helpers ---
  const answeredCount = Object.keys(answers).length;
  const totalCount = ALL_QUESTIONS.length;
  const isComplete = answeredCount === totalCount;

  // Score metrics
  const correctCount = ALL_QUESTIONS.reduce((acc, q) => {
    const userAns = answers[q.id];
    return userAns === q.correctAnswer ? acc + 1 : acc;
  }, 0);
  const scorePercent = Math.round((correctCount / totalCount) * 100);

  // Filter questions based on selected section & search query & submission filter
  const filteredQuestions = ALL_QUESTIONS.filter((q) => {
    // Section match
    if (activeSection !== 'ALL' && q.section !== activeSection) {
      return false;
    }
    // Search match
    if (searchQuery.trim() !== '') {
      const qText = q.text.toLowerCase();
      const query = searchQuery.toLowerCase();
      const optionsTxt = `${q.options.A} ${q.options.B} ${q.options.C} ${q.options.D}`.toLowerCase();
      const ratiText = q.rationale.toLowerCase();
      if (!qText.includes(query) && !optionsTxt.includes(query) && !ratiText.includes(query) && !`q${q.id}`.includes(query)) {
        return false;
      }
    }
    // Submitted status filters
    if (isSubmitted) {
      const isCorrect = answers[q.id] === q.correctAnswer;
      if (submittedFilter === 'CORRECT' && !isCorrect) return false;
      if (submittedFilter === 'INCORRECT' && isCorrect) return false;
    }
    return true;
  });

  // --- Event Handlers ---
  const handleSelectAnswer = (questionId: number, option: 'A' | 'B' | 'C' | 'D') => {
    if (isSubmitted) return; // Prevent changing after submission
    setAnswers(prev => ({
      ...prev,
      [questionId]: option
    }));
  };

  const handleClearAnswer = (questionId: number) => {
    if (isSubmitted) return;
    setAnswers(prev => {
      const updated = { ...prev };
      delete updated[questionId];
      return updated;
    });
  };

  const handleSubmitExam = () => {
    if (!isComplete) {
      alert(`Please answer all ${totalCount} questions before submitting. You have answered ${answeredCount}/${totalCount}.`);
      return;
    }
    // Ask for final confirmation
    const confirmSubmit = window.confirm("Are you sure you want to submit your clinical responses? This will calculate your final NMCN practice score.");
    if (confirmSubmit) {
      setIsSubmitted(true);
      setSubmittedFilter('ALL');
      // Scroll to analytics section smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleResetExam = () => {
    const confirmReset = window.confirm(
      "Are you sure you want to reset your practice exam? All answered progress, local saves, and calculated scores will be permanently wiped."
    );
    if (confirmReset) {
      setAnswers({});
      setIsSubmitted(false);
      setActiveSection('ALL');
      setFocusedQuestionId(1);
      setSearchQuery('');
      setSubmittedFilter('ALL');
      setIsMobileSidebarOpen(false);
      localStorage.removeItem('nmcn_exam_answers');
      localStorage.removeItem('nmcn_exam_submitted');
      localStorage.removeItem('nmcn_exam_active_section');
      localStorage.removeItem('nmcn_exam_focused_id');
    }
  };

  // Switch sections
  const handleSectionClick = (sectionId: SectionType | 'ALL') => {
    setActiveSection(sectionId);
    setSearchQuery('');
    
    // Auto focus first question of that section if switching section in focus mode
    if (sectionId !== 'ALL') {
      const meta = EXAM_SECTIONS.find(s => s.id === sectionId);
      if (meta) {
        setFocusedQuestionId(meta.startId);
      }
    } else {
      setFocusedQuestionId(1);
    }
    setIsMobileSidebarOpen(false);
  };

  // Scroll or jump directly to a specific question ID
  const handleJumpToQuestion = (qId: number) => {
    const question = ALL_QUESTIONS.find(q => q.id === qId);
    if (!question) return;

    // Set segment section properly
    setActiveSection(question.section as SectionType);
    setFocusedQuestionId(qId);
    setIsMobileSidebarOpen(false);

    if (viewMode === 'SCROLL') {
      // Small timeout to allow active-section list rendering
      setTimeout(() => {
        const el = document.getElementById(`qn-wrapper-${qId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          // Highlight flash sequence
          el.classList.add('ring-4', 'ring-blue-400');
          setTimeout(() => {
            el.classList.remove('ring-4', 'ring-blue-400');
          }, 1500);
        }
      }, 100);
    }
  };

  const handleNextFocused = () => {
    if (activeSection === 'ALL') {
      if (focusedQuestionId < totalCount) {
        setFocusedQuestionId(prev => prev + 1);
      }
    } else {
      const currentMeta = EXAM_SECTIONS.find(s => s.id === activeSection);
      if (currentMeta && focusedQuestionId < currentMeta.endId) {
        setFocusedQuestionId(prev => prev + 1);
      }
    }
  };

  const handlePrevFocused = () => {
    if (activeSection === 'ALL') {
      if (focusedQuestionId > 1) {
        setFocusedQuestionId(prev => prev - 1);
      }
    } else {
      const currentMeta = EXAM_SECTIONS.find(s => s.id === activeSection);
      if (currentMeta && focusedQuestionId > currentMeta.startId) {
        setFocusedQuestionId(prev => prev - 1);
      }
    }
  };

  // Get score advice
  const getScoreVerdict = (percent: number) => {
    if (percent >= 85) return { text: "Outstanding Merit", color: "text-emerald-600 bg-emerald-50 border-emerald-200", description: "Excellent high-tier preparation. Your core comprehension of anatomical layers, hormonal targets, and pharmacology is flawless. You are heavily prepared for direct NMCN board licensing questions." };
    if (percent >= 70) return { text: "Professional Competence Passed", color: "text-teal-600 bg-teal-50 border-teal-200", description: "Great performance! Excellent nursing instincts. You display an admirable command over GI Disorders (PUD/GORD) and emergency management like toxic megacolon or varices." };
    if (percent >= 50) return { text: "Pass Grade Achieved", color: "text-amber-600 bg-amber-50 border-amber-200", description: "You passed the standard 50% passing coefficient. However, we advise reviewing the incorrect rationales closely to ensure complete certainty on pharmacological side-effects and assessment protocols." };
    return { text: "Structured Revision Recommended", color: "text-rose-600 bg-rose-50 border-rose-200", description: "Score is currently below the 50% qualification credential. Carefully study the highlighted red fields. Focus on the physiological rationales parsed under each question card to rapidly rebuild clinical accuracy." };
  };

  const scoreVerdict = getScoreVerdict(scorePercent);

  // Active question in focused screen mode
  const currentFocusedQuestion = ALL_QUESTIONS.find(q => q.id === focusedQuestionId) || ALL_QUESTIONS[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500 selection:text-white antialiased">
      
      {/* HEADER BAR */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/85 backdrop-blur-md px-4 sm:px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-600 rounded-xl text-white shadow-sm shadow-blue-500/20">
              <Award className="w-5 h-5" id="header-logo" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-bold text-lg md:text-xl text-slate-950 tracking-tight leading-none">
                  Digestive System Exam
                </h1>
                <span className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-mono tracking-wider bg-blue-50 text-blue-700 font-bold uppercase rounded border border-blue-100">
                  NMCN PREP
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 hidden md:block">
                Comprehensive 100 Practice Questions covering Anatomy, Pathologies, Interventions, and Gastro-Pharmacology
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleResetExam}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50 border border-slate-200 hover:border-rose-100 font-medium rounded-lg transition-colors cursor-pointer"
              title="Reset Exam Data"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Exam</span>
            </button>
            
            {/* Mobile Nav Button */}
            <button
              onClick={() => setIsMobileSidebarOpen(prev => !prev)}
              className="lg:hidden p-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
              aria-label="Toggle Side Panel"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* CORE FRAMEWORK GRID WORKSPACE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
          
          {/* SIDEBAR TRACKERS COLUMN */}
          <aside className={`
            lg:col-span-1 lg:sticky lg:top-20 z-30 space-y-6
            fixed inset-y-0 right-0 w-80 max-w-[90vw] bg-white border-l border-slate-200 p-6 shadow-2xl transition-transform duration-300 lg:p-0 lg:shadow-none lg:border-none lg:static lg:bg-transparent lg:inset-auto lg:w-auto lg:max-w-none
            ${isMobileSidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
          `}>
            
            {/* Mobil Close Link */}
            <div className="flex items-center justify-between lg:hidden pb-4 border-b border-slate-100 mb-4">
              <h3 className="font-display font-semibold text-slate-900">Exam Navigator</h3>
              <button 
                onClick={() => setIsMobileSidebarOpen(false)}
                className="p-1.5 text-slate-500 hover:text-slate-800 rounded bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* REAL-TIME ENCOURAGEMENT CARDS */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                Progress Dashboard
              </h3>

              {/* Progress Wheel Graphic */}
              <div className="flex items-center gap-4">
                <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-blue-50 text-blue-600 font-display font-bold text-sm">
                  {Math.round((answeredCount / totalCount) * 100)}%
                  <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                    <circle
                      cx="28"
                      cy="28"
                      r="25"
                      className="stroke-slate-100 fill-none"
                      strokeWidth="3.5"
                    />
                    <circle
                      cx="28"
                      cy="28"
                      r="25"
                      className="stroke-blue-600 fill-none transition-all duration-300"
                      strokeWidth="3.5"
                      strokeDasharray={157}
                      strokeDashoffset={157 - (157 * answeredCount) / totalCount}
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-800">
                    {answeredCount} of {totalCount} Answering
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {totalCount - answeredCount} remaining questions
                  </p>
                </div>
              </div>

              {/* Progress bar info for submission trigger */}
              <div className="pt-2">
                {isSubmitted ? (
                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800 text-xs">
                    <div className="font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Exam Finalized
                    </div>
                    <p className="text-[11px] text-emerald-700/90 mt-1 leading-relaxed">
                      Score: <strong>{correctCount}/{totalCount} ({scorePercent}%)</strong>. Click 'Reset' to wipe.
                    </p>
                  </div>
                ) : isComplete ? (
                  <button
                    onClick={handleSubmitExam}
                    className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-4 rounded-xl shadow-lg shadow-emerald-600/25 transition-all text-sm cursor-pointer hover:-translate-y-0.5 duration-200"
                  >
                    <Award className="w-4 h-4 animation-bounce" />
                    Submit Final Practice
                  </button>
                ) : (
                  <div className="p-3 bg-amber-50/80 rounded-xl border border-amber-200 text-amber-800 text-xs">
                    <div className="font-semibold flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" /> Answers Locked
                    </div>
                    <p className="text-[11px] text-amber-700 mt-1">
                      Answering all 100 questions unlocks the final exam submission and analytics.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* SYLLABUS SECTION NAVIGATION LIST */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                Exam Sections
              </h3>
              
              <div className="flex flex-col gap-1.5 max-h-64 overflow-y-auto pr-1">
                <button
                  onClick={() => handleSectionClick('ALL')}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                    activeSection === 'ALL'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">View Entire Exam</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/10 text-[10px]">
                    100
                  </span>
                </button>

                {EXAM_SECTIONS.map((sec) => {
                  // count of answered in this section
                  const secQuestions = ALL_QUESTIONS.filter(q => q.section === sec.id);
                  const secAnswered = secQuestions.filter(q => answers[q.id] !== undefined).length;
                  const secTotal = secQuestions.length;
                  const isSecComplete = secAnswered === secTotal;

                  return (
                    <button
                      key={sec.id}
                      onClick={() => handleSectionClick(sec.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                        activeSection === sec.id
                          ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/25'
                          : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="truncate flex flex-col gap-0.5 mr-2">
                        <span className="font-semibold text-[11px] tracking-wide uppercase opacity-75">
                          Section {sec.id} ({sec.range})
                        </span>
                        <span className="truncate text-[11px] font-sans font-medium">
                          {sec.title}
                        </span>
                      </div>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] min-w-8 text-center font-mono font-semibold truncate ${
                        activeSection === sec.id 
                          ? 'bg-white/20 text-white' 
                          : isSecComplete 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-slate-200 text-slate-600'
                      }`}>
                        {secAnswered}/{secTotal}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* BENTO QUESTION MATRIX (1-100) */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                  Response Matrix (100)
                </h3>
                <span className="text-[10px] text-slate-500">
                  {isSubmitted ? 'Correct/Wrong' : 'Answering'}
                </span>
              </div>

              {/* Grid matrix representation */}
              <div className="grid grid-cols-10 gap-1.5 max-h-56 overflow-y-auto pr-1 pt-1">
                {ALL_QUESTIONS.map((q) => {
                  const stateAns = answers[q.id];
                  const hasAnswered = stateAns !== undefined;
                  const isCorrect = stateAns === q.correctAnswer;
                  
                  let badgeColors = "bg-white border-slate-200 text-slate-600 hover:bg-slate-100";
                  
                  if (hasAnswered) {
                    if (isSubmitted) {
                      badgeColors = isCorrect 
                        ? "bg-emerald-500 border-emerald-500 text-white font-semibold"
                        : "bg-rose-500 border-rose-500 text-white font-semibold";
                    } else {
                      badgeColors = "bg-blue-600 border-blue-600 text-white font-medium";
                    }
                  } else {
                    badgeColors = "bg-white border-slate-200 text-slate-400 hover:bg-slate-100 hover:border-slate-300";
                  }

                  // If active question in focused, highlight with heavy ring
                  const isFocused = focusedQuestionId === q.id && viewMode === 'FOCUS';
                  const ringClass = isFocused ? "ring-2 ring-blue-500 scale-110" : "";

                  return (
                    <button
                      key={q.id}
                      onClick={() => handleJumpToQuestion(q.id)}
                      className={`aspect-square w-full rounded-md text-[10px] font-mono border flex items-center justify-center transition-all cursor-pointer ${badgeColors} ${ringClass}`}
                      title={`Question ${q.id}: ${getSectionName(q.section)}`}
                    >
                      {q.id}
                    </button>
                  );
                })}
              </div>

              {/* Grid Legends */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2.5 border-t border-slate-100 text-[10px] text-slate-500">
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded bg-white border border-slate-200 inline-block"></span>
                  <span>Unanswered</span>
                </div>
                {!isSubmitted ? (
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded bg-blue-600 inline-block"></span>
                    <span>Selection Locked</span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block"></span>
                      <span>Correct</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-rose-500 inline-block"></span>
                      <span>Incorrect</span>
                    </div>
                  </>
                )}
              </div>
            </div>

          </aside>

          {/* BACKDROP SHIELD FOR MOBILE NAV */}
          {isMobileSidebarOpen && (
            <div 
              onClick={() => setIsMobileSidebarOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/40 z-20 transition-opacity"
            />
          )}

          {/* MAIN WORKSHEET CONTENT PANEL */}
          <main className="lg:col-span-3 space-y-6">

            {/* FINALIZED ANALYTICS HERO BANNER */}
            {isSubmitted && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden relative"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-teal-500 via-blue-500 to-indigo-500"></div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                  
                  {/* Score circle */}
                  <div className="md:col-span-1 flex flex-col items-center justify-center py-2 border-r md:border-r border-slate-200/60">
                    <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold mb-1">
                      Total Credentials
                    </div>
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="56" cy="56" r="48" className="stroke-slate-100 fill-none" strokeWidth="8"/>
                        <circle 
                          cx="56" 
                          cy="56" 
                          r="48" 
                          className="stroke-blue-600 fill-none transition-all duration-1000" 
                          strokeWidth="8"
                          strokeDasharray={301.6}
                          strokeDashoffset={301.6 - (301.6 * scorePercent) / 100}
                        />
                      </svg>
                      <div className="absolute text-center">
                        <span className="font-display text-3xl font-extrabold text-slate-900 tracking-tight leading-none">
                          {scorePercent}%
                        </span>
                        <div className="text-[10px] text-slate-500 font-medium mt-1">
                          {correctCount} / {totalCount} pts
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Verdict details */}
                  <div className="md:col-span-3 space-y-3 text-center md:text-left">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full border tracking-wide uppercase ${scoreVerdict.color}`}>
                        {scoreVerdict.text}
                      </span>
                      <span className="px-2.5 py-1 text-xs font-medium text-slate-500 bg-slate-100 rounded-full border border-slate-200">
                        Required Pass: 50%
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-lg text-slate-950">
                      Performance Appraisal Report
                    </h2>
                    
                    <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
                      {scoreVerdict.description}
                    </p>

                    {/* Breakdown counts */}
                    <div className="grid grid-cols-3 gap-3 max-w-sm pt-2">
                      <div className="bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl text-center">
                        <div className="text-xs font-semibold text-emerald-800">{correctCount}</div>
                        <div className="text-[9px] text-emerald-600 font-medium">Correct Inputs</div>
                      </div>
                      <div className="bg-rose-50 border border-rose-100 p-2.5 rounded-xl text-center">
                        <div className="text-xs font-semibold text-rose-800">{totalCount - correctCount}</div>
                        <div className="text-[9px] text-rose-600 font-medium">Incorrect Inputs</div>
                      </div>
                      <div className="bg-blue-50 border border-blue-105 p-2.5 rounded-xl text-center">
                        <div className="text-xs font-semibold text-blue-800">{scorePercent}%</div>
                        <div className="text-[9px] text-blue-600 font-medium">Accuracy</div>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* CONTROLS FILTERS & NAVIGATION UTILITIES BAR */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm flex flex-col md:flex-row gap-3.5 items-center justify-between">
              
              {/* Left filter options */}
              <div className="flex items-center gap-2 flex-wrap w-full md:w-auto">
                <span className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase hidden sm:block">
                  Layout:
                </span>
                
                {/* View Mode Toggle */}
                <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
                  <button
                    onClick={() => setViewMode('SCROLL')}
                    className={`flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'SCROLL'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <LayoutList className="w-3.5 h-3.5" />
                    List View
                  </button>
                  <button
                    onClick={() => setViewMode('FOCUS')}
                    className={`flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'FOCUS'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Focus View
                  </button>
                </div>
              </div>

              {/* POST-SUBMISSION FILTERS */}
              {isSubmitted && (
                <div className="flex items-center gap-1.5 flex-wrap w-full md:w-auto">
                  <span className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase hidden sm:block">
                    Results:
                  </span>
                  <div className="bg-slate-100 p-1 rounded-xl flex gap-1 w-full sm:w-auto">
                    <button
                      onClick={() => setSubmittedFilter('ALL')}
                      className={`flex-1 sm:flex-initial px-3 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                        submittedFilter === 'ALL'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      All ({totalCount})
                    </button>
                    <button
                      onClick={() => setSubmittedFilter('CORRECT')}
                      className={`flex-1 sm:flex-initial px-3 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                        submittedFilter === 'CORRECT'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'text-emerald-600 hover:bg-emerald-50'
                      }`}
                    >
                      Correct ({correctCount})
                    </button>
                    <button
                      onClick={() => setSubmittedFilter('INCORRECT')}
                      className={`flex-1 sm:flex-initial px-3 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                        submittedFilter === 'INCORRECT'
                          ? 'bg-rose-600 text-white shadow-sm'
                          : 'text-rose-600 hover:bg-rose-50'
                      }`}
                    >
                      Incorrect ({totalCount - correctCount})
                    </button>
                  </div>
                </div>
              )}

              {/* SEARCH FIELD BAR */}
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Identify key terms (e.g., 'LOS', 'Varices')..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs pl-9 pr-4 py-2 bg-slate-100 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 placeholder:text-slate-400"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-650 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* SUBTITLE INDICATOR */}
            <div className="flex items-center justify-between px-1">
              <div className="flex flex-col gap-0.5">
                <h2 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                  Active Syllabus Sector
                </h2>
                <div className="text-sm font-semibold text-slate-800">
                  {getSectionName(activeSection)}
                </div>
              </div>
              <span className="text-xs text-slate-500 font-mono">
                {filteredQuestions.length} practice entries met filters
              </span>
            </div>

            {/* QUESTIONS RENDER ENGINE */}
            {viewMode === 'SCROLL' ? (
              
              /* SCROLL VIEW MODE (LIST OF MATCHING QUESTIONS) */
              <div className="space-y-6">
                {filteredQuestions.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
                    <BadgeAlert className="w-8 h-8 text-slate-300 mx-auto mb-3" />
                    <p className="text-sm font-medium">No medical practice questions match the active query filter.</p>
                    <p className="text-xs text-slate-400 mt-1">Try changing selection sectors or clearing search parameters.</p>
                  </div>
                ) : (
                  filteredQuestions.map((q) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      userAnswer={answers[q.id]}
                      isSubmitted={isSubmitted}
                      onSelectAnswer={handleSelectAnswer}
                      onClearAnswer={handleClearAnswer}
                    />
                  ))
                )}
              </div>

            ) : (

              /* FOCUS SCREEN VIEW MODE (ONE QUESTION FOCUS CARD) */
              <div className="space-y-6">
                
                {/* Active Focus item card wrapper */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={focusedQuestionId}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.15 }}
                  >
                    <QuestionCard
                      question={currentFocusedQuestion}
                      userAnswer={answers[currentFocusedQuestion.id]}
                      isSubmitted={isSubmitted}
                      onSelectAnswer={handleSelectAnswer}
                      onClearAnswer={handleClearAnswer}
                      isFocusedMode={true}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Focus Controls */}
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center justify-between">
                  <button
                    onClick={handlePrevFocused}
                    disabled={
                      activeSection === 'ALL' 
                        ? focusedQuestionId === 1 
                        : focusedQuestionId === EXAM_SECTIONS.find(s => s.id === activeSection)?.startId
                    }
                    className="flex items-center gap-1 text-xs px-4 py-2 font-medium bg-slate-105 hover:bg-slate-200 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous Item
                  </button>

                  <div className="text-xs font-mono font-medium text-slate-500">
                    Syllabus ID: <span className="text-slate-800 font-bold">#{focusedQuestionId}</span> of 100
                  </div>

                  <button
                    onClick={handleNextFocused}
                    disabled={
                      activeSection === 'ALL' 
                        ? focusedQuestionId === totalCount 
                        : focusedQuestionId === EXAM_SECTIONS.find(s => s.id === activeSection)?.endId
                    }
                    className="flex items-center gap-1 text-xs px-4 py-2 font-medium bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-40 disabled:cursor-not-allowed rounded-xl transition-all cursor-pointer"
                  >
                    Next Item
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            )}

            {/* EXAM FINAL SUBMIT BUTTON FOOTER */}
            {!isSubmitted && (
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm text-center space-y-4">
                <div className="max-w-md mx-auto space-y-2">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-slate-950 text-lg leading-tight">
                    Finalize Nursing Clinical Log
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Once you submit, your final grade coefficient is stored and correct/incorrect results are permanently highlighted for active memory correction.
                  </p>
                </div>

                {isComplete ? (
                  <button
                    onClick={handleSubmitExam}
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-8 rounded-2xl shadow-xl shadow-emerald-600/25 transition-all text-sm cursor-pointer transform hover:-translate-y-0.5 duration-200"
                  >
                    <Award className="w-4.5 h-4.5" />
                    Submit Entire Digestive Exam (100/100)
                  </button>
                ) : (
                  <div className="inline-flex flex-col gap-2">
                    <button
                      onClick={() => alert(`Submit Locked. You must answer all 100 questions. Current Progress: ${answeredCount}/100.`)}
                      disabled={true}
                      className="inline-flex items-center gap-2 bg-slate-200 text-slate-400 font-semibold py-3 px-8 rounded-2xl text-sm opacity-60 cursor-not-allowed border border-slate-300"
                    >
                      Submit Practice (Locked)
                    </button>
                    <span className="text-[11px] font-mono font-medium text-slate-400">
                      Answered: {answeredCount}/100. Double-check the Response Matrix in the side panel.
                    </span>
                  </div>
                )}
              </div>
            )}



          </main>

        </div>
      </div>

      {/* FOOTER COOPERATIVE SYSTEM GREET */}
      <footer className="border-t border-slate-200 bg-white py-8 px-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto space-y-2">
          <p className="font-display font-medium text-slate-500">
            Nursing & Midwifery Council of Nigeria – National Licensing Examination Prep Portal
          </p>
          <p className="text-[11px] leading-relaxed max-w-lg mx-auto">
            Interactive digestive review covers Section A to G including clinical scenarios regarding ileostomies, ulcers, pharmacology, and hepatic disorders.
          </p>
          <div className="flex items-center justify-center gap-3 pt-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="font-mono text-[10px]">Secure Sandbox Offline-First State Engine</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

// --- SUB-COMPONENT: INDIVIDUAL QUESTION CARD WITH INTUITIVE RATIONALE FEEDBACK ---
interface QuestionCardProps {
  key?: any;
  question: Question;
  userAnswer: 'A' | 'B' | 'C' | 'D' | undefined;
  isSubmitted: boolean;
  onSelectAnswer: (id: number, option: 'A' | 'B' | 'C' | 'D') => void;
  onClearAnswer: (id: number) => void;
  isFocusedMode?: boolean;
}

function QuestionCard({
  question,
  userAnswer,
  isSubmitted,
  onSelectAnswer,
  onClearAnswer,
  isFocusedMode = false
}: QuestionCardProps) {
  
  const wasAnswered = userAnswer !== undefined;
  const isCorrect = userAnswer === question.correctAnswer;

  // Option keys
  const optionKeys: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];

  return (
    <div 
      id={`qn-wrapper-${question.id}`}
      className={`
        bg-white rounded-2xl border p-5 sm:p-6 shadow-sm transition-all duration-300 relative overflow-hidden group
        ${isSubmitted 
          ? isCorrect 
            ? 'border-emerald-250 bg-emerald-50/5' 
            : 'border-rose-250 bg-rose-50/5'
          : wasAnswered
            ? 'border-blue-200 ring-1 ring-blue-50/50'
            : 'border-slate-205 hover:border-slate-300'
        }
      `}
    >
      {/* Decorative colored left strip after submission */}
      {isSubmitted && (
        <div className={`absolute top-0 bottom-0 left-0 w-1.5 ${isCorrect ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
      )}

      {/* QUESTION HEADER BLOCK */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 font-bold">
            Q{question.id}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 font-medium tracking-wide uppercase">
            Section {question.section}
          </span>
        </div>
        
        <span className="text-slate-400">
          NMCN Digestive MCQ
        </span>
      </div>

      {/* QUESTION CONTENT */}
      <div className="space-y-4">
        <p className="font-sans font-medium text-slate-850 text-base sm:text-[17px] leading-relaxed">
          {question.text}
        </p>

        {/* OPTIONS INTERIM STACKS */}
        <div className="grid grid-cols-1 gap-3 pt-1">
          {optionKeys.map((key) => {
            const letter = key;
            const textValue = question.options[letter];
            const isSelected = userAnswer === letter;
            const isThisCorrect = question.correctAnswer === letter;

            let optStyle = "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200/90";
            let iconElement = null;

            // Coloring algorithm based on exam state
            if (isSubmitted) {
              // Finalize state coloring
              if (isSelected) {
                if (isCorrect) {
                  optStyle = "bg-emerald-50 text-emerald-900 border-emerald-400 font-semibold ring-1 ring-emerald-300";
                  iconElement = <Check className="w-4 h-4 shrink-0 text-emerald-600" />;
                } else {
                  optStyle = "bg-rose-50 text-rose-900 border-rose-400 font-semibold ring-1 ring-rose-300";
                  iconElement = <X className="w-4 h-4 shrink-0 text-rose-600" />;
                }
              } else if (isThisCorrect) {
                // Highlight correct option if user selected wrong
                optStyle = "bg-emerald-50 text-emerald-800 border-emerald-400 outline-dashed outline-2 outline-offset-1 outline-emerald-400 font-medium";
                iconElement = <Check className="w-4 h-4 shrink-0 text-emerald-600" />;
              } else {
                optStyle = "bg-slate-50 text-slate-400 border-slate-100 opacity-60";
              }
            } else {
              // Interactive practice mode (Study Feedback triggered IMMEDIATELY on selection)
              if (wasAnswered) {
                if (isSelected) {
                  if (isSelected && isThisCorrect) {
                    optStyle = "bg-emerald-55 border-emerald-400 text-emerald-900 font-semibold shadow-inner";
                    iconElement = <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0" />;
                  } else {
                    optStyle = "bg-rose-55 border-rose-400 text-rose-900 font-semibold shadow-inner";
                    iconElement = <XCircle className="w-4.5 h-4.5 text-rose-600 shrink-0" />;
                  }
                } else if (isThisCorrect) {
                  // Show the correct one in study feedback if user chose wrong
                  optStyle = "bg-emerald-50/50 border-emerald-300 text-emerald-800 font-medium";
                  iconElement = <Check className="w-4 h-4 text-emerald-500 shrink-0" />;
                } else {
                  optStyle = "bg-slate-50 text-slate-400 border-slate-200/50 opacity-40";
                }
              } else {
                // Pristine answer picking state
                optStyle = "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 hover:border-slate-350 cursor-pointer duration-150 transform hover:-translate-y-0.5 active:translate-y-0";
              }
            }

            return (
              <button
                key={letter}
                onClick={() => onSelectAnswer(question.id, letter)}
                disabled={wasAnswered || isSubmitted}
                className={`w-full text-left p-3.5 sm:p-4 rounded-xl border-2 text-xs sm:text-sm flex items-start gap-3 transition-all ${optStyle}`}
              >
                <span className={`w-6 h-6 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 border mt-0.5 ${
                  isSelected 
                    ? 'bg-blue-600 border-blue-600 text-white' 
                    : 'bg-white border-slate-300 text-slate-600 font-semibold'
                }`}>
                  {letter}
                </span>
                
                <span className="flex-1 pt-0.5 leading-relaxed font-sans">{textValue}</span>
                
                {iconElement}
              </button>
            );
          })}
        </div>

        {/* CLINICAL SUMMARY & RATIONALE EXPLAINER BOX (Triggered instantly when answered) */}
        {wasAnswered && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className={`rounded-xl border p-4.5 text-xs sm:text-[13px] leading-relaxed space-y-3 ${
              isCorrect ? 'bg-emerald-50/40 border-emerald-150 text-emerald-850' : 'bg-rose-50/40 border-rose-150 text-rose-850'
            }`}
          >
            <div className="flex items-center justify-between border-b border-black/5 pb-2">
              <span className="uppercase tracking-widest font-mono font-bold text-[10px] opacity-70">
                NMCN Clinical Explainer
              </span>
              <span className={`font-mono font-bold px-2 py-0.5 rounded text-[10px] ${
                isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}>
                {isCorrect ? 'PROMPT RESPONSE: CORRECT' : 'PROMPT RESPONSE: INCORRECT'}
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-1 font-semibold">
                <Check className="w-4 h-4 text-emerald-600 font-extrabold shrink-0" />
                <span>Correct Option: Option {question.correctAnswer}</span>
              </div>
              <p className="font-sans font-normal opacity-95">
                <strong>Critique / Medical Base logic:</strong> {question.rationale}
              </p>
            </div>

            {/* Clear option helper during active practice (before final submission) */}
            {!isSubmitted && (
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => onClearAnswer(question.id)}
                  className="text-[10px] text-blue-600 hover:text-blue-800 underline font-mono font-semibold cursor-pointer"
                >
                  Clear Selection / Reset Question
                </button>
              </div>
            )}
          </motion.div>
        )}

      </div>
    </div>
  );
}
