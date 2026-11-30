import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  LayoutGrid,
  Play,
  Pause,
  Sun,
  Moon,
  EyeOff,
  Eye,
  X,
} from 'lucide-react';
import { GrupoEvolucoesLogo } from './components/GrupoEvolucoesLogo';
import { CHAPTERS, SLIDES } from './data/slidesData';
import {
  Slide01Intro,
  Slide02SecurityCover,
  Slide03WhatIsSecurity,
  Slide04WhyImportant,
} from './components/slides/IntroAndFoundationsSlides';
import {
  Slide05CiaTriad,
  Slide06Confidentiality,
  Slide07Integrity,
  Slide08Availability,
} from './components/slides/CiaTriadSlides';
import {
  Slide09SecurityMeasures,
  Slide10EquipmentUsage,
} from './components/slides/SecurityAndEquipmentSlides';
import {
  Slide11CommunicationRadio,
  Slide12PhoneWhatsapp,
} from './components/slides/CommunicationSlides';
import {
  Slide13FilesAndDocuments,
  Slide14InternetAndAccess,
  Slide15Backups,
} from './components/slides/DataAndAccessSlides';
import {
  Slide16ToolsMeetObs,
  Slide17Quiz,
  Slide18Support,
} from './components/slides/ToolsQuizSupportSlides';

