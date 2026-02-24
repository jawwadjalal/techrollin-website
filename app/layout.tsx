import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Logo } from "../components/Logo";
import { Mail, Linkedin, Twitter, ArrowRight } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TechRollin | Agentic AI Excellence",
  description: "Next-gen AI Agency specializing in Autonomous Agents.",
  robots: "noindex, nofollow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        {/* Modern Dark Navbar */}
        <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Logo className="h-8 w-8 text-purple-500" />
              <span className="text-xl font-black tracking-tighter italic">TECH<span className="text-purple-500">ROLLIN</span></span>
            </div>
            
            <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">
              <a href="/" className="hover:text-purple-500 transition-all">Home</a>
              <a href="/about" className="hover:text-purple-500 transition-all">Philosophy</a>
              <a href="/services" className="hover:text-purple-500 transition-all">Services</a>
              <a href="/intelligence" className="hover:text-purple-500 transition-all">Intelligence</a>
            </div>

            <Link href="/contact">
              <button className="hidden md:block bg-purple-600 hover:bg-purple-500 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(168,85,247,0.2)] cursor-pointer">
               Connect
              </button>
            </Link>
          </div>
        </nav>

        <main className="min-h-screen">{children}</main>

        {/* Minimal Dark Footer */}
        <footer className="bg-black border-t border-white/5 pt-20 pb-10 px-6">
  <div className="max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
      
      {/* Column 1: Branding & Philosophy */}
      <div className="col-span-1 md:col-span-1">
        <div className="flex items-center gap-2 mb-6">
          <Logo className="h-6 w-6 text-purple-500" />
          <span className="text-lg font-black tracking-tighter italic">TECH<span className="text-purple-500">ROLLIN</span></span>
        </div>
        <p className="text-gray-500 text-xs leading-relaxed uppercase tracking-widest font-bold">
          Engineering autonomous intelligence for the next generation of enterprise. 
          We are more than an agency; we are your AI lab.
        </p>
      </div>

      {/* Column 2: Quick Links */}
      <div>
        <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-6">Navigation</h4>
        <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-gray-600">
          <li><a href="/" className="hover:text-purple-500 transition-colors">Frontier</a></li>
          <li><a href="/about" className="hover:text-purple-500 transition-colors">Philosophy</a></li>
          <li><a href="/services" className="hover:text-purple-500 transition-colors">Systems</a></li>
          <li><a href="/intelligence" className="hover:text-purple-500 transition-colors">Intelligence</a></li>
        </ul>
      </div>

      {/* Column 3: Global Presence */}
      <div>
        <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-6">Global Ops</h4>
        <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-gray-600">
          <li className="flex flex-col">
            <span className="text-white">Karachi, PK</span>
            <span className="text-[10px] font-normal lowercase tracking-normal">Tech Hub, Gulshan-e-Iqbal</span>
          </li>
          <li className="flex flex-col">
            <span className="text-white">Sheridan, WY</span>
            <span className="text-[10px] font-normal lowercase tracking-normal">30 N Gould St, US</span>
          </li>
        </ul>
      </div>

      {/* Column 4: Newsletter / CTA */}
      <div>
        <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-6">Neural Sync</h4>
        <p className="text-[10px] text-gray-500 mb-4 uppercase tracking-widest">Get the latest on Agentic AI.</p>
        <div className="flex gap-2">
          <input 
            type="email" 
            placeholder="EMAIL@DOMAIN.COM" 
            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-[10px] w-full focus:outline-none focus:border-purple-500 transition-all uppercase tracking-widest"
          />
          <button className="bg-purple-600 px-4 py-2 rounded-lg text-white hover:bg-purple-500 transition-all">
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

    </div>

    {/* Bottom Bar */}
    <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex gap-8">
        <Linkedin size={18} className="text-gray-600 hover:text-purple-500 cursor-pointer transition-colors" />
        <Twitter size={18} className="text-gray-600 hover:text-purple-500 cursor-pointer transition-colors" />
        <Mail size={18} className="text-gray-600 hover:text-purple-500 cursor-pointer transition-colors" />
      </div>
      
      <div className="text-[10px] font-bold text-gray-700 uppercase tracking-[0.5em]">
        © 2026 TECHROLLIN LABS. ALL SYSTEMS OPERATIONAL.
      </div>
    </div>
  </div>
</footer>
      </body>
    </html>
  );
}