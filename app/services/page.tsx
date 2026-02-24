"use client";
import { motion } from "framer-motion";
import { 
  Bot, MessageSquare, TrendingUp, Workflow, 
  Search, Code2, ArrowUpRight, CheckCircle2 
} from "lucide-react";

export default function Services() {
  const allServices = [
    {
      title: "Autonomous Support Agents",
      desc: "24/7 self-learning agents that handle complex customer queries across WhatsApp, Email, and Web.",
      icon: <MessageSquare className="w-8 h-8" />,
      tag: "Agentic"
    },
    {
      title: "AI Sales Intelligence",
      desc: "Agents that research leads, write personalized outreach, and book meetings while you sleep.",
      icon: <TrendingUp className="w-8 h-8" />,
      tag: "Growth"
    },
    {
      title: "Workflow Orchestration",
      desc: "Connecting your entire software stack (Slack, Notion, CRM) into a seamless AI-driven loop.",
      icon: <Workflow className="w-8 h-8" />,
      tag: "Efficiency"
    },
    {
      title: "Custom LLM Training",
      desc: "Fine-tuning models on your private company data for hyper-accurate internal intelligence.",
      icon: <Code2 className="w-8 h-8" />,
      tag: "Custom"
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen selection:bg-purple-500/30">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-purple-500 font-bold uppercase tracking-[0.4em] text-xs mb-4"
          >
            Capabilities & Systems
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-black tracking-tighter"
          >
            OUR <span className="text-gray-500">SERVICES</span>
          </motion.h1>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {allServices.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-10 rounded-[2.5rem] bg-[#080808] border border-white/5 hover:border-purple-500/30 transition-all duration-700 overflow-hidden"
            >
              {/* Card Glow Effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 blur-[50px] group-hover:bg-purple-600/20 transition-all" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div className="p-4 bg-black border border-white/10 rounded-2xl text-purple-500 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white transition-all duration-500">
                    {service.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 border border-white/10 px-3 py-1 rounded-full">
                    {service.tag}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-purple-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm">
                  {service.desc}
                </p>

                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white group-hover:gap-4 transition-all cursor-pointer">
                  Explore System <ArrowUpRight size={14} className="text-purple-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 rounded-[3rem] bg-gradient-to-r from-purple-900/20 to-transparent border border-purple-500/20 flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <div>
            <h4 className="text-2xl font-bold mb-2">Don't see what you need?</h4>
            <p className="text-gray-400 text-sm italic">We build custom neural architectures for unique problems.</p>
          </div>
          <button className="whitespace-nowrap bg-white text-black px-10 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-purple-500 hover:text-white transition-all">
            Consult Our Architects
          </button>
        </motion.div>

      </div>
    </div>
  );
}