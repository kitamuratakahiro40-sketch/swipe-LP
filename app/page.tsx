'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Lock, Volume2, VolumeX, Plane, Star, MapPin, Coffee, Trophy, Home } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    image: '/lp/slide1.png',
    title: <>覚醒のスイッチ</>,
    subtitle: '孤独な空。戦場へ向かう高揚感。',
    theme: 'departure',
    icon: <Plane className="w-8 h-8 text-white/50 mb-4" />
  },
  {
    id: 2,
    image: '/lp/slide2.png',
    title: <>VIPの待遇</>,
    description: '熱気と喧騒。約束された移動が、ここにある。',
    theme: 'arrival',
    icon: <Star className="w-8 h-8 text-white/50 mb-4" />
  },
  {
    id: 3,
    image: '/lp/slide3.png',
    title: <>ケリーコンドの城</>,
    description: '成功者の視点。静寂と支配が交錯する場所。',
    theme: 'sanctuary',
    icon: <MapPin className="w-8 h-8 text-white/50 mb-4" />
  },
  {
    id: 4,
    image: '/lp/slide4.png',
    title: <>グリーン上の外交</>,
    description: '信頼は、言葉よりもスイングで語られる。',
    theme: 'game',
    icon: <Trophy className="w-8 h-8 text-white/50 mb-4" />
  },
  {
    id: 5,
    image: '/lp/slide5.png',
    title: <>午後の参謀</>,
    description: '戦略は、冷たいコーヒーと共に練り上げられる。',
    theme: 'strategy',
    icon: <Coffee className="w-8 h-8 text-white/50 mb-4" />
  },
  {
    id: 6,
    image: '/lp/slide6.png',
    title: <>シラチャの宴</>,
    description: '戦友との杯。それは、何よりも代えがたい至高の報酬。',
    theme: 'reward',
    icon: <Star className="w-8 h-8 text-white/50 mb-4" />
  },
  {
    id: 7,
    image: '/lp/slide7.png',
    title: <>循環する成功</>,
    description: '何も持たずに帰る。それが、すべてを手に入れた証。',
    theme: 'cycle',
    icon: <Home className="w-8 h-8 text-white/50 mb-4" />,
    isLast: true
  }
];

const SlideSection = ({ slide, index, isActive }: { slide: any, index: number, isActive: boolean }) => {
  return (
    <section 
      className="relative h-[100dvh] w-full snap-start shrink-0 flex items-center justify-center overflow-hidden bg-[#1a1a1a]"
      style={{ scrollSnapAlign: 'start' }}
    >
      {/* 背景レイヤー */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#000000]" />
        <img
          src={slide.image}
          alt=""
          className="w-full h-full object-cover blur-3xl opacity-30 scale-125 transition-opacity duration-1000"
          onError={(e) => { e.currentTarget.style.opacity = '0'; }}
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* メイン画像レイヤー */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <img
          src={slide.image}
          alt={slide.theme}
          className="w-full h-auto object-contain drop-shadow-2xl transition-transform duration-[2s] ease-out"
          style={{ 
            maxHeight: '100dvh',
            maxWidth: '100%',
            transform: isActive ? 'scale(1.0)' : 'scale(0.95)' 
          }}
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      </div>

      {/* テキスト＆UIレイヤー */}
      <div className="relative z-20 w-full max-w-md px-6 pb-12 sm:pb-16 flex flex-col justify-end h-full pointer-events-none">
        <AnimatePresence mode="wait">
          {isActive && (
            <motion.div
              key={`slide-content-${index}`}
              className="pointer-events-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
               <div className="bg-black/40 backdrop-blur-xl p-8 rounded-sm border-l-2 border-white/50">
                  {slide.icon}
                  <h2 className="text-3xl font-light tracking-widest mb-4 text-white font-serif">
                    {slide.title}
                  </h2>
                  <p className="text-sm font-medium leading-loose text-gray-200 tracking-wide">
                    {slide.description || slide.subtitle}
                  </p>
                  
                  {slide.isLast && (
                    <div className="mt-8">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="relative overflow-hidden px-8 py-3 bg-white text-black text-sm tracking-widest uppercase hover:bg-gray-200 transition-colors"
                        onClick={() => alert("Redirecting to Offer...")}
                      >
                        Start Your Journey
                      </motion.button>
                    </div>
                  )}
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

       <div className="absolute top-12 right-6 z-30 flex flex-col items-end pointer-events-none mix-blend-difference">
        <span className="text-xl font-thin text-white tracking-widest">{`0${index + 1}`}</span>
      </div>
    </section>
  );
};

export default function SwipeLP() {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  // 確実なスクロール位置計算ロジックに変更
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    // 現在のスクロール位置 ÷ 画面の高さ ＝ 現在のページ番号（四捨五入）
    const newIndex = Math.round(container.scrollTop / container.clientHeight);
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio('/lp/bgm.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.4;
    }

    const handleInteraction = () => {
      if (audioRef.current && isMuted) {
        audioRef.current.play().then(() => {
          setIsMuted(false);
        }).catch(e => {
            console.log("Audio play failed:", e);
        });
      }
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.play().catch(e => console.log(e));
      audioRef.current.muted = false;
      setIsMuted(false);
    } else {
      audioRef.current.muted = true;
      setIsMuted(true);
    }
  };

  return (
    <>
      <style>{`
        .snap-container { scroll-snap-type: y mandatory; overflow-y: scroll; height: 100dvh; scroll-behavior: smooth; }
        .snap-container::-webkit-scrollbar { display: none; }
        .snap-container { -ms-overflow-style: none; scrollbar-width: none; }
        body { background-color: #000; }
      `}</style>

      <main className="relative w-full bg-black text-white overflow-hidden font-sans">
        <div className="absolute top-0 left-0 z-50 w-full p-6 flex justify-between items-center pointer-events-auto mix-blend-difference">
          <div className="flex items-center gap-2">
            <span className="font-light tracking-[0.3em] text-xs text-white">THE STORY</span>
          </div>
          
          <button 
            onClick={toggleMute}
            className="p-2 opacity-80 hover:opacity-100 transition-opacity"
          >
            {isMuted ? <VolumeX size={16} className="text-white" /> : <Volume2 size={16} className="text-white" />}
          </button>
        </div>

        {/* onScrollイベントを追加し、計算による確実な検知に変更 */}
        <div 
          ref={containerRef} 
          className="snap-container relative w-full h-[100dvh]"
          onScroll={handleScroll}
        >
          {SLIDES.map((slide, index) => (
            <div key={slide.id} data-index={index}>
              <SlideSection slide={slide} index={index} isActive={activeIndex === index} />
            </div>
          ))}
        </div>

        <div className="absolute left-6 bottom-8 z-50 flex flex-col gap-2 pointer-events-none mix-blend-difference">
           <div className="w-[1px] h-12 bg-white/30 relative">
              <motion.div 
                className="w-full bg-white absolute top-0 left-0"
                style={{ height: `${((activeIndex + 1) / SLIDES.length) * 100}%` }}
                layoutId="progress"
              />
           </div>
        </div>
      </main>
    </>
  );
}