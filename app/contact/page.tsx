"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-32 pb-20 bg-black min-h-screen selection:bg-purple-500/30">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-20">
          <h2 className="text-purple-500 font-bold uppercase tracking-[0.4em] text-xs mb-4">Inquiry Terminal</h2>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter">
            INITIATE <span className="text-gray-500">SYNC.</span>
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-20">
          
          {/* Left Side: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <p className="text-gray-400 text-lg leading-relaxed max-w-md italic">
              Ready to deploy agentic intelligence? Our architects are online 24/7 to discuss your transformation.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="p-3 bg-purple-600/10 rounded-lg text-purple-500"><Mail size={20} /></div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Electronic Mail</h4>
                  <p className="font-bold">ops@techrollin.com</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="p-3 bg-purple-600/10 rounded-lg text-purple-500"><MapPin size={20} /></div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Physical Hub</h4>
                  <p className="font-bold">Gulshan-e-Iqbal, Karachi / Wyoming, US</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="p-3 bg-purple-600/10 rounded-lg text-purple-500"><Clock size={20} /></div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Availability</h4>
                  <p className="font-bold">Mon — Fri: 09:00 - 18:00 (EST/PKT)</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-10 rounded-[2.5rem] bg-[#080808] border border-white/5 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600 to-cyan-500" />
            
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Identificaton</label>
                  <input type="text" placeholder="NAME" className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 text-xs font-bold uppercase tracking-widest focus:border-purple-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Email Address</label>
                  <input type="email" placeholder="EMAIL" className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 text-xs font-bold uppercase tracking-widest focus:border-purple-500 outline-none transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Service Requirement</label>
                <select className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 text-xs font-bold uppercase tracking-widest focus:border-purple-500 outline-none transition-all appearance-none">
                  <option>AUTONOMOUS AGENTS</option>
                  <option>WORKFLOW AUTOMATION</option>
                  <option>CUSTOM AI MODEL</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Intelligence Brief</label>
                <textarea rows={4} placeholder="HOW CAN WE HELP?" className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 text-xs font-bold uppercase tracking-widest focus:border-purple-500 outline-none transition-all" />
              </div>

              <button className="w-full bg-purple-600 hover:bg-white hover:text-black py-5 rounded-xl font-black text-xs uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3">
                Send Request <Send size={14} />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}