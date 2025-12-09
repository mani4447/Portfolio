import React from 'react';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      {/* Animated Bubbles */}
      <div className="absolute inset-0">
        {/* Large floating bubbles */}
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-white/10 rounded-full animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-blue-400/20 rounded-full animate-float animation-delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-purple-400/15 rounded-full animate-float animation-delay-2000"></div>
        <div className="absolute top-1/2 right-1/3 w-5 h-5 bg-pink-400/10 rounded-full animate-float animation-delay-500"></div>
        <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-green-400/20 rounded-full animate-float animation-delay-1500"></div>
        <div className="absolute top-3/4 left-1/4 w-4 h-4 bg-yellow-400/15 rounded-full animate-float animation-delay-3000"></div>
        
        {/* Medium bubbles */}
        <div className="absolute top-1/5 left-1/2 w-3 h-3 bg-cyan-400/10 rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-1/5 right-1/2 w-2 h-2 bg-indigo-400/15 rounded-full animate-pulse-slow animation-delay-700"></div>
        <div className="absolute top-2/3 left-1/5 w-5 h-5 bg-rose-400/10 rounded-full animate-pulse-slow animation-delay-1200"></div>
        <div className="absolute bottom-2/3 right-1/5 w-3 h-3 bg-emerald-400/15 rounded-full animate-pulse-slow animation-delay-1800"></div>
        
        {/* Small dots that appear and disappear */}
        <div className="absolute top-1/6 left-3/4 w-1 h-1 bg-white/20 rounded-full animate-ping"></div>
        <div className="absolute top-5/6 right-3/4 w-1 h-1 bg-blue-300/30 rounded-full animate-ping animation-delay-500"></div>
        <div className="absolute top-1/2 left-1/6 w-1 h-1 bg-purple-300/25 rounded-full animate-ping animation-delay-1000"></div>
        <div className="absolute bottom-1/6 right-1/6 w-1 h-1 bg-pink-300/20 rounded-full animate-ping animation-delay-1500"></div>
        <div className="absolute top-3/4 right-2/3 w-1 h-1 bg-green-300/25 rounded-full animate-ping animation-delay-2000"></div>
        <div className="absolute bottom-3/4 left-2/3 w-1 h-1 bg-yellow-300/20 rounded-full animate-ping animation-delay-2500"></div>
        
        {/* Floating orbs with blob animation */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full mix-blend-screen filter blur-xl animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 rounded-full mix-blend-screen filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-36 h-36 bg-gradient-to-r from-green-600/10 to-emerald-600/10 rounded-full mix-blend-screen filter blur-xl animate-blob animation-delay-4000"></div>
        
        {/* Scattered small dots */}
        <div className="absolute top-1/8 left-1/8 w-0.5 h-0.5 bg-white/30 rounded-full animate-pulse"></div>
        <div className="absolute top-7/8 right-1/8 w-0.5 h-0.5 bg-blue-200/40 rounded-full animate-pulse animation-delay-300"></div>
        <div className="absolute top-3/8 right-7/8 w-0.5 h-0.5 bg-purple-200/35 rounded-full animate-pulse animation-delay-600"></div>
        <div className="absolute bottom-3/8 left-7/8 w-0.5 h-0.5 bg-pink-200/30 rounded-full animate-pulse animation-delay-900"></div>
        <div className="absolute top-5/8 left-3/8 w-0.5 h-0.5 bg-green-200/35 rounded-full animate-pulse animation-delay-1200"></div>
        <div className="absolute bottom-5/8 right-3/8 w-0.5 h-0.5 bg-yellow-200/30 rounded-full animate-pulse animation-delay-1500"></div>
        
        {/* Moving particles */}
        <div className="absolute top-1/3 left-1/5 w-1.5 h-1.5 bg-white/15 rounded-full animate-bounce-slow"></div>
        <div className="absolute bottom-1/3 right-1/5 w-1.5 h-1.5 bg-cyan-300/20 rounded-full animate-bounce-slow animation-delay-800"></div>
        <div className="absolute top-2/5 right-4/5 w-1.5 h-1.5 bg-indigo-300/15 rounded-full animate-bounce-slow animation-delay-1600"></div>
        <div className="absolute bottom-2/5 left-4/5 w-1.5 h-1.5 bg-rose-300/20 rounded-full animate-bounce-slow animation-delay-2400"></div>
      </div>
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
    </div>
  );
};

export default AnimatedBackground;