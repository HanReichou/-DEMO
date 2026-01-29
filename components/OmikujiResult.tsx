import React, { useEffect, useState } from 'react';
import { FortuneResult, FortuneLevel } from '../types';
import { Share2, Sparkles } from 'lucide-react';

interface OmikujiResultProps {
  result: FortuneResult;
  onNext: () => void;
  onShare: () => void;
}

const OmikujiResult: React.FC<OmikujiResultProps> = ({ result, onNext, onShare }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Reveal animation
    const t = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(t);
  }, []);

  const isDaikichi = result.level === FortuneLevel.DAIKICHI;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-greige overflow-hidden py-8">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none bg-pattern opacity-[0.03]"></div>
      
      {/* Falling Gold Dust */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(10)].map((_, i) => (
             <div 
                key={i}
                className="absolute bg-champagne-gold/60 rounded-full"
                style={{
                    width: Math.random() * 4 + 2 + 'px',
                    height: Math.random() * 4 + 2 + 'px',
                    left: Math.random() * 100 + '%',
                    top: '-10%',
                    opacity: Math.random() * 0.5 + 0.3,
                    animation: `fall ${Math.random() * 10 + 10}s linear infinite`,
                    animationDelay: `${Math.random() * 5}s`
                }}
             />
          ))}
      </div>

      {/* The Omikuji Paper Strip Container */}
      <div 
        className={`
            relative z-10 w-[300px] sm:w-[340px] bg-[#fdfbf9] shadow-2xl flex flex-col items-center 
            transition-all duration-[1.5s] ease-[cubic-bezier(0.22,1,0.36,1)] origin-top
            overflow-hidden
        `}
        style={{
            transform: showContent ? 'scaleY(1)' : 'scaleY(0)',
            opacity: showContent ? 1 : 0,
            boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.2)'
        }}
      >
        {/* Paper Texture/Grain Effect */}
        <div className="absolute inset-0 opacity-40 mix-blend-multiply pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000000 0.5px, transparent 0.5px)', backgroundSize: '12px 12px' }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent pointer-events-none"></div>

        {/* Decorative Top Border */}
        <div className="w-full h-1.5 bg-champagne-gold/20 mb-1"></div>
        <div className="w-full h-0.5 bg-champagne-gold/10"></div>

        {/* Content Wrapper */}
        <div className="w-full flex flex-col items-center py-10 px-8 relative">
            
            {/* Watermark Behind */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
                 <span className="font-serif text-[10rem] text-rich-black writing-vertical-rl font-bold">福</span>
            </div>

            {/* Header: The 'Front' of the Omikuji - Boxed Style */}
            <div className="mb-10 flex flex-col items-center justify-center w-full">
                 <div className="relative border border-champagne-gold/40 p-1">
                    <div className="border border-champagne-gold/60 px-5 py-6 min-h-[140px] flex items-center justify-center bg-white/40 backdrop-blur-[1px]">
                        <h2 className="writing-vertical-rl text-2xl font-serif text-rich-black tracking-[0.4em] font-medium leading-relaxed select-none">
                            福春おみくじ
                        </h2>
                    </div>
                 </div>
                 {/* Decorative Stamp */}
                 <div className="mt-4 w-8 h-8 border border-red-300/60 rounded-sm rotate-45 flex items-center justify-center shadow-sm bg-red-50/10">
                    <span className="text-[10px] text-red-400/80 -rotate-45 font-serif font-bold">吉</span>
                 </div>
            </div>

            {/* Main Result Area - Vertical Layout */}
            <div className="flex flex-row-reverse justify-center gap-8 w-full min-h-[260px] items-stretch relative">
                
                {/* Level (Large Vertical Text) */}
                <div className="flex flex-col items-center justify-start py-2">
                    <h1 className="writing-vertical-rl text-5xl font-serif text-rich-black tracking-[0.15em] font-bold leading-none select-none drop-shadow-sm">
                        {result.level}
                    </h1>
                    {isDaikichi && (
                        <div className="mt-6 text-champagne-gold animate-pulse">
                             <Sparkles size={20} />
                        </div>
                    )}
                </div>

                {/* Vertical Divider */}
                <div className="w-px bg-gradient-to-b from-transparent via-gray-300/70 to-transparent self-center h-[90%]"></div>

                {/* Message (Vertical Text) */}
                <div className="flex flex-col justify-start py-1">
                    <p className="writing-vertical-rl text-[13px] text-gray-700 tracking-[0.25em] leading-[2.5] h-full text-justify font-serif font-medium opacity-90">
                        {result.message}
                    </p>
                </div>
            </div>

            {/* Bottom: Lucky Item */}
            <div className="mt-10 w-full border-t border-gray-200/60 pt-6 flex flex-col items-center">
                <p className="text-[9px] uppercase tracking-[0.25em] text-champagne-gold mb-3 font-sans font-semibold">Lucky Item</p>
                <p className="font-serif text-rich-black text-lg tracking-widest font-medium border-b border-gray-100 pb-1">{result.luckyItem}</p>
            </div>

        </div>
        
        {/* Decorative Bottom Border */}
        <div className="w-full h-0.5 bg-champagne-gold/10 mt-auto"></div>
        <div className="w-full h-1.5 bg-champagne-gold/20 mb-0"></div>
      </div>

      {/* Action Buttons */}
      <div 
        className={`mt-10 flex flex-col items-center gap-5 w-full max-w-xs transition-all duration-1000 delay-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      >
        <button 
          onClick={onNext}
          className="w-full py-4 bg-rich-black text-white hover:bg-gray-800 transition-all font-display text-xs tracking-[0.3em] uppercase shadow-xl hover:shadow-2xl hover:-translate-y-1 rounded-sm"
        >
          Reveal Gift
        </button>

        <button 
            onClick={onShare}
            className="flex items-center gap-2 text-gray-500 hover:text-champagne-gold transition-colors text-[10px] uppercase tracking-[0.2em] group font-medium"
        >
             <Share2 size={14} className="group-hover:scale-110 transition-transform" /> Share Result
        </button>
      </div>
    </div>
  );
};

export default OmikujiResult;