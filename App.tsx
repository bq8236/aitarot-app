
import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { TAROT_DECK, SEPHIROTH_DATA, UI_TRANSLATIONS, SUPPORTED_LANGUAGES } from './constants';
import { TarotCard, SpreadType, TarotReading, Sephiroth, Language, BoardEntry, GuestbookEntry } from './types';
import TarotCardView from './components/TarotCardView';
import ReadingView from './components/ReadingView';
import CelticCrossLayout from './components/CelticCrossLayout';
import EitherOrLayout from './components/EitherOrLayout';
import CommunityView from './components/CommunityView';
import TarotEncyclopedia from './components/TarotEncyclopedia';
import TreeOfLifeView from './components/TreeOfLifeView';
import { getTarotReading } from './geminiService';

const ShuffleAnimation = ({ lang }: { lang: Language }) => {
  const t = UI_TRANSLATIONS[lang];
  return (
    <div className="flex flex-col items-center justify-center py-20 min-h-[500px] w-full max-w-lg mx-auto relative overflow-visible">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/20 rounded-full blur-[80px] animate-core -z-10"></div>
      <div className="relative w-40 h-60 perspective-1000 flex items-center justify-center">
        <div className="w-32 h-48 bg-[#16213e] border-2 border-slate-700 rounded-xl shadow-2xl z-20 flex items-center justify-center relative overflow-hidden">
          <div className="text-pink-500/30 text-4xl font-bold font-mystic animate-pulse">?</div>
        </div>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className={`absolute w-24 h-36 bg-[#16213e]/40 border border-pink-500/20 rounded-lg shadow-xl ${i % 2 === 0 ? 'animate-vortex' : 'animate-vortex-alt'}`} style={{ animationDelay: `${i * 0.4}s`, zIndex: 10 }}></div>
        ))}
      </div>
      <div className="mt-16 text-center space-y-3 z-30">
        <p className="font-mystic text-2xl md:text-3xl text-pink-500 tracking-[0.3em] drop-shadow-[0_0_15px_rgba(233,69,96,0.5)]">{t.shuffling}</p>
        <p className="text-slate-500 text-[10px] md:text-xs uppercase tracking-[0.2em] font-light">{t.shufflingDesc}</p>
      </div>
    </div>
  );
};

