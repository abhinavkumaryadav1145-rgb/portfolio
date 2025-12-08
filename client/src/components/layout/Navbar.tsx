import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
  { name: "HOME", path: "/" },
  { name: "SKILLS", path: "/skills" },
  { name: "PROJECTS", path: "/projects" },
  { name: "CONTACT", path: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center bg-background/50 backdrop-blur-sm border-b border-white/10">
      <Link href="/">
        <div className="font-display font-bold text-2xl tracking-tighter cursor-pointer group">
          <span className="text-white group-hover:text-neon-pink transition-colors duration-300">AKA</span>
          <span className="text-neon-green">.DEV</span>
        </div>
      </Link>

      <div className="flex gap-8">
        {navItems.map((item) => (
          <Link key={item.name} href={item.path}>
            <div className="relative group cursor-pointer">
              <span className={cn(
                "font-mono text-sm tracking-widest transition-colors duration-300",
                location === item.path ? "text-neon-green" : "text-gray-400 group-hover:text-white"
              )}>
                {item.name}
              </span>
              {location === item.path && (
                <motion.div
                  layoutId="underline"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-neon-green shadow-[0_0_10px_#39ff14]"
                />
              )}
            </div>
          </Link>
        ))}
      </div>
    </nav>
  );
}
