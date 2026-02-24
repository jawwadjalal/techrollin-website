"use client";
import { motion } from "framer-motion";
import { ExternalLink, Database, Activity, ShieldAlert, Cpu } from "lucide-react";

export default function Intelligence() {
  const projects = [
    {
      title: "Project: Neural-Health",
      client: "Global MedGroup",
      impact: "90% Reduction in Patient Wait Times",
      tech: "LLaMA-3 + Custom RAG",
      desc: "Humne ek aisa autonomous agent banaya jo patients ke symptoms ko analyze karke unhe sahi doctor ke saath automate schedule karta hai.",
      icon: <Activity className="text-purple-500" />
    },
    {
      title: "Project: Sentinel-Finance",
      client: "Swiss Capital",
      impact: "Fraud Detection Accuracy +40%",
      tech: "Real-time Pattern Recognition",
      desc: "Swiss banking systems ke liye ek security layer jo transaction anomalies ko insaano se pehle detect karti hai.",
      icon: <ShieldAlert className="text-purple-500" />
    },
    {
      title: "Project: Aero-Logistics",
      client: "SkyCargo LLC",
      impact: "Zero-Human Dispatch Ops",
      tech: "Agentic Swarm Orchestration",
      desc: "Drones aur delivery trucks ka poora बेड़ा (fleet) ab TechRollin ke AI agents control kar rahe hain.",
      icon: <Cpu className="text-purple-500" />
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-purple-500 font-bold uppercase tracking-[0.4em] text-xs mb-4 text-glow">Case Archives</h2>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter">
            AI <span className="text-gray-700 italic">PROOFS.</span>
          </h1>
        </div>

        <div className="grid gap-12">
          {projects.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group p-8 md:p-12 rounded-[3rem] bg-[#050505] border border-white/5 hover:border-purple-500/20 transition-all duration-700 relative overflow-hidden"
            >
              <div className="grid md:grid-cols-3 gap-10 items-center">
                
                <div className="col-span-2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-black rounded-xl border border-white/10">{p.icon}</div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">{p.client}</span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-black mb-6 group-hover:text-purple-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-2xl font-light italic">
                    "{p.desc}"
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <span className="bg-purple-600/10 text-purple-400 px-4 py-2 rounded-full text-[10px] font-bold border border-purple-500/20 uppercase tracking-widest">
                      {p.tech}
                    </span>
                    <span className="bg-white/5 text-white px-4 py-2 rounded-full text-[10px] font-bold border border-white/10 uppercase tracking-widest italic">
                      {p.impact}
                    </span>
                  </div>
                </div>

                <div className="flex justify-center md:justify-end">
                   <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border border-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 relative">
                      <div className="absolute inset-0 bg-purple-500/5 blur-[40px] rounded-full animate-pulse" />
                      <ExternalLink size={40} className="text-white opacity-20 group-hover:opacity-100 transition-opacity" />
                   </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing Stat Section */}
        <div className="mt-32 p-20 rounded-[4rem] bg-[#0a0a0a] border border-white/5 text-center">
           <Database size={50} className="mx-auto text-purple-600 mb-8" />
           <h4 className="text-4xl md:text-6xl font-black mb-6 italic tracking-tighter text-gray-400">100M+ Tokens Processed</h4>
           <p className="text-gray-600 text-sm uppercase tracking-[0.4em] font-bold">In Autonomous Workflows Since Deployment</p>
        </div>

      </div>
    </div>
  );
}