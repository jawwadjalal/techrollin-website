"use client";
import { motion } from "framer-motion";
import { 
  Bot, Cpu, Zap, ShieldCheck, ArrowRight, Layers, 
  Terminal, BarChart3, Globe, Code2, Sparkles, Database 
} from "lucide-react";
import Link from "next/link";
export default function Home() {
  const capabilities = [
    { title: "Autonomous Reasoners", desc: "Agents that don't just follow scripts but reason through complex logic.", icon: <BrainCircuit className="w-6 h-6" /> },
    { title: "Cross-Platform Integration", desc: "Seamlessly connecting your CRM, ERP, and custom stacks with AI.", icon: <Database className="w-6 h-6" /> },
    { title: "Real-time Intelligence", desc: "Data processing at the edge with millisecond latency.", icon: <Zap className="w-6 h-6" /> },
  ];

  const stats = [
    { label: "Automation Efficiency", value: "94%" },
    { label: "Operational Cost Cut", value: "60%" },
    { label: "Uptime Reliability", value: "99.9%" },
    { label: "Response Latency", value: "<200ms" },
  ];

  return (
    <div className="bg-black text-white selection:bg-purple-500/30">
      
      {/* 1. HERO SECTION (Updated with more depth) */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center mb-6">
            <span className="px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/5 text-purple-400 text-[10px] font-bold uppercase tracking-[0.4em]">
              The Agentic Era is Live
            </span>
          </motion.div>

          <h1 className="text-6xl md:text-[120px] font-black leading-[0.85] tracking-tighter mb-10">
            ENGINEERING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 italic">AUTONOMY.</span>
          </h1>

          <p className="text-gray-500 text-lg md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            TechRollin is a next-generation AI lab building <span className="text-white font-medium text-xl italic">Digital Workforces</span>. 
            We replace rigid automation with fluid, reasoning AI agents that scale with your vision.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact">
              <button className="bg-white text-black px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-purple-500 hover:text-white transition-all duration-500">
                Launch Agent
              </button>
            </Link>
            <button className="border border-white/10 hover:border-purple-500/50 px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              The Philosophy
            </button>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR (Adds credibility) */}
      <section className="border-y border-white/5 bg-white/[0.02] py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-black text-white mb-1">{s.value}</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CAPABILITIES (Detailed Grid) */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-purple-500 text-xs font-bold uppercase tracking-[0.5em] mb-4">Capabilities</h2>
            <h3 className="text-4xl md:text-6xl font-black">WHAT OUR AGENTS <br /> ACTUALLY DO.</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => (
              <div key={i} className="group p-10 rounded-[2rem] bg-[#080808] border border-white/5 hover:border-purple-500/40 transition-all duration-700">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500 mb-8 group-hover:scale-110 transition-transform">
                  {cap.icon}
                </div>
                <h4 className="text-xl font-bold mb-4">{cap.title}</h4>
                <p className="text-gray-500 leading-relaxed text-sm">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE TECH STACK (Visualizing the "Think") */}
      <section className="py-32 bg-purple-600/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block p-4 rounded-3xl bg-black border border-white/5 mb-10">
            <div className="flex gap-4 items-center">
               <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
               <span className="text-[10px] font-mono text-gray-400 italic font-bold tracking-tighter uppercase tracking-widest">System Status: Optimizing Logic Gates...</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-10">
            WE BUILD ON THE <br /> EDGE OF REALITY.
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-16 italic">
            Using LangChain, AutoGPT, and custom neural architectures, we ensure your agency is future-proof.
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all">
             <Code2 size={40} /> <Terminal size={40} /> <BarChart3 size={40} /> <Globe size={40} /> <Sparkles size={40} />
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA SECTION */}
      <section className="py-40 px-6 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 blur-[150px] -z-10" />
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-8xl font-black mb-12 tracking-tighter">READY TO <br /> DEPLOY?</h2>
          <p className="text-gray-500 mb-12 text-lg uppercase tracking-[0.2em] font-bold">Secure your spot in the agentic era.</p>
          <Link href="/contact">
            <button className="group relative px-16 py-6 bg-purple-600 rounded-full font-black text-sm uppercase tracking-widest overflow-hidden transition-all shadow-2xl">
              <span className="relative z-10 text-white">Book Strategy Call</span>
              <div className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              <span className="absolute inset-0 flex items-center justify-center text-black font-black opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 font-black">Contact Us</span>
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
}

// Icon Helper (If not already imported)
function BrainCircuit(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .52 8.105H12" /><path d="M9 13h.01" /><path d="M12 10v10" /><path d="M12 13h.01" /><path d="M12 16h.01" /><path d="M12 19h.01" /><path d="M12 21h6a2 2 0 0 0 2-2V7" /><path d="M16 13h.01" /><path d="M16 10h.01" /><path d="M20 10a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .52 8.105" />
    </svg>
  );
}