const SLIDE_COMPONENTS: React.FC[] = [
  Slide01Intro,
  Slide02SecurityCover,
  Slide03WhatIsSecurity,
  Slide04WhyImportant,
  Slide05CiaTriad,
  Slide06Confidentiality,
  Slide07Integrity,
  Slide08Availability,
  Slide09SecurityMeasures,
  Slide10EquipmentUsage,
  Slide11CommunicationRadio,
  Slide12PhoneWhatsapp,
  Slide13FilesAndDocuments,
  Slide14InternetAndAccess,
  Slide15Backups,
  Slide16ToolsMeetObs,
  Slide17Quiz,
  Slide18Support,
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isDark, setIsDark] = useState<boolean>(true);
  const [isTvMode, setIsTvMode] = useState<boolean>(false);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(false);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [hudHidden, setHudHidden] = useState<boolean>(false);
  const [controlsVisible, setControlsVisible] = useState<boolean>(true);

  const rootRef = useRef<HTMLDivElement>(null);
  const inactivityTimerRef = useRef<number | null>(null);

  const totalSlides = SLIDES.length;
  const currentSlide = SLIDES[currentIndex];
  const ActiveSlideComponent = SLIDE_COMPONENTS[currentIndex];

  // Sync dark mode class on <html>
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDark]);

  // Listen for native fullscreen exit
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsTvMode(false);
      } else {
        setIsTvMode(true);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIdx));
      if (clamped === currentIndex) return;
      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
    },
    [currentIndex, totalSlides]
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : 0));
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : totalSlides - 1));
  }, [totalSlides]);

  const toggleTvMode = useCallback(async () => {
    if (!isTvMode) {
      try {
        if (rootRef.current && rootRef.current.requestFullscreen) {
          await rootRef.current.requestFullscreen();
        }
      } catch {
        // Fallback smoothly to internal full-viewport TV theater mode when iframe blocks native Fullscreen API
      }
      setIsTvMode(true);
    } else {
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore if not in native fullscreen
      }
      setIsTvMode(false);
    }
  }, [isTvMode]);

  // Auto-hide controls after inactivity when in TV Mode
  const resetInactivity = useCallback(() => {
    setControlsVisible(true);
    if (inactivityTimerRef.current) {
      window.clearTimeout(inactivityTimerRef.current);
    }
    if (isTvMode && !showGrid) {
      inactivityTimerRef.current = window.setTimeout(() => {
        setControlsVisible(false);
      }, 3500);
    }
  }, [isTvMode, showGrid]);

  useEffect(() => {
    resetInactivity();
    return () => {
      if (inactivityTimerRef.current) {
        window.clearTimeout(inactivityTimerRef.current);
      }
    };
  }, [isTvMode, showGrid, resetInactivity]);

  // Auto-play TV kiosk loop (12 seconds per slide)
  useEffect(() => {
    if (!isAutoPlay || showGrid) return;
    const id = window.setInterval(() => {
      goNext();
    }, 12000);
    return () => window.clearInterval(id);
  }, [isAutoPlay, showGrid, goNext]);

  // Keyboard & TV remote navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      resetInactivity();

      if (e.key === 'Escape') {
        if (showGrid) {
          setShowGrid(false);
        } else if (hudHidden) {
          setHudHidden(false);
        } else if (isTvMode) {
          setIsTvMode(false);
        }
        return;
      }

      if (showGrid) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault();
          goNext();
          break;
        case ' ':
          // Only advance if focus isn't already on an interactive button
          if (!target || target.tagName !== 'BUTTON') {
            e.preventDefault();
            goNext();
          }
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goPrev();
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(totalSlides - 1);
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleTvMode();
          break;
        case 'g':
        case 'G':
          e.preventDefault();
          setShowGrid((s) => !s);
          break;
        case 'p':
        case 'P':
          e.preventDefault();
          setIsAutoPlay((a) => !a);
          break;
        case 'h':
        case 'H':
          e.preventDefault();
          setHudHidden((h) => !h);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    goNext,
    goPrev,
    goToSlide,
    totalSlides,
    toggleTvMode,
    showGrid,
    hudHidden,
    isTvMode,
    resetInactivity,
  ]);

  const progressPercent = ((currentIndex + 1) / totalSlides) * 100;
  const shouldShowChrome = !hudHidden && (!isTvMode || controlsVisible || showGrid);

  return (
    <MotionConfig reducedMotion="user">
    <div
      ref={rootRef}
      onMouseMove={resetInactivity}
      onTouchStart={resetInactivity}
      className="relative h-screen w-screen overflow-hidden flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-200"
    >
      {/* Top Bar: Strict 3-Zone Contract */}
      {!isTvMode && !hudHidden && (
        <header className="relative z-20 flex items-center justify-between gap-8 px-6 lg:px-10 py-3.5 border-b border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-sm shrink-0">
          {/* Zone 1: Single Brand Lockup */}
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="text-left focus-visible:outline-2 focus-visible:outline-sky-500 rounded-lg shrink-0"
          >
            <GrupoEvolucoesLogo compact />
          </button>

          {/* Zone 2: 5 Concise Single-Line Chapter Links */}
          <nav
            aria-label="Capítulos da apresentação"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {CHAPTERS.map((chapter) => {
              const isActive = currentSlide.chapterId === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => goToSlide(chapter.firstSlideIndex)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-sky-600 dark:border-sky-400 text-slate-900 dark:text-white font-semibold'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {chapter.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary TV Fullscreen Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTvMode}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Maximize2 className="w-4 h-4" />
              <span>Modo TV</span>
            </button>
          </div>
        </header>
      )}

      {/* Main 16:9 Widescreen TV Presentation Stage */}
      <main className="relative flex-1 min-h-0 flex items-center justify-center px-6 sm:px-10 lg:px-16 py-6 lg:py-10 overflow-hidden">
        <div className="w-full max-w-[1400px] h-full flex flex-col justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, x: direction * 36, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction * -36, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex flex-col justify-center"
            >
              <ActiveSlideComponent />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Subtle Edge Navigation Arrows for Touch TVs / Mouse Presenters */}
        {shouldShowChrome && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Slide anterior"
              className="hidden xl:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full items-center justify-center bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400 transition-all shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Próximo slide"
              className="hidden xl:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full items-center justify-center bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400 transition-all shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </main>

      {/* Bottom Presenter Control Bar */}
      <footer
        className={`relative z-20 shrink-0 transition-opacity duration-300 ${
          shouldShowChrome ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 lg:px-10 py-3 border-t border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-sm">
          {/* Unboxed Slide Metadata */}
          <div className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300 min-w-0">
            <span className="font-mono font-semibold text-slate-900 dark:text-white tabular-nums whitespace-nowrap">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span className="truncate font-medium">{currentSlide.title}</span>
          </div>

          {/* Center Stepper Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              onClick={() => setShowGrid(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors whitespace-nowrap"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Slides</span>
            </button>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <span>Próximo</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right TV Utilities */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAutoPlay((a) => !a)}
              aria-pressed={isAutoPlay}
              title="Alternar reprodução automática na TV (tecla P)"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap ${
                isAutoPlay
                  ? 'bg-sky-600 text-white border-sky-500'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              {isAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isAutoPlay ? 'Pausar Loop' : 'Loop TV'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              title="Alternar tema da sala"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors whitespace-nowrap"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDark ? 'Sala Clara' : 'Sala Escura'}</span>
            </button>

            {isTvMode && (
              <button
                type="button"
                onClick={toggleTvMode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500 transition-colors whitespace-nowrap"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Sair TV</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setHudHidden(true)}
              title="Ocultar barra de controles (tecla H)"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              aria-label="Ocultar controles"
            >
              <EyeOff className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Continuous Progress Bar */}
        <div className="h-1 w-full bg-slate-200 dark:bg-slate-900">
          <div
            className="h-full bg-sky-600 dark:bg-sky-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </footer>

      {/* Floating Restore HUD Button when HUD is explicitly hidden */}
      {hudHidden && (
        <button
          type="button"
          onClick={() => setHudHidden(false)}
          aria-label="Mostrar controles da apresentação"
          className="fixed bottom-4 right-4 z-30 p-2.5 rounded-full bg-slate-900/70 text-white border border-slate-700 hover:bg-slate-800 transition-colors"
        >
          <Eye className="w-4 h-4" />
        </button>
      )}

      {/* Slide Overview Grid Modal (G key or Slides button) */}
      <AnimatePresence>
      {showGrid && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Visão geral dos slides"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col p-6 lg:p-10 overflow-hidden"
        >
          <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4 pb-6 border-b border-slate-800 shrink-0">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white">
                Índice da Apresentação
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Integração CPD 2.0 · Selecione qualquer slide para apresentar na TV
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowGrid(false)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 text-white text-sm font-semibold hover:bg-slate-700 transition-colors whitespace-nowrap"
            >
              <X className="w-4 h-4" />
              <span>Fechar</span>
            </button>
          </div>

          <div className="max-w-7xl w-full mx-auto flex-1 overflow-y-auto py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SLIDES.map((slide, idx) => {
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      goToSlide(idx);
                      setShowGrid(false);
                    }}
                    className={`p-5 rounded-xl border text-left transition-all flex flex-col justify-between gap-3 ${
                      isCurrent
                        ? 'bg-sky-600 text-white border-sky-400 shadow-lg'
                        : 'bg-slate-900 text-slate-100 border-slate-800 hover:border-sky-500/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className={isCurrent ? 'text-sky-100' : 'text-sky-400'}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className={isCurrent ? 'text-sky-100' : 'text-slate-400'}>
                        {slide.chapterLabel}
                      </span>
                    </div>
                    <div>
                      <div className="text-lg font-bold leading-snug">{slide.title}</div>
                      <div
                        className={`text-xs mt-1 line-clamp-2 ${
                          isCurrent ? 'text-sky-100' : 'text-slate-400'
                        }`}
                      >
                        {slide.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
