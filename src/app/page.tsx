import Link from "next/link";
import { ArrowRight, Shield } from "lucide-react";
import Antigravity from "@/components/Antigravity";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#1c1b18] text-[#d4d4d4] selection:bg-[#343331] relative overflow-hidden">
      
      {/* 3D Antigravity Background */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-auto">
        <Antigravity 
          color="#343331" 
          count={400} 
          particleSize={1.5} 
          autoAnimate={true}
          particleShape="box" 
          magnetRadius={25}
          ringRadius={12}
        />
      </div>

      <nav className="flex items-center justify-between px-6 py-4 border-b border-[#2d2c2a] relative z-10 bg-[#1c1b18]/60 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-200/80" />
          <span className="text-sm font-medium tracking-wide">SafeSpeak</span>
        </div>
        <Link 
          href="/analyze" 
          className="text-sm px-4 py-1.5 rounded-full bg-[#343331] hover:bg-[#3d3c3a] transition-colors border border-[#454441] flex items-center gap-2"
        >
          Try SafeSpeak
        </Link>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 text-center relative z-10 pointer-events-none">
        <h1 className="text-5xl md:text-7xl mb-6 text-[#ececec] font-['var(--font-playfair)'] tracking-tight">
          Detect & Deflect.
        </h1>
        <p className="text-lg md:text-xl text-[#a09f9d] max-w-2xl mb-12 font-light">
          Upload screenshots or text to identify cyberbullying, toxicity, and harassment.
          Get actionable insights in seconds with a beautiful, minimalist experience.
        </p>
        
        <div className="pointer-events-auto">
          <Link 
            href="/analyze" 
            className="group relative inline-flex items-center gap-2 px-6 py-3 bg-[#d4d4d4] text-[#1c1b18] rounded-full text-base font-medium hover:bg-white transition-all shadow-sm"
          >
            Start Analyzing
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-[#6e6d6c] relative z-10">
        © {new Date().getFullYear()} SafeSpeak AI.
      </footer>
    </div>
  );
}
