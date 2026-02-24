"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-purple-500 font-bold uppercase tracking-[0.3em] text-xs mb-4">Philosophy</h2>
            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
              AGENTIC <br />
              <span className="text-gray-500">INTELLIGENCE</span> <br />
              <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">STORY.</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              Hum sirf code nahi likhte, hum autonomous "brains" banate hain. TechRollin ka maqsad rigidity ko khatam karke dynamic agentic workflows lana hai.
            </p>
          </motion.div>

          <div className="relative">
            <div className="aspect-square rounded-full bg-purple-600/10 blur-[100px] absolute inset-0" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative z-10 p-10 glass-card rounded-[2rem]"
            >
              <h3 className="text-xl font-bold mb-4">Our Core Mission</h3>
              <p className="text-sm text-gray-500 leading-loose">
                Karachi se Wyoming tak, humara focus enterprise-grade AI par hai jo self-correcting ho. Traditional automation mar chuki hai, ab Agents ka daur hai.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}