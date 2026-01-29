import React, { useState, useEffect } from 'react';
import { AppScreen, FortuneResult, FortuneLevel, Coupon } from './types';
import OmikujiResult from './components/OmikujiResult';
import { Copy, Gift, ArrowRight, ShoppingBag } from 'lucide-react';

// Initialize LIFF ID - in a real app this is an env var
const LIFF_ID = "LIFF_ID_PLACEHOLDER";

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.LANDING);
  const [fortune, setFortune] = useState<FortuneResult | null>(null);
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [isLiffReady, setIsLiffReady] = useState(false);

  useEffect(() => {
    const initLiff = async () => {
      try {
        if (window.liff) {
          await window.liff.init({ liffId: LIFF_ID });
          setIsLiffReady(true);
          console.log("LIFF initialized");
        }
      } catch (err) {
        console.error("LIFF Init Error", err);
      }
    };
    initLiff();
  }, []);

  const drawFortune = () => {
    setScreen(AppScreen.DRAWING);
    
    // Animation timing
    setTimeout(() => {
      const rand = Math.random();
      let level = FortuneLevel.SUEKICHI;
      let message = "静寂の中にこそ、真の好機は宿る。\n焦らず、時が満ちるのを待つがよい。";
      let item = "レザーウォレット";
      let discount = "10% OFF";

      if (rand > 0.9) {
        level = FortuneLevel.DAIKICHI;
        message = "比類なき幸運が、あなたの行く手を照らす。\n全ての選択が、輝かしい未来へと繋がるだろう。";
        item = "ゴールドブレスレット";
        discount = "50% OFF";
      } else if (rand > 0.6) {
        level = FortuneLevel.CHUKICHI;
        message = "直感を信じよ。予期せぬ出会いが\n新たな扉を開く鍵となる。";
        item = "シルクスカーフ";
        discount = "30% OFF";
      } else if (rand > 0.3) {
        level = FortuneLevel.SHOKICHI;
        message = "小さな喜びが積み重なり、\nやがて大きな幸福へと変わる時。";
        item = "シルバーリング";
        discount = "20% OFF";
      }

      setFortune({ level, message, luckyItem: item });
      setCoupon({ code: `NY26-${Math.floor(Math.random() * 10000)}`, discount });
      
      // Transition to result
      setScreen(AppScreen.RESULT);
    }, 4000); // 4 seconds for the sphere animation
  };

  const shareResult = async () => {
    // Construct a sharing text with the fortune result and current URL
    const shareText = `【New Year Fortune 2026】\nResult: ${fortune?.level}\n\n${fortune?.message}\n\nDiscover your fortune:\n${window.location.href}`;
    const encodedText = encodeURIComponent(shareText);
    const lineShareUrl = `https://line.me/R/share?text=${encodedText}`;

    // 1. If in LIFF Client, try native sharing features
    if (isLiffReady && window.liff.isInClient()) {
        // Try shareTargetPicker (allows selecting friends)
        if (window.liff.isApiAvailable('shareTargetPicker')) {
            try {
                const res = await window.liff.shareTargetPicker([
                    {
                        type: 'text',
                        text: shareText
                    }
                ]);
                if (res) return; // Shared successfully
            } catch (err) {
                console.warn("ShareTargetPicker failed or closed", err);
                // Fallthrough to external window method
            }
        }
        
        // Fallback: Open LINE Share intent in external browser
        window.liff.openWindow({
            url: lineShareUrl,
            external: true
        });
    } else {
        // 2. External Browser: Open LINE Share intent directly
        window.open(lineShareUrl, '_blank');
    }
  };

  const handleVisitBoutique = () => {
      // Logic to open online store
      window.open('https://example.com/boutique', '_blank');
  };

  // --- SCREENS ---

  const renderLanding = () => (
    <div className="flex flex-col items-center justify-center min-h-screen relative overflow-hidden bg-greige">
      {/* Background Elements - Subtle Pattern */}
      <div className="absolute inset-0 bg-pattern opacity-10 pointer-events-none"></div>
      
      {/* Soft Glow (Sunrise feeling) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[90vw] h-[90vw] bg-champagne-gold/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-lg px-8 flex flex-col items-center justify-between h-[85vh]">
        
        {/* Header Section */}
        <div className="mt-10 text-center animate-fade-in-up">
            <h2 className="text-xs font-sans tracking-[0.4em] uppercase text-rich-black/60 mb-4">Collection 2026</h2>
            <h1 className="text-5xl md:text-6xl font-serif text-rich-black tracking-tight leading-none">
              New Year<br/>
              <span className="italic font-light text-champagne-gold">Fortune</span>
            </h1>
        </div>

        {/* Central Visual - Traditional Omikuji Box */}
        <div 
            onClick={drawFortune}
            className="relative group cursor-pointer animate-float my-auto"
        >
            {/* Glow behind */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-champagne-gold/30 blur-3xl rounded-full transition-all duration-700 group-hover:bg-champagne-gold/40"></div>
            
            {/* The Box Structure */}
            <div className="relative w-44 h-72 perspective-[1000px] transition-transform duration-700 group-hover:-translate-y-4">
                
                {/* Stick Animation */}
                <div className="absolute left-1/2 -translate-x-1/2 top-0 w-3 h-20 bg-[#dcbfa3] rounded-t-sm transition-all duration-500 ease-out group-hover:-translate-y-8 z-0"></div>

                {/* Box Body - Hexagonal Prism Illusion using gradients */}
                <div className="absolute inset-0 z-10 flex flex-col items-center">
                    
                    {/* Top Cap */}
                    <div className="w-full h-8 bg-[#dcbfa3] relative rounded-[50%/20%] shadow-md z-20 flex items-center justify-center border-b border-[#c8ae92]">
                         {/* Hole */}
                         <div className="w-6 h-4 bg-[#2a2318] rounded-full shadow-inner opacity-80 translate-y-1"></div>
                    </div>

                    {/* Main Prism Body */}
                    <div className="relative w-[95%] h-full -mt-4 bg-gradient-to-r from-[#e6dccf] via-[#f7f2eb] to-[#e6dccf] shadow-2xl flex flex-col items-center border-x border-[#d6cbbd]">
                        {/* Side Facet Shadows for Hex look */}
                        <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-black/10 to-transparent pointer-events-none"></div>
                        <div className="absolute top-0 bottom-0 right-0 w-6 bg-gradient-to-l from-black/10 to-transparent pointer-events-none"></div>

                        {/* Label Area */}
                        <div className="mt-10 mb-auto relative w-16 h-40 bg-white shadow-sm border border-gray-100 flex flex-col items-center justify-center">
                             <span className="writing-vertical-rl text-xl font-serif text-rich-black tracking-[0.4em] font-medium leading-loose py-2 select-none">
                                 福春おみくじ
                             </span>
                        </div>

                        {/* Decorative Knot (Mizuhiki) */}
                        <div className="mb-8 w-full flex justify-center opacity-80">
                             <div className="relative w-12 h-12">
                                 <div className="absolute inset-0 border-2 border-red-400 rounded-full scale-y-[0.4] rotate-45"></div>
                                 <div className="absolute inset-0 border-2 border-white rounded-full scale-y-[0.4] -rotate-45"></div>
                             </div>
                        </div>
                    </div>

                    {/* Bottom Cap */}
                    <div className="w-full h-8 bg-[#dcbfa3] rounded-[50%/20%] -mt-4 shadow-lg z-20 border-t border-[#c8ae92]"></div>

                </div>
            </div>

            {/* Tap Hint */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-full text-center">
                 <p className="text-[10px] uppercase tracking-[0.3em] text-rich-black animate-pulse">Tap to Draw</p>
            </div>
        </div>

        {/* Footer Text */}
        <div className="mb-10 text-center animate-fade-in-up-delay-2">
            <p className="text-sm font-serif text-gray-600 tracking-widest leading-loose">
              運命を紐解く、<br/>
              新年のラグジュアリーな体験を。
            </p>
        </div>
      </div>
    </div>
  );

  const renderDrawing = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-greige relative overflow-hidden">
        {/* Background Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
              <div key={i} 
                   className="absolute bg-champagne-gold rounded-full opacity-30 animate-float"
                   style={{
                       width: Math.random() * 3 + 1 + 'px',
                       height: Math.random() * 3 + 1 + 'px',
                       top: Math.random() * 100 + '%',
                       left: Math.random() * 100 + '%',
                       animationDuration: Math.random() * 3 + 4 + 's',
                       animationDelay: Math.random() * 2 + 's'
                   }}
              />
          ))}
        </div>

        <div className="relative flex items-center justify-center z-10">
            {/* Minimal Sphere Animation */}
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-white via-greige to-gray-200 animate-sphere-breathe relative z-10 flex items-center justify-center shadow-lg">
                <span className="text-champagne-gold font-serif text-3xl opacity-80 animate-pulse">2026</span>
            </div>
            
            {/* Orbiting Rings */}
            <div className="absolute w-64 h-64 rounded-full border border-champagne-gold/20 animate-spin-slow"></div>
            <div className="absolute w-56 h-56 rounded-full border border-champagne-gold/30 animate-spin-slow" style={{animationDirection: 'reverse', animationDuration: '15s'}}></div>
            
            {/* Aura */}
            <div className="absolute w-80 h-80 bg-champagne-gold/10 rounded-full blur-3xl animate-pulse-slow"></div>
        </div>
        
        <div className="mt-16 flex flex-col items-center gap-2 animate-fade-in-up-delay-1">
             <p className="text-gray-500 font-serif text-[10px] tracking-[0.3em] uppercase">Divining your destiny</p>
             <div className="flex gap-1">
                 <div className="w-1 h-1 bg-champagne-gold rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                 <div className="w-1 h-1 bg-champagne-gold rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                 <div className="w-1 h-1 bg-champagne-gold rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
             </div>
        </div>
    </div>
  );

  const renderReward = () => (
    <div className="min-h-screen bg-greige flex flex-col items-center animate-fade-in p-6 pt-20 relative overflow-hidden">
       {/* Background */}
       <div className="absolute inset-0 bg-pattern opacity-[0.05] pointer-events-none"></div>

       <div className="w-full max-w-md relative z-10">
         <div className="text-center mb-10 animate-fade-in-up">
            <Gift className="w-6 h-6 text-champagne-gold mx-auto mb-4" />
            <h2 className="text-2xl font-serif text-rich-black mb-2 tracking-wide">Special Gift</h2>
            <p className="text-xs text-gray-600 font-sans tracking-wider">あなただけの特別な特典</p>
         </div>

         {/* Premium Coupon Card */}
         <div className="animate-fade-in-up-delay-1 mb-10 relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-champagne-gold/30 to-transparent translate-x-2 translate-y-2 blur-sm opacity-50 rounded-sm"></div>
            <div className="relative bg-[#f8f6f2] border border-champagne-gold/30 p-8 shadow-xl flex flex-col items-center overflow-hidden rounded-sm">
                
                {/* Decorative sheen */}
                <div className="absolute -top-[150%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-b from-white/30 to-transparent rotate-45 transition-all duration-1000 group-hover:top-[100%]"></div>
                
                {/* Corner accents */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-champagne-gold opacity-50"></div>
                <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-champagne-gold opacity-50"></div>
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-champagne-gold opacity-50"></div>
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-champagne-gold opacity-50"></div>

                <span className="text-[9px] text-champagne-gold tracking-[0.3em] uppercase mb-6 border-b border-champagne-gold/20 pb-1">Privilege Access</span>
                
                <h3 className="text-5xl font-serif text-rich-black mb-8 text-shimmer font-medium">{coupon?.discount}</h3>
                
                <div className="w-full border-t border-dashed border-gray-300 mb-6 relative">
                   <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-greige rounded-full -ml-1.5 border-r border-gray-300"></div>
                   <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-greige rounded-full -mr-1.5 border-l border-gray-300"></div>
                </div>

                <div className="flex flex-col items-center gap-2 w-full">
                    <span className="text-[9px] text-gray-500 tracking-widest uppercase">Coupon Code</span>
                    <div className="flex items-center justify-between w-full bg-white px-4 py-3 border border-gray-100 shadow-inner">
                        <code className="font-mono text-lg text-rich-black tracking-widest">{coupon?.code}</code>
                        <button 
                            onClick={() => {
                                navigator.clipboard.writeText(coupon?.code || "");
                                alert("Code copied.");
                            }}
                            className="text-xs text-gray-400 hover:text-champagne-gold transition-colors flex items-center gap-1 uppercase tracking-wider"
                        >
                            <Copy className="w-3 h-3" /> Copy
                        </button>
                    </div>
                </div>
            </div>
         </div>

         {/* Actions */}
         <div className="space-y-4 animate-fade-in-up-delay-2">
             <button 
                onClick={shareResult}
                className="w-full py-4 bg-[#06C755] text-white hover:bg-[#05b34c] transition-all duration-300 font-sans text-sm tracking-widest font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-100/50 rounded-sm"
            >
                {/* Simple LINE Icon SVG */}
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M12 2C6.48 2 2 6.03 2 11c0 2.87 1.55 5.42 3.96 7.05.47.34.3.86.2 1.28-.15.54-.46 1.83-.54 2.12-.08.35-.04.53.2.6.26.07 1.95-.3 4.29-1.78.47-.28 1.05-.44 1.89-.44 5.52 0 10-4.03 10-9s-4.48-9-10-9zm0 15c-3.65 0-6.73-2.67-6.73-6s3.08-6 6.73-6 6.73 2.67 6.73 6-3.08 6-6.73 6z"/>
                </svg>
                LINEで友だちにシェア
             </button>

             {/* Online Boutique Button */}
             <button 
                onClick={handleVisitBoutique}
                className="w-full py-4 bg-rich-black text-white hover:bg-gray-800 transition-all duration-300 font-sans text-[11px] tracking-[0.2em] uppercase flex items-center justify-center gap-2 shadow-lg"
            >
                <ShoppingBag className="w-4 h-4 text-white" /> Online Boutique
             </button>
         </div>

         <button 
            onClick={() => window.open('https://example.com', '_blank')}
            className="mt-12 w-full text-center text-[10px] text-gray-500 hover:text-rich-black transition tracking-[0.2em] flex items-center justify-center gap-2 group animate-fade-in-up-delay-2 opacity-70"
         >
            CONTINUE SHOPPING <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
         </button>
       </div>
    </div>
  );

  return (
    <div className="antialiased text-rich-black">
      {screen === AppScreen.LANDING && renderLanding()}
      {screen === AppScreen.DRAWING && renderDrawing()}
      {screen === AppScreen.RESULT && fortune && (
        <OmikujiResult 
          result={fortune} 
          onNext={() => setScreen(AppScreen.COUPON)} 
          onShare={shareResult}
        />
      )}
      {screen === AppScreen.COUPON && renderReward()}
    </div>
  );
};

export default App;