const TemplePromo = ({ lang, onClick }: { lang: Language, onClick: () => void }) => {
  const t = UI_TRANSLATIONS[lang];
  const [attendance, setAttendance] = useState<string[]>([]);
  const [latestPost, setLatestPost] = useState<BoardEntry | null>(null);
  const [soulsCount, setSoulsCount] = useState(0);

  useEffect(() => {
    const savedAtt = JSON.parse(localStorage.getItem('divine_attendance') || '[]');
    const savedLibrary = JSON.parse(localStorage.getItem('divine_library') || '[]');
    const savedGB = JSON.parse(localStorage.getItem('divine_guestbook') || '[]');
    setAttendance(savedAtt);
    if (savedLibrary.length > 0) setLatestPost(savedLibrary[0]);
    setSoulsCount(new Set([...savedGB.map((e: any) => e.nickname), ...savedLibrary.map((e: any) => e.author)]).size || 0);
  }, []);

  const hasAttendedToday = attendance.includes(new Date().toDateString());
  
  const getMysticRank = (count: number) => {
    if (count >= 30) return { title: '초월자', color: 'text-yellow-400', icon: 'fa-crown' };
    if (count >= 15) return { title: '선지자', color: 'text-purple-400', icon: 'fa-eye' };
    if (count >= 5) return { title: '수행자', color: 'text-blue-400', icon: 'fa-scythe' };
    return { title: '입문자', color: 'text-slate-400', icon: 'fa-seedling' };
  };

  const rank = getMysticRank(attendance.length);

  return (
    <div 
      onClick={onClick}
      className="w-full bg-gradient-to-br from-indigo-900/40 via-[#16213e]/60 to-purple-900/40 border border-white/10 rounded-[2rem] p-6 flex flex-col md:flex-row items-center gap-6 cursor-pointer hover:border-purple-500/50 transition-all hover:scale-[1.01] shadow-xl group overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-40 h-40 bg-purple-500/10 blur-3xl rounded-full"></div>
      
      <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center justify-center text-purple-400 shadow-inner group-hover:text-purple-300 transition-colors">
        <i className={`fa-solid ${hasAttendedToday ? 'fa-book-sparkles' : 'fa-calendar-plus'} text-2xl`}></i>
      </div>

      <div className="flex-1 space-y-1 text-center md:text-left">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
          <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-slate-950/50 ${rank.color}`}>
            <i className={`fa-solid ${rank.icon} mr-1`}></i> {rank.title}
          </span>
          <span className="text-[10px] text-slate-500 font-mystic uppercase tracking-tighter">
            {attendance.length} {t.promo.seals}
          </span>
        </div>
        <h3 className="text-lg md:text-xl font-mystic text-white">
          {hasAttendedToday ? t.promo.checkLibrary : t.promo.collectSeal}
        </h3>
        <div className="flex items-center justify-center md:justify-start gap-4">
          <p className="text-[10px] text-purple-400/80 uppercase font-bold tracking-widest">
            {soulsCount + 12} {t.promo.soulsGathered}
          </p>
          {latestPost && (
            <div className="hidden md:flex items-center gap-2 text-[10px] text-slate-500 italic truncate max-w-[200px]">
              <i className="fa-solid fa-scroll text-[8px]"></i> {latestPost.title}
            </div>
          )}
        </div>
      </div>

      <div className="flex-shrink-0">
        <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:translate-x-1 transition-transform">
          <i className="fa-solid fa-chevron-right"></i>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem('divine_lang') as Language) || 'ko');
  const [spreadType, setSpreadType] = useState<SpreadType | null>(null);
  const [selectedCards, setSelectedCards] = useState<TarotCard[]>([]);
  const [flippedStates, setFlippedStates] = useState<boolean[]>([]);
  const [isGlobalLoading, setIsGlobalLoading] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [reading, setReading] = useState<TarotReading | null>(null);
  const [viewMode, setViewMode] = useState<'main' | 'tarotGuide' | 'treeGuide' | 'community'>('main');
  
  const [reminderEnabled, setReminderEnabled] = useState(false);

  const t = UI_TRANSLATIONS[lang];
  const isRTL = lang === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    localStorage.setItem('divine_lang', lang);
  }, [lang, isRTL]);

  const toggleReminder = async () => {
    if (!("Notification" in window)) return;
    if (reminderEnabled) {
      setReminderEnabled(false);
      localStorage.setItem('divine_reminder_enabled', 'false');
    } else {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        setReminderEnabled(true);
        localStorage.setItem('divine_reminder_enabled', 'true');
      }
    }
  };

  const startSpread = (type: SpreadType) => {
    setSpreadType(type);
    setSelectedCards([]);
    setFlippedStates([]);
    setReading(null);
    setViewMode('main');
  };

  const pickCards = useCallback(() => {
    if (!spreadType || isGlobalLoading || isShuffling) return;
    setIsShuffling(true);
    setTimeout(() => {
      const counts: any = { single: 1, triple: 3, penta: 5, eitherOr: 5, celtic: 10 };
      const count = counts[spreadType];
      const labels = t.positions[spreadType];
      const shuffled = [...TAROT_DECK].sort(() => 0.5 - Math.random());
      const picked = shuffled.slice(0, count).map((card, idx) => ({
        ...card,
        positionName: labels[idx]
      }));
      setSelectedCards(picked);
      setFlippedStates(new Array(count).fill(false));
      setReading(null);
      setIsShuffling(false);
    }, 2800);
  }, [spreadType, isGlobalLoading, isShuffling, t]);

  const toggleFlip = (index: number) => {
    const newFlipped = [...flippedStates];
    newFlipped[index] = !newFlipped[index];
    setFlippedStates(newFlipped);
  };

  const resetAll = () => {
    setSpreadType(null);
    setSelectedCards([]);
    setFlippedStates([]);
    setReading(null);
    setViewMode('main');
  };

  const generateInterpretation = async () => {
    if (!spreadType || selectedCards.length === 0 || isGlobalLoading) return;
    setIsGlobalLoading(true);
    try {
      const cardsData = selectedCards.map((c) => ({ name: c.name, position: c.positionName || 'Card' }));
      const result = await getTarotReading(spreadType, cardsData, lang);
      setReading(result);
    } catch (err) { alert("Interpretation failed."); }
    finally { setIsGlobalLoading(false); }
  };

  return (
    <div className={`min-h-screen bg-[#0f172a] text-slate-200 flex flex-col items-center p-4 md:p-8 relative overflow-x-hidden ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full"></div>
      </div>

      <header className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mb-8 md:mb-12 gap-4">
        <div className="flex-1 flex gap-4 items-center">
           <button onClick={toggleReminder} className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${reminderEnabled ? 'bg-pink-500/20 border-pink-500 text-pink-500 animate-pulse' : 'bg-slate-800/50 border-slate-700 text-slate-500'}`}>
             <i className={`fa-solid ${reminderEnabled ? 'fa-bell' : 'fa-bell-slash'}`}></i>
           </button>
           <div className="relative group">
              <select 
                value={lang} 
                onChange={(e) => setLang(e.target.value as Language)}
                className="lang-select bg-slate-800/50 border border-slate-700 text-white text-[10px] md:text-xs rounded-full px-4 py-2 pr-8 focus:outline-none focus:ring-1 focus:ring-pink-500/50 transition-all cursor-pointer uppercase font-bold tracking-widest"
              >
                {SUPPORTED_LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.flag} {l.name}</option>)}
              </select>
           </div>
        </div>
        <div className="text-center flex-1">
          <h1 className="text-4xl md:text-6xl font-mystic text-pink-500 mb-2 tracking-tighter cursor-pointer" onClick={resetAll}>{t.title}</h1>
          <p className="text-slate-400 font-light tracking-widest text-[10px] md:text-sm uppercase italic">{t.subtitle}</p>
        </div>
        <div className="flex-1 flex justify-end">
           <button onClick={() => window.aistudio?.openSelectKey?.()} className="px-4 py-2 bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 rounded-full text-[10px] uppercase font-bold tracking-widest transition-all">
             <i className="fa-solid fa-key mr-2"></i> Holy Key
           </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl flex flex-col items-center gap-12">
        {viewMode === 'main' && !spreadType ? (
          <div className="flex flex-col items-center gap-12 animate-fadeIn w-full max-w-5xl">
            <div className="w-full relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 blur-3xl rounded-[3rem] -z-10 opacity-50"></div>
              <button onClick={() => startSpread('triple')} className="w-full p-8 md:p-12 bg-[#16213e]/60 border-2 border-pink-500/30 rounded-[2.5rem] backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-8 hover:border-pink-500/60 transition-all hover:scale-[1.02] shadow-2xl overflow-hidden relative text-left">
                <div className="absolute top-0 right-0 p-4 opacity-10"><i className="fa-solid fa-sun text-8xl text-pink-500"></i></div>
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
                  <div className="flex items-center gap-3"><span className="px-3 py-1 bg-pink-500 text-white text-[10px] font-bold rounded-full uppercase tracking-tighter">AI Reading</span><h2 className="text-3xl md:text-5xl font-mystic text-white">{t.dailyFortune}</h2></div>
                  <p className="text-slate-400 text-sm md:text-lg max-w-md leading-relaxed">{t.dailyFortuneDesc}</p>
                  <div className="flex items-center gap-2 text-pink-400 font-bold">{t.getProphecy} <i className={`fa-solid fa-arrow-${isRTL ? 'left' : 'right'} ml-2`}></i></div>
                </div>
              </button>
            </div>

            <TemplePromo lang={lang} onClick={() => setViewMode('community')} />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 w-full mt-4">
              {[
                { id: 'single', icon: 'fa-square' },
                { id: 'triple', icon: 'fa-layer-group' },
                { id: 'eitherOr', icon: 'fa-code-compare' },
                { id: 'penta', icon: 'fa-hand-sparkles' },
                { id: 'celtic', icon: 'fa-cross' }
              ].map((item) => (
                <button key={item.id} onClick={() => startSpread(item.id as SpreadType)} className="group p-6 bg-[#16213e]/40 border border-slate-800 rounded-3xl hover:border-pink-500/50 transition-all flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 bg-slate-800/50 rounded-2xl flex items-center justify-center group-hover:bg-pink-500/10 transition-colors">
                    <i className={`fa-solid ${item.icon} text-lg text-slate-500 group-hover:text-pink-500`}></i>
                  </div>
                  <h4 className="text-xs font-mystic text-white">{t.spreads[item.id]}</h4>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              <button onClick={() => setViewMode('tarotGuide')} className="flex flex-col items-center justify-center gap-4 p-8 bg-slate-800/30 hover:bg-slate-700/50 border border-slate-800 rounded-[2rem] transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-pink-500/10 flex items-center justify-center text-pink-500"><i className="fa-solid fa-book-journal-whills text-xl"></i></div>
                <h4 className="font-mystic text-white text-sm">{t.encyclopedia}</h4>
              </button>
              <button onClick={() => setViewMode('treeGuide')} className="flex flex-col items-center justify-center gap-4 p-8 bg-slate-800/30 hover:bg-slate-700/50 border border-slate-800 rounded-[2rem] transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400"><i className="fa-solid fa-tree-city text-xl"></i></div>
                <h4 className="font-mystic text-white text-sm">{t.treeOfLife}</h4>
              </button>
              <button onClick={() => setViewMode('community')} className="flex flex-col items-center justify-center gap-4 p-8 bg-purple-900/20 hover:bg-purple-900/40 border border-purple-500/30 rounded-[2rem] transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400"><i className="fa-solid fa-users-rays text-xl"></i></div>
                <h4 className="font-mystic text-white text-sm">{t.temple}</h4>
              </button>
            </div>
          </div>
        ) : viewMode === 'community' ? (
          <CommunityView onBack={resetAll} />
        ) : viewMode === 'tarotGuide' ? (
          <TarotEncyclopedia onBack={resetAll} />
        ) : viewMode === 'treeGuide' ? (
          <TreeOfLifeView onBack={resetAll} />
        ) : (
          <div className="w-full space-y-12 animate-fadeIn flex flex-col items-center">
            {isShuffling ? (
              <ShuffleAnimation lang={lang} />
            ) : selectedCards.length === 0 ? (
               <div className="text-center py-20 flex flex-col items-center gap-6">
                 <h2 className="text-2xl font-mystic text-pink-400">{t.spreads[spreadType!]}</h2>
                 <button onClick={pickCards} className="px-12 py-5 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-2xl shadow-lg transition-all transform hover:scale-110 flex items-center gap-3 mx-auto">Shuffle & Pick <i className="fa-solid fa-wand-sparkles"></i></button>
               </div>
            ) : (
              <>
                {spreadType === 'celtic' ? (
                  <CelticCrossLayout cards={selectedCards} flippedStates={flippedStates} onFlip={toggleFlip} />
                ) : spreadType === 'eitherOr' ? (
                  <EitherOrLayout cards={selectedCards} flippedStates={flippedStates} onFlip={toggleFlip} />
                ) : (
                  <div className="flex flex-wrap justify-center gap-6 md:gap-12">
                    {selectedCards.map((card, idx) => (
                      <div key={idx} className="flex flex-col items-center space-y-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-pink-500/70 bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/20">
                          {card.positionName}
                        </span>
                        <TarotCardView card={card} isFlipped={flippedStates[idx]} onFlip={() => toggleFlip(idx)} displayImage={card.imageUrl} size={spreadType === 'single' ? 'lg' : 'md'} />
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
            {!isShuffling && !reading && flippedStates.every(v => v) && <button onClick={generateInterpretation} className="px-10 py-4 bg-gradient-to-r from-pink-600 to-purple-700 text-white rounded-full font-mystic">{t.interpretationRequest}</button>}
            {!isShuffling && reading && <ReadingView reading={reading} selectedCards={selectedCards} />}
            {!isShuffling && selectedCards.length > 0 && <div className="flex gap-4 py-10"><button onClick={pickCards} className="px-6 py-3 bg-[#16213e] rounded-xl font-bold">{t.repick}</button><button onClick={resetAll} className="px-6 py-3 bg-slate-800 rounded-xl font-bold">{t.home}</button></div>}
          </div>
        )}
      </main>

      <footer className="w-full mt-20 py-8 flex flex-col items-center border-t border-slate-800/30"><p className="text-[10px] text-slate-600 uppercase tracking-widest font-mystic">© 2024 Wednesday AI Tarot</p></footer>

      {isGlobalLoading && (
        <div className="fixed inset-0 bg-[#0f172a]/95 backdrop-blur-md z-50 flex flex-col items-center justify-center space-y-6">
          <div className="relative"><div className="w-20 h-20 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div><i className="fa-solid fa-wand-magic-sparkles absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-pink-500 text-2xl"></i></div>
          <p className="font-mystic text-pink-500 text-xl tracking-widest animate-pulse">{t.loading}</p>
        </div>
      )}
    </div>
  );
};

export default App;
