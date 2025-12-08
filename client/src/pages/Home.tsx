import { motion } from "framer-motion";
import { GlitchText } from "@/components/ui/GlitchText";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, Zap } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="flex flex-col justify-center flex-grow">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-2 text-neon-green font-mono text-sm tracking-widest">
          <Terminal size={14} />
          <span>INITIATING SEQUENCE...</span>
        </div>

        <h1 className="font-display text-6xl md:text-8xl font-bold leading-tight tracking-tighter text-white mix-blend-difference">
          ABHINAV
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green via-neon-cyan to-neon-purple animate-pulse">
            KUMAR AKASH
          </span>
        </h1>

        <div className="max-w-2xl">
          <p className="font-mono text-gray-400 text-lg md:text-xl leading-relaxed border-l-2 border-neon-pink pl-6">
            Creative Developer & UI/UX Designer.
            <br />
            Building immersive digital experiences with
            <span className="text-neon-cyan mx-2">Code</span>
            and
            <span className="text-neon-pink mx-2">Chaos</span>.
          </p>
        </div>

        <div className="pt-8 flex flex-wrap gap-4">
          <Link href="/projects">
            <Button className="group bg-neon-green text-black hover:bg-neon-green/80 font-mono text-lg px-8 py-6 rounded-none border border-neon-green hover:shadow-[0_0_20px_rgba(57,255,20,0.5)] transition-all duration-300">
              VIEW PROJECTS
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="group bg-transparent text-white border-white/20 hover:border-neon-pink hover:text-neon-pink font-mono text-lg px-8 py-6 rounded-none transition-all duration-300">
              CONTACT ME
              <Zap className="ml-2 h-5 w-5 group-hover:text-neon-pink transition-colors" />
